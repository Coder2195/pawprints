import type { NextConfig } from "next";

const nextConfig: NextConfig = {
	/* config options here */
	images: {
		remotePatterns: [
			new URL("https://lh3.googleusercontent.com/**"),
			new URL("https://iili.io/**"),
		],
	},
	async rewrites() {
		return [
			{
				source: "/api/upload-image",
				destination:
					"https://freeimage.host/api/1/upload?key=6d207e02198a847aa98d0a2a901485a5",
			},
		];
	},
};

export default nextConfig;
