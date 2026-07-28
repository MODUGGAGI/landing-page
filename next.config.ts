import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  // The app has no client-side route transitions. Keeping basePath empty lets
  // vinext prerender the root route while assetPrefix serves it from Pages.
  basePath: "",
  assetPrefix:
    process.env.GITHUB_ACTIONS === "true" ? "/landing-page/" : undefined,
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
