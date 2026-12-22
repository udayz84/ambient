import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

const strapiUrlStr = process.env.NEXT_PUBLIC_STRAPI_URL || "http://localhost:1338";

// When AZURE_ASSETS_PUBLIC_URL is set, static assets (images, PDFs, fonts,
// videos) are served from Azure Blob Storage instead of /public. Every path
// keeps its exact URL — the middleware 308-redirects to the same blob path.
// Leave the env var unset to keep serving everything from /public.
const azureAssetsPublicUrl = process.env.AZURE_ASSETS_PUBLIC_URL?.replace(/\/+$/, '') || null;

// Only true static-asset extensions are redirected. Deliberately excludes
// html/json/xml/txt because the app serves real routes at those extensions
// (robots.txt, sitemap.xml).
const ASSET_FILE_EXTENSIONS = new Set([
  'avif', 'bin', 'bmp', 'doc', 'docx', 'eot', 'gif', 'ico', 'jpeg', 'jpg',
  'mid', 'mov', 'mp3', 'mp4', 'oga', 'ogg', 'ogv', 'otf', 'pdf', 'png',
  'ppt', 'pptx', 'psd', 'svg', 'tif', 'tiff', 'ttf', 'wav', 'webm',
  'webp', 'woff', 'woff2', 'xls', 'xlsx', 'zip',
]);

/**
 * True when the pathname points at a static file (image/font/video/pdf/…).
 * Independent of the Azure-serve exclusions in isStaticAssetPath — used to
 * skip the CMS redirect lookup for anything that can never be a redirect target.
 */
function hasAssetExtension(pathname: string): boolean {
  const ext = pathname.match(/\.([A-Za-z0-9]+)$/)?.[1]?.toLowerCase();
  return !!ext && ASSET_FILE_EXTENSIONS.has(ext);
}

function isStaticAssetPath(pathname: string): boolean {
  // Exclude the hardcoded hero video from being redirected to Azure
  if (pathname === '/hero/ambient-hero-v2.mp4') {
    return false;
  }
  // CSS mask-image is fetched in CORS mode and Azure Blob sends no
  // Access-Control-Allow-Origin header, so a redirected mask fails to load
  // and everything under it paints nothing. Mask assets must stay
  // same-origin — never redirect them to Azure.
  const basename = pathname.split('/').pop() ?? '';
  if (/(^|[-_])mask[._-]/.test(basename)) {
    return false;
  }
  const ext = pathname.match(/\.([A-Za-z0-9]+)$/)?.[1]?.toLowerCase();
  return !!ext && ASSET_FILE_EXTENSIONS.has(ext);
}

function toAzureAssetUrl(pathname: string): string | null {
  try {
    // Decode then re-encode each segment so filenames with spaces, @, ()
    // map 1:1 onto their blob names without double-encoding.
    const encoded = pathname
      .split('/')
      .map((segment) => encodeURIComponent(decodeURIComponent(segment)))
      .join('/');
    return `${azureAssetsPublicUrl}${encoded}`;
  } catch {
    return null;
  }
}

/**
 * Extract a clean pathname from a string that could be a relative path or full URL.
 * Strips trailing slashes for consistent comparison.
 */
function extractPathname(raw: string | undefined): string {
  if (!raw) return '/';
  try {
    if (raw.startsWith('http://') || raw.startsWith('https://')) {
      return new URL(raw).pathname.replace(/\/+$/, '') || '/';
    }
  } catch { /* fall through */ }
  return raw.replace(/\/+$/, '') || '/';
}

/**
 * In-memory TTL cache for redirect lookups. Without it, every page navigation
 * blocks on a Strapi round-trip, so Strapi slowness/downtime slows the whole
 * site. Cached per server isolate: entries live for REDIRECT_CACHE_TTL_MS,
 * negative results (no matching redirect) are cached too, and the map is
 * capped to keep memory bounded. Errors are NOT cached so a transient Strapi
 * failure retries on the next request.
 */
const REDIRECT_CACHE_TTL_MS = 60_000;
const REDIRECT_CACHE_MAX_ENTRIES = 1000;

/** Shape of a Strapi redirect entry used below. */
type RedirectEntry = {
  oldPath?: string;
  newPath?: string;
  redirectType?: string | number;
  enabled?: boolean;
};

type RedirectCacheValue = { at: number; entries: RedirectEntry[] | null };

const redirectCache = new Map<string, RedirectCacheValue>();

function readRedirectCache(key: string): RedirectCacheValue | null {
  const hit = redirectCache.get(key);
  if (!hit) return null;
  if (Date.now() - hit.at > REDIRECT_CACHE_TTL_MS) {
    redirectCache.delete(key);
    return null;
  }
  return hit;
}

