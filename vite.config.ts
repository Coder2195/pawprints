import { cloudflare } from "@cloudflare/vite-plugin";
import { imagesOptimizer } from "@vinext/cloudflare/images/images-optimizer";
import vinext from "vinext";
import { defineConfig } from "vite";

export default defineConfig({
	plugins: [
		vinext({
			prerender: { routes: "*" },
			images: { optimizer: imagesOptimizer() },
      
		}),
		cloudflare({
			viteEnvironment: {
				name: "rsc",
				childEnvironments: ["ssr"],
        
			},
		}),
	],
});
