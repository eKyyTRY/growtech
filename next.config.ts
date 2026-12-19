import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  serverExternalPackages: ["pg"],
  // Izinkan akses dev server lewat 127.0.0.1 selain localhost, plus tunnel ngrok.
  allowedDevOrigins: [
    "127.0.0.1",
    "localhost",
    "citadel-giddily-giver.ngrok-free.dev",
    "frivolous-celery-dissuade.ngrok-free.dev",
  ],
  devIndicators: false,
  agentRules: false,
};

export default nextConfig;
