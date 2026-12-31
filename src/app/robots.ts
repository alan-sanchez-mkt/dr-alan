import type { MetadataRoute } from 'next'

import { urlSitio } from '@/lib/sitio'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', allow: ['/', '/api/media/'], disallow: ['/admin', '/api/'] },
    sitemap: `${urlSitio}/sitemap.xml`,
  }
}
