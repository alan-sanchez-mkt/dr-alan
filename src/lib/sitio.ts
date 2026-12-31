// Dirección pública del sitio. Con dominio propio, define NEXT_PUBLIC_SITE_URL.
export const urlSitio =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : 'http://localhost:3000')
