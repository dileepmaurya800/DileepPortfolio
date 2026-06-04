/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // icons used in the design come from external hosts
    remotePatterns: [
      { protocol: "https", hostname: "img.icons8.com" },
      { protocol: "https", hostname: "cdn3d.iconscout.com" },
    ],
  },
};

export default nextConfig;
