/** @type {import('next').NextConfig} */
// const withMDX = require('@next/mdx')()
// const  {withContentlayer} = require('next-contentlayer');

const nextConfig = {
  // reactStrictMode: true,
  // experimental: {
  //   useLightningcss: true,
  // },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "api.microlink.io",
      },
    ],
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  pageExtensions: ["js", "jsx", "mdx", "md", "ts", "tsx"],
  // sassOptions: {
  //   includePaths: [path.join(__dirname, 'styles')],
  // },
};

module.exports = nextConfig;
