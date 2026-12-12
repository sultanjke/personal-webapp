/** @type {import('next').NextConfig} */
const nextConfig = {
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
  // www.mecheyev.xyz is the only public address: send the bare domain there permanently (301/308),
  // so search engines don't see two copies of the site.
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "mecheyev.xyz" }],
        destination: "https://www.mecheyev.xyz/:path*",
        permanent: true,
      },
      // the site used to have Russian and Kazakh versions (and /en for English): old links land on the home page
      {
        source: "/:lang(en|ru|kk)",
        destination: "/",
        permanent: true,
      },
    ];
  },
};

module.exports = nextConfig;
