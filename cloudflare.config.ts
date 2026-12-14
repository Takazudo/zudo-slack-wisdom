import { bindings, defineConfig } from "cf/config";
import * as entrypoint from "./dist/_worker.js" with { type: "cf-worker" };

// zfb 9 adapter preview serves packaged Cloudflare Build Output from this
// file. Production and PR deploys still go through wrangler.toml.
export default defineConfig({
  worker: {
    name: "zudo-slack-wisdom",
    entrypoint,
    compatibilityDate: "2024-12-01",
    compatibilityFlags: ["nodejs_compat"],
    env: { ASSETS: bindings.assets() },
    assets: { notFoundHandling: "404-page", runWorkerFirst: false },
  },
});
