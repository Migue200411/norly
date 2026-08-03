import { useState } from 'react'
import Icon from './ui/Icon'

/* Aviso discreto de que se trata de un boceto de presentación.
   Eliminar este componente (y su uso en App.jsx) antes de publicar. */

export default function DraftBanner() {
  const [open, setOpen] = useState(true)

  if (!open) return null

  return (
    <div className="fixed bottom-4 left-4 z-30 hidden max-w-[320px] lg:block">
      <div className="flex items-start gap-3 rounded-[6px] border border-dashed border-gold/45 bg-warm/95 px-4 py-3 shadow-soft backdrop-blur-sm">
        <span className="mt-0.5 h-1.5 w-1.5 shrink-0 rotate-45 bg-gold" aria-hidden="true" />
        <p className="text-[12px] leading-relaxed text-muted">
          <span className="font-semibold text-navy">Boceto de presentación.</span> Los textos son
          provisionales y la información entre corchetes está pendiente de confirmación por parte de
          la abogada.
        </p>
        <button
          type="button"
          onClick={() => setOpen(false)}
          className="-mt-1 -mr-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-[4px] text-gray-mid transition-colors duration-300 hover:text-navy"
        >
          <span className="sr-only">Ocultar aviso de boceto</span>
          <Icon name="close" className="h-3.5 w-3.5" strokeWidth={1.6} />
        </button>
      </div>
    </div>
  )
}
