import type { NextConfig } from "next";

// A fully static site (`out/`), so it can be hosted anywhere: GitHub Pages, Vercel, Netlify,
// or any web server. For a GitHub Pages project site (example.github.io/eqlforgewebsite),
// build with NEXT_PUBLIC_BASE_PATH=/eqlforgewebsite.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
