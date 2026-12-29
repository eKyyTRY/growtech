import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  serverExternalPackages: ["pg"],
  // Izinkan akses dev server lewat 127.0.0.1 selain localhost, plus tunnel ngrok.
  allowedDevOrigins: [
    "127.0.0.1",
    "localhost",
    "citadel-giddily-giver.ngrok-free.dev",
    "baritone-sandbank-sierra.ngrok-free.dev",
    "*.ngrok-free.dev",
  ],
  async redirects() {
    return [
      { source: "/aplikasi", destination: "/layanan/aplikasi-mobile", permanent: false },
      { source: "/video", destination: "/layanan/video-company-profile", permanent: false },
    ];
  },
  devIndicators: false,
  agentRules: false,
};

export default nextConfig;
