'use client'

import { useState } from 'react'

export function Faq({ items }: { items: { id: number; pregunta: string; respuesta: string }[] }) {
  const [abierto, setAbierto] = useState<number | null>(items[0]?.id ?? null)
  return (
    <div className="faq__lista">
      {items.map((it) => {
        const open = abierto === it.id
        return (
          <div className="faq__item" key={it.id}>
            <h3>
              <button
                type="button"
                className="faq__q"
                aria-expanded={open}
                onClick={() => setAbierto(open ? null : it.id)}
              >
                {it.pregunta}
                <span aria-hidden>{open ? '–' : '+'}</span>
              </button>
            </h3>
            {open && <p className="faq__a">{it.respuesta}</p>}
          </div>
        )
      })}
    </div>
  )
}
