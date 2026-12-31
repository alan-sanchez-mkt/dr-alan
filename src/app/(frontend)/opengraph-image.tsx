import { readFile } from 'node:fs/promises'
import { join } from 'node:path'
import { ImageResponse } from 'next/og'

export const alt = 'Dr. Alan Sánchez Gámez — Uroginecología y cirugía de piso pélvico'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default async function Imagen() {
  // El archivo tiene extensión .png pero es un JPEG.
  const retrato = await readFile(join(process.cwd(), 'public/images/retrato.png'), 'base64')

  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', background: '#f7f2ec' }}>
        <div
          style={{
            width: 680,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            padding: '0 64px',
            color: '#2a1e23',
          }}
        >
          <div style={{ fontSize: 24, letterSpacing: 4, color: '#7c1d3f' }}>UROGINECOLOGÍA</div>
          <div style={{ fontSize: 68, lineHeight: 1.1, marginTop: 24 }}>Dr. Alan Sánchez Gámez</div>
          <div style={{ fontSize: 30, lineHeight: 1.4, marginTop: 28, color: '#6f6268' }}>
            Cirugía de piso pélvico · MEDIFEM, Irapuato
          </div>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={`data:image/jpeg;base64,${retrato}`}
          alt=""
          width={520}
          height={630}
          style={{ objectFit: 'cover', objectPosition: '22% 0' }}
        />
      </div>
    ),
    size,
  )
}
