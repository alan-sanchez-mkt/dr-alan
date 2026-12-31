import { resendAdapter } from '@payloadcms/email-resend'
import { postgresAdapter } from '@payloadcms/db-postgres'
import { sqliteAdapter } from '@payloadcms/db-sqlite'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import { vercelBlobStorage } from '@payloadcms/storage-vercel-blob'
import path from 'path'
import { buildConfig } from 'payload'
import { fileURLToPath } from 'url'
import sharp from 'sharp'

import { Users } from './collections/Users'
import { Media } from './collections/Media'
import { Servicios } from './collections/Servicios'
import { Casos } from './collections/Casos'
import { Preguntas } from './collections/Preguntas'
import { Citas } from './collections/Citas'
import { Ajustes } from './globals/Ajustes'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

// En Vercel se usa Postgres (Neon); en local, un archivo SQLite.
const databaseURL = process.env.DATABASE_URL || ''
const db = /^postgres(ql)?:/.test(databaseURL)
  ? postgresAdapter({
      pool: { connectionString: databaseURL },
      // La base remota solo cambia mediante migraciones.
      push: false,
      migrationDir: path.resolve(dirname, 'migrations'),
    })
  : sqliteAdapter({ client: { url: databaseURL } })

export default buildConfig({
  admin: {
    user: Users.slug,
    importMap: {
      baseDir: path.resolve(dirname),
    },
  },
  collections: [Users, Media, Servicios, Casos, Preguntas, Citas],
  globals: [Ajustes],
  editor: lexicalEditor(),
  secret: process.env.PAYLOAD_SECRET || '',
  typescript: {
    outputFile: path.resolve(dirname, 'payload-types.ts'),
  },
  db,
  // Sin RESEND_API_KEY los correos no se envían; solo se anotan en la consola.
  email: process.env.RESEND_API_KEY
    ? resendAdapter({
        apiKey: process.env.RESEND_API_KEY,
        defaultFromAddress: process.env.CORREO_REMITENTE || 'onboarding@resend.dev',
        defaultFromName: 'Sitio del Dr. Alan',
      })
    : undefined,
  sharp,
  plugins: [
    // El disco de Vercel no persiste: las imágenes se guardan en Vercel Blob.
    vercelBlobStorage({
      enabled: Boolean(process.env.BLOB_READ_WRITE_TOKEN),
      collections: { media: true },
      token: process.env.BLOB_READ_WRITE_TOKEN,
      clientUploads: true,
      // Mismas columnas con o sin token, para que las migraciones no cambien.
      alwaysInsertFields: true,
    }),
  ],
})
