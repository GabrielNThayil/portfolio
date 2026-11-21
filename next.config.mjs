/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Preview-image routes read these font files at runtime; make sure they ship with the functions
  outputFileTracingIncludes: {
    "/opengraph-image": ["./assets/fonts/**"],
    "/blog/opengraph-image": ["./assets/fonts/**"],
    "/blog/[slug]/opengraph-image": ["./assets/fonts/**"]
  }
};

export default nextConfig;
