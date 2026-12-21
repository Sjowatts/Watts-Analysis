import type { NextConfig } from "next"

// Served from https://sjowatts.github.io/Watts-Analysis/ on GitHub Pages.
// NEXT_PUBLIC_BASE_PATH is empty for local dev and set for the export build.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? ""

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  basePath,
  images: { unoptimized: true },
}

export default nextConfig
