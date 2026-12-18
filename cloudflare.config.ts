import { bindings, defineConfig, defineWorker } from "cf/config";

export default defineConfig({
  
	worker: defineWorker({
		name: "pawprints",
    
		entrypoint: "vinext/server/fetch-handler",
    compatibilityFlags: ["nodejs_compat_populate_process_env"],
		compatibilityDate: "2026-12-17",
		assets: {
			htmlHandling: "none",
			notFoundHandling: "none",
			runWorkerFirst: ["/*", "!/_next/static/*", "!/*/_next/static/*"],
		},
		env: {
			ASSETS: bindings.assets(),
			IMAGES: bindings.images(),
      DATABASE_URL: bindings.secret(),
      GOOGLE_CLIENT_ID: bindings.secret(),
      GOOGLE_CLIENT_SECRET: bindings.secret(),
      BETTER_AUTH_SECRET: bindings.secret(),
		},
	}),
});

