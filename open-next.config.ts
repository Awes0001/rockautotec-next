import { defineCloudflareConfig } from "@opennextjs/cloudflare";
import staticAssetsIncrementalCache from "@opennextjs/cloudflare/overrides/incremental-cache/static-assets-incremental-cache";

/**
 * Prerendered pages are served straight from the build (Workers Static Assets): no KV/R2/D1 needed, which keeps
 * us on the free plan. Trade-off: time-based revalidation (home page, /reviews) refreshes on the next deploy
 * instead of daily — newly approved reviews appear after the next deploy.
 */
export default defineCloudflareConfig({
  incrementalCache: staticAssetsIncrementalCache,
});
