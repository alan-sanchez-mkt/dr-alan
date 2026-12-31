'use client'

import { useActionState } from 'react'
import { solicitarCita, type EstadoForm } from '@/app/(frontend)/actions'
import { SelectorFecha } from './SelectorFecha'

const inicial: EstadoForm = { ok: false, mensaje: '' }

export function FormularioCita({ motivos }: { motivos: string[] }) {
  const [estado, accion, enviando] = useActionState(solicitarCita, inicial)

  return (
    <form className="form" action={accion} noValidate>
      <h2>Solicitar cita</h2>
      <div className="campo">
        <label htmlFor="nombre">Nombre completo</label>
        <input id="nombre" name="nombre" placeholder="Escribe tu nombre" autoComplete="name" required />
      </div>
      <div className="form__fila">
        <div className="campo">
          <label htmlFor="whatsapp">WhatsApp</label>
          <input id="whatsapp" name="whatsapp" placeholder="10 dígitos" inputMode="tel" autoComplete="tel" required />
        </div>
        <div className="campo">
          <label htmlFor="correo">Correo</label>
          <input id="correo" name="correo" type="email" placeholder="tu@correo.com" autoComplete="email" required />
        </div>
      </div>
      <div className="campo">
        <label htmlFor="motivo">Motivo de consulta</label>
        <select id="motivo" name="motivo" defaultValue="" required>
          <option value="" disabled>
            Selecciona una opción
          </option>
          {motivos.map((m) => (
            <option key={m} value={m}>
              {m}
            </option>
          ))}
          <option value="Otro / no estoy segura">Otro / no estoy segura</option>
        </select>
      </div>
      <div className="campo">
        <label htmlFor="fecha">Fecha preferida</label>
        <SelectorFecha id="fecha" name="fecha" etiqueta="Fecha preferida" />
      </div>
      <div className="campo">
        <label htmlFor="mensaje">Mensaje (opcional)</label>
        <textarea id="mensaje" name="mensaje" placeholder="Cuéntanos brevemente qué te gustaría consultar" />
      </div>
      {/* Honeypot anti-spam */}
      <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden style={{ display: 'none' }} />
      <label className="check">
        <input type="checkbox" name="privacidad" />{' '}
        <span>
          Acepto el{' '}
          <a href="/aviso-de-privacidad" target="_blank" rel="noopener">
            aviso de privacidad
          </a>{' '}
          y el tratamiento de mis datos de salud
        </span>
      </label>
      {estado.mensaje && (
        <p className={`form__msg ${estado.ok ? 'form__msg--ok' : 'form__msg--err'}`} role="status">
          {estado.mensaje}
        </p>
      )}
      <div>
        <button className="btn btn--primario" type="submit" disabled={enviando}>
          {enviando ? 'Enviando…' : 'Enviar solicitud'} <span aria-hidden>→</span>
        </button>
      </div>
    </form>
  )
}
