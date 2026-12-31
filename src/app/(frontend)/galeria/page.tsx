import type { Metadata } from 'next'

import { CasosGaleria } from '@/components/CasosGaleria'
import { aVista } from '@/lib/casos'
import { getCasos } from '@/lib/data'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'Galería de casos',
  description:
    'Resultados reales mostrados con respeto. Imágenes clínicas publicadas con consentimiento informado y difuminadas por defecto.',
}

export default async function GaleriaPage() {
  const casos = await getCasos()

  return (
    <>
      <section className="pagina-cab pagina-cab--galeria">
        <div>
          <p className="eyebrow">Galería de casos</p>
          <h1 className="display h-lg">
            Resultados reales,
            <br />
            <em>mostrados con respeto.</em>
          </h1>
          <p className="lead lead--sm" style={{ maxWidth: 600 }}>
            Una muestra de procedimientos realizados por el Dr. Alan Sánchez Gámez. Todas las imágenes se
            publican con autorización de las pacientes y sin datos que permitan identificarlas.
          </p>
        </div>
        <aside className="aviso-sensible">
          <p className="eyebrow" style={{ letterSpacing: '0.22em', fontSize: 11.5 }}>
            Aviso · Contenido gráfico
          </p>
          <p>
            Estas fotografías muestran procedimientos quirúrgicos y pueden resultar impactantes. Por eso
            aparecen difuminadas hasta que decides verlas.
          </p>
        </aside>
      </section>

      <CasosGaleria casos={casos.map(aVista)} completo />

      <div className="nota-legal">
        <p>
          Los resultados varían en cada paciente. Las imágenes tienen fines informativos y no sustituyen una
          valoración médica. Publicadas con consentimiento informado.
        </p>
      </div>
    </>
  )
}
