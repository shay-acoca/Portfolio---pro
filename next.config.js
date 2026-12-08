/** @type {import('next').NextConfig} */
// STATIC_EXPORT=1 builds the public site as plain files (Render static site: free, never sleeps).
// The admin page and the API routes only exist in the server build.
const staticExport = process.env.STATIC_EXPORT === "1"

const nextConfig = {
  reactStrictMode: true,
  // Separate build folder so the static export never overwrites the server build in .next
  ...(staticExport ? { output: "export", trailingSlash: true, distDir: ".next-static" } : {}),
  images: {
    unoptimized: staticExport,
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
    ],
  },
}

module.exports = nextConfig
