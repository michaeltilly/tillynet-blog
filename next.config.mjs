/** @type {import('next').NextConfig} */
const nextConfig = {
  pageExtensions: ["js", "jsx", "md", "mdx", "ts", "tsx"],
  images: {
    unoptimized: true,
  },
  async redirects() {
    return [
      {
        source: "/projects/ccnp-journey",
        destination: "/projects/ccie-journey",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
