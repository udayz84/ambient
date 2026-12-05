/* eslint-disable @typescript-eslint/no-explicit-any */
import type { Metadata } from "next";
import Script from "next/script";
import { Geist, Geist_Mono } from "next/font/google";
import { Navbar } from "@/components/navbar/Navbar";
import { SiteFooterWrapper } from "@/components/site-footer/SiteFooterWrapper";
import { NewsletterPopup } from "@/components/newsletter-popup/NewsletterPopup";
import { CookieConsent } from "@/components/cookie-consent/CookieConsent";
import { SmoothScroll } from "@/components/SmoothScroll";
import {
  getNavbar,
  getFooter,
  getApplicationPages,
  type ApplicationPageSummary,
} from "@/lib/strapi";
import { TabletScaleInit } from "@/components/shared/TabletScaleInit";
import { GoogleAnalytics } from "@/components/analytics/GoogleAnalytics";
import { GA4_MEASUREMENT_ID, GTM_ID } from "@/lib/analytics";
import { TURNSTILE_SITE_KEY } from "@/lib/recaptcha";
import "./globals.css";

export const dynamic = "force-dynamic";
export const revalidate = 0;

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Ambient Scientific",
    template: "%s | Ambient Scientific",
  },
  description:
    "Ambient Scientific builds energy-aware, programmable, mixed-signal AI processors that deliver orders-of-magnitude improvements in performance-per-watt from microwatt edge devices to hyperscaler cloud.",
  // Fresh URLs bypass previously cached redirects to missing Blob Storage files.
  icons: {
    icon: [{ url: "/icon.png?v=20261019", type: "image/png", sizes: "512x512" }],
    apple: [{ url: "/apple-icon.png?v=20261019", type: "image/png", sizes: "180x180" }],
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  let navbar: any = null;
  let footer: any = null;
  let applicationPages: ApplicationPageSummary[] | undefined = undefined;
  const [navbarRes, footerRes, applicationPagesRes] = await Promise.allSettled([
    getNavbar<any>(),
    getFooter<any>(),
    getApplicationPages(),
  ]);
  if (navbarRes.status === "fulfilled") navbar = navbarRes.value;
  if (footerRes.status === "fulfilled") footer = footerRes.value;
  if (applicationPagesRes.status === "fulfilled") {
    applicationPages = applicationPagesRes.value;
  }
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full overflow-x-clip scroll-smooth antialiased bg-black`}
      data-scroll-behavior="smooth"
    >
      <body className="flex min-h-full flex-col overflow-x-clip bg-black">
        {/* Google Tag Manager (noscript) */}
        <noscript>
          <iframe
            src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>
        {/* End Google Tag Manager (noscript) */}
        <TabletScaleInit />
        <SmoothScroll>
          <Navbar
            data={navbar?.header}
            brandData={navbar?.brand}
            applicationPages={applicationPages}
          />
          {children}
          <SiteFooterWrapper data={footer?.footer} brandData={navbar?.brand} newsletterData={footer?.newsletter} />
        </SmoothScroll>
        <NewsletterPopup />
        <CookieConsent />
        {/* Google Analytics Initialization & Consent Mode v2 */}
        <Script id="ga4-init" strategy="afterInteractive">
          {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
var consentChoice = null;
try {
  var stored = localStorage.getItem('cookie-consent');
  if (stored) {
    var parsed = JSON.parse(stored);
    if (parsed && (parsed.choice === 'accepted' || parsed.choice === 'rejected')) {
      consentChoice = parsed.choice;
    }
  }
} catch(e){}
gtag('consent', 'default', {
  'analytics_storage': consentChoice === 'rejected' ? 'denied' : 'granted',
  'ad_storage': consentChoice === 'rejected' ? 'denied' : 'granted',
  'ad_user_data': consentChoice === 'rejected' ? 'denied' : 'granted',
  'ad_personalization': consentChoice === 'rejected' ? 'denied' : 'granted'
});
gtag('js', new Date());
gtag('config', '${GA4_MEASUREMENT_ID}', {
  send_page_view: false
});`}
        </Script>
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${GA4_MEASUREMENT_ID}`}
          strategy="afterInteractive"
        />
        {/* Google Tag Manager */}
        <Script id="gtm" strategy="afterInteractive">
          {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','${GTM_ID}');`}
        </Script>
        {/* End Google Tag Manager */}
        {/* Cloudflare Turnstile */}
        {TURNSTILE_SITE_KEY && (
          <Script
            src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit"
            strategy="afterInteractive"
          />
        )}
        {/* Leadfeeder Tracking */}
        <Script id="leadfeeder" strategy="afterInteractive">
          {`(function(ss,ex){
  window.ldfdr=window.ldfdr||function(){
    (ldfdr._q=ldfdr._q||[]).push([].slice.call(arguments));
  };
  (function(d,s){
    fs=d.getElementsByTagName(s)[0];
    function ce(src){
      var cs=d.createElement(s);
      cs.src=src;
      cs.async=1;
      fs.parentNode.insertBefore(cs,fs);
    };
    ce('https://sc.lfeeder.com/lftracker_v1_'+ss+(ex?'_'+ex:'')+'.js');
  })(document,'script');
})('DzLR5a5qWwzaBoQ2');`}
        </Script>
        {/* Real-time SPA Route Change Tracking for all pages */}
        <GoogleAnalytics />
      </body>
    </html>
  );
}
