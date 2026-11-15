import type { NextConfig } from "next"

const nextConfig: NextConfig = {
  // Permite abrir o servidor de desenvolvimento por um túnel (ngrok) para mostrar a alguém.
  allowedDevOrigins: ["*.ngrok-free.app", "*.ngrok-free.dev", "*.ngrok.app", "*.ngrok.dev"],
}

export default nextConfig
