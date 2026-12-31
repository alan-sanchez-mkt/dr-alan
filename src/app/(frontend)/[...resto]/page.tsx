import { notFound } from 'next/navigation'

// Cualquier dirección sin página muestra el 404 con el diseño del sitio.
export default function Resto() {
  notFound()
}
