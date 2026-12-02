import type { NextConfig } from "next";

/**
 * Export estático (HTML/CSS/JS) para hosting tipo Apache/cPanel.
 *
 * - BASE_PATH: subdirectorio donde se publica el sitio.
 *     · Raíz de un dominio (ej. https://aviat2.riojadev.com.ar) → sin definir.
 *     · Subcarpeta (ej. https://cassdev.com.ar/aviat)          → BASE_PATH=/aviat
 * - images.unoptimized → requerido por el export estático (sin servidor de imágenes).
 * - trailingSlash → genera carpetas con index.html, más amigable para Apache/cPanel.
 */
const basePath = process.env.BASE_PATH?.replace(/\/$/, "") || undefined;

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  assetPrefix: basePath,
  distDir: "dist",
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
