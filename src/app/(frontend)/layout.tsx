import type { Metadata } from 'next'
import { Cormorant_Garamond, Jost } from 'next/font/google'
import React from 'react'

import { SiteFooter } from '@/components/SiteFooter'
import { SiteNav } from '@/components/SiteNav'
import { getAjustes } from '@/lib/data'
import { urlSitio } from '@/lib/sitio'
import './styles.css'

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '500'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
  display: 'swap',
})

const jost = Jost({
  subsets: ['latin'],
  weight: ['300', '400', '500'],
  variable: '--font-jost',
  display: 'swap',
})

// El pie de página lee la base de datos: se genera en cada visita.
export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  metadataBase: new URL(urlSitio),
  openGraph: { type: 'website', locale: 'es_MX', siteName: 'Dr. Alan Sánchez Gámez' },
  twitter: { card: 'summary_large_image' },
  title: {
    default: 'Dr. Alan Sánchez Gámez — Uroginecología y cirugía de piso pélvico',
    template: '%s · Dr. Alan Sánchez Gámez',
  },
  description:
    'Uroginecología y cirugía de piso pélvico en MEDIFEM. Incontinencia urinaria, prolapso, vejiga hiperactiva e infecciones recurrentes, con atención privada y cirugía de mínima invasión.',
}

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const ajustes = await getAjustes()
  return (
    <html lang="es" className={`${cormorant.variable} ${jost.variable}`}>
      <body>
        <SiteNav whatsapp={ajustes.whatsapp ?? ''} />
        <main>{children}</main>
        <SiteFooter a={ajustes} />
      </body>
    </html>
  )
}
