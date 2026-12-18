/** @type {import('next').NextConfig} */
const nextConfig = {
  // async rewrites() {
  //   return {
  //     fallback: [
  //       {
  //         source: '/api/:path*',
  //         destination: `https://interior-exterior-designer-git-main-tarun-choudhurys-projects.vercel.app/:path*`,
  //       },
  //     ],
  //   }
  // },
  // Stop next dev from writing an AGENTS.md into the repo
  agentRules: false,
  experimental: {
    agentUpgrade: false,
    // src/proxy.ts runs on /api/items/*, and cuts bodies at 10 MB by default, items take up to 8 images of 10 MB
    proxyClientMaxBodySize: '90mb'
  },
  images: {
    // Next 16 only allows quality 75 unless listed, the hero carousel and image zoom use 100
    qualities: [75, 100],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'res.cloudinary.com',
        pathname: '**'
      }
    ]
  }
}

export default nextConfig
