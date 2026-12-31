import { getPayload } from 'payload'
import config from '@payload-config'

export const getClient = async () => getPayload({ config })

export async function getAjustes() {
  const payload = await getClient()
  return payload.findGlobal({ slug: 'ajustes' })
}

export async function getServicios({ soloDestacados = false } = {}) {
  const payload = await getClient()
  const { docs } = await payload.find({
    collection: 'servicios',
    sort: 'orden',
    limit: 50,
    pagination: false,
    ...(soloDestacados ? { where: { destacado: { equals: true } } } : {}),
  })
  return docs
}

export async function getCasos({ soloDestacados = false } = {}) {
  const payload = await getClient()
  const { docs } = await payload.find({
    collection: 'casos',
    sort: 'orden',
    limit: 100,
    depth: 1,
    pagination: false,
    ...(soloDestacados ? { where: { destacado: { equals: true } } } : {}),
  })
  return docs
}

export async function getPreguntas() {
  const payload = await getClient()
  const { docs } = await payload.find({
    collection: 'preguntas',
    sort: 'orden',
    limit: 50,
    pagination: false,
  })
  return docs
}

export const romano = ['I', 'II', 'III', 'IV', 'V', 'VI']
export const dosDigitos = (n: number) => String(n).padStart(2, '0')
