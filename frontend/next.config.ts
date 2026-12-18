import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: "/president",
        destination: "/mot-du-president",
        permanent: true,
      },
      {
        source: "/blog",
        destination: "/actualites",
        permanent: true,
      },
      {
        source: "/resources",
        destination: "/publications",
        permanent: true,
      },
      {
        source: "/members",
        destination: "/partenaires",
        permanent: true,
      },
      {
        source: "/auth/login",
        destination: "/login",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