function writeRedirectCache(key: string, entries: RedirectEntry[] | null): void {
  if (redirectCache.size >= REDIRECT_CACHE_MAX_ENTRIES) {
    // Drop the oldest half to stay bounded without a full LRU implementation.
    const keys = [...redirectCache.keys()].slice(0, Math.ceil(redirectCache.size / 2));
    for (const k of keys) redirectCache.delete(k);
  }
  redirectCache.set(key, { at: Date.now(), entries });
}

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Host canonicalization (Pointer 12): canonicals + sitemap use the www
  // host, so the apex host 301s every request to the www host.
  const host = (request.headers.get("host") || "").toLowerCase();
  if (host === "ambientscientific.ai") {
    return NextResponse.redirect(
      new URL(`https://www.ambientscientific.ai${pathname}${request.nextUrl.search}`),
      301,
    );
  }

  // Skip static assets and internal routes — no need to hit Strapi for these
  if (
    pathname.startsWith('/_next') ||
    pathname.startsWith('/api') ||
    pathname === '/favicon.ico' ||
    pathname === '/icon.png' ||
    pathname === '/apple-icon.png'
  ) {
    return NextResponse.next();
  }

  // Redirect /ces and any non-canonical casing of /ces-2027 to /CES-2027
  const lowerPath = pathname.replace(/\/+$/, '').toLowerCase();
  if (
    pathname !== '/CES-2027' &&
    (lowerPath === '/ces' || lowerPath === '/ces-2027')
  ) {
    return NextResponse.redirect(new URL('/CES-2027', request.url), 308);
  }

  // Serve /public assets from Azure Blob Storage when configured.
  // Redirects preserve the exact path (e.g. /footer/dot-separator.svg →
  // https://<account>.blob.core.windows.net/assets/footer/dot-separator.svg).
  if (azureAssetsPublicUrl && isStaticAssetPath(pathname)) {
    const target = toAzureAssetUrl(pathname);
    if (target) {
      const redirectResponse = NextResponse.redirect(target, 308);
      redirectResponse.headers.set('Cache-Control', 'public, max-age=86400');
      return redirectResponse;
    }
  }

  // Static assets are never CMS redirect targets. Skip the Strapi lookup so
  // media/font/image requests are served immediately — prompt delivery matters
  // for video autoplay (Safari abandons autoplay if the file is slow to load).
  if (hasAssetExtension(pathname)) {
    return NextResponse.next();
  }

  try {
    const cacheKey = extractPathname(pathname);
    const cached = readRedirectCache(cacheKey);
    let entries: RedirectEntry[] | null;

    if (cached) {
      entries = cached.entries;
    } else {
      // Look up any entry where either oldPath or newPath matches the current pathname
      const queryUrl = new URL(`${strapiUrlStr}/api/redirects`);
      queryUrl.searchParams.set('filters[$or][0][oldPath][$eq]', pathname);
      queryUrl.searchParams.set('filters[$or][1][newPath][$eq]', pathname);
      queryUrl.searchParams.set('filters[enabled][$eq]', 'true');
      queryUrl.searchParams.set('populate', '*');
      queryUrl.searchParams.set('t', Date.now().toString());

      const res = await fetch(queryUrl.toString(), {
        cache: 'no-store',
      });

      if (!res.ok) return NextResponse.next();

      const json = await res.json();
      entries = json?.data ?? null;
      writeRedirectCache(cacheKey, entries);
    }

    if (!entries || entries.length === 0) return NextResponse.next();

    // Find the exact entry that matches our condition
    const currentNorm = extractPathname(pathname);
    
    // Case 1: User visited the old URL (e.g. /products). We need to REDIRECT them to the new URL (e.g. /new).
    const redirectMatch = entries.find(item => extractPathname(item.oldPath) === currentNorm);
    if (redirectMatch) {
      const newUrl = redirectMatch.newPath;
      if (!newUrl) return NextResponse.next();
      
      const destination = new URL(newUrl, request.url);
      
      // If it's explicitly marked as a pure rewrite, rewrite it. Otherwise, redirect it.
      if (String(redirectMatch.redirectType).includes('200') || String(redirectMatch.redirectType).includes('rewrite')) {
        return NextResponse.rewrite(destination);
      }
      
      const isPermanent = String(redirectMatch.redirectType).includes('301');
      return NextResponse.redirect(destination, isPermanent ? 301 : 302);
    }

    // Case 2: User is already AT the new URL (e.g. /new). We need to REWRITE them internally to the old URL (e.g. /products) so the content loads.
    const rewriteMatch = entries.find(item => extractPathname(item.newPath) === currentNorm);
    if (rewriteMatch) {
      const oldUrl = rewriteMatch.oldPath;
      if (!oldUrl) return NextResponse.next();
      
      const destination = new URL(oldUrl, request.url);
      return NextResponse.rewrite(destination);
    }

    return NextResponse.next();

  } catch (err) {
    // On any network/parse error, let the request through normally
    console.error('[Middleware] Strapi redirect lookup failed:', err);
    return NextResponse.next();
  }
}

export const config = {
  matcher: [
    // Run on all paths except static assets and metadata endpoints
    '/((?!_next/static|_next/image|favicon.ico|icon.png|apple-icon.png|sitemap.xml|robots.txt).*)',
  ],
};
