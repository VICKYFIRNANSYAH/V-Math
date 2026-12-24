import type { NextConfig } from "next";

// Tampil di https://firnansyah.web.id/projects/v-math
const basePath = "/projects/v-math";

// Alamat lama dialihkan ke alamat baru. Permintaan yang diteruskan website utama
// memakai host v-math.vercel.app, jadi tidak ikut dialihkan.
const oldHost = [{ type: "host" as const, value: "v-math.firnansyah.web.id" }];
const moved = (source: string) => ({
  source,
  has: oldHost,
  destination: `https://firnansyah.web.id${basePath}/:path*`,
  basePath: false as const,
  permanent: true,
});

const nextConfig: NextConfig = {
  basePath,
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
  async redirects() {
    return [
      moved(`${basePath}/:path*`),
      moved("/:path*"),
      { source: "/", destination: basePath, basePath: false, permanent: false },
    ];
  },
};

export default nextConfig;
