// One-off: upload the client's OG share images (Pointer 24 package) to the
// website-assets container under og/, keeping names. Uses the same auth as
// scripts/azure/upload-assets.mjs (DefaultAzureCredential → az login chain).
import { BlobServiceClient } from "@azure/storage-blob";
import { ClientSecretCredential } from "@azure/identity";
import { readdirSync, readFileSync } from "node:fs";
import { join, basename } from "node:path";

// Storage credentials from .env (same principal the app/pipeline uses)
function loadEnv() {
  const env = {};
  for (const line of readFileSync(".env", "utf8").split("\n")) {
    const m = line.match(/^([A-Z0-9_]+)=(.*)$/);
    if (m) env[m[1]] = m[2].replace(/^"|"$/g, "");
  }
  return env;
}
const env = loadEnv();
const account = env.AZURE_STORAGE_ACCOUNT_NAME || "ambientwebasset";
const containerName = env.AZURE_STORAGE_CONTAINER_NAME || "website-assets";
const sourceDir = "/Users/udayznanam/Downloads/OG-Tags-for-Developer/images";
const prefix = "og/";

const credential = new ClientSecretCredential(
  env.AZURE_TENANT_ID,
  env.AZURE_CLIENT_ID,
  env.AZURE_CLIENT_SECRET
);
const service = new BlobServiceClient(
  `https://${account}.blob.core.windows.net`,
  credential
);
const container = service.getContainerClient(containerName);

const files = readdirSync(sourceDir).filter((f) => f.toLowerCase().endsWith(".jpg")).sort();
console.log(`Uploading ${files.length} images to ${containerName}/${prefix} …`);

let uploaded = 0;
for (const file of files) {
  const blobName = prefix + basename(file);
  const local = join(sourceDir, file);
  const body = readFileSync(local);
  const blob = container.getBlockBlobClient(blobName);
  await blob.uploadData(body, {
    blobHTTPHeaders: {
      blobContentType: "image/jpeg",
      blobCacheControl: "public, max-age=86400",
    },
  });
  uploaded++;
  console.log(`  ✓ ${blobName} (${body.length} bytes)`);
}
console.log(`Done: ${uploaded}/${files.length} uploaded.`);
