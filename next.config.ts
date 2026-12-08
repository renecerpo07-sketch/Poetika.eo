import type { NextConfig } from "next";

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), interest-cohort=()" },
];

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    // Pexels sirve imágenes desde este dominio; nada más está permitido.
    remotePatterns: [{ protocol: "https", hostname: "images.pexels.com" }],
    formats: ["image/webp"],
  },
  // Rutas de la primera versión, para no romper enlaces guardados.
  async redirects() {
    return [
      { source: "/explorar", destination: "/inspiracion", permanent: true },
      { source: "/laboratorio", destination: "/escribir", permanent: true },
      { source: "/retos", destination: "/desafios", permanent: true },
      { source: "/poemas", destination: "/cuaderno", permanent: true },
      { source: "/colecciones", destination: "/cuaderno/colecciones", permanent: true },
    ];
  },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
};

export default nextConfig;
