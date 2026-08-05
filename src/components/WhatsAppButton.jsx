import { useEffect, useState } from 'react'
import { whatsappUrl, whatsappIsConfigured } from '../config/site'
import Icon from './ui/Icon'

export default function WhatsAppButton() {
  const [scrolled, setScrolled] = useState(false)
  const [enZonaConBoton, setEnZonaConBoton] = useState(false)
  const [barDismissed, setBarDismissed] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 420)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  /* Se oculta donde ya hay un botón de WhatsApp a la vista, para no
     superponerse con el formulario de contacto ni con el pie de página. */
  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return
    const zonas = [document.querySelector('#contacto'), document.querySelector('footer')].filter(
      Boolean,
    )
    if (!zonas.length) return

    const visibles = new Set()
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) visibles.add(entry.target)
          else visibles.delete(entry.target)
        })
        setEnZonaConBoton(visibles.size > 0)
      },
      { rootMargin: '0px 0px -25% 0px' },
    )
    zonas.forEach((zona) => observer.observe(zona))
    return () => observer.disconnect()
  }, [])

  const showBar = scrolled && !barDismissed && !enZonaConBoton
  const linkProps = {
    href: whatsappUrl('general'),
    target: whatsappIsConfigured ? '_blank' : undefined,
    rel: whatsappIsConfigured ? 'noopener noreferrer' : undefined,
  }

  return (
    <>
      {/* Botón flotante — visible desde tablet en adelante */}
      <a
        {...linkProps}
        aria-label={
          whatsappIsConfigured
            ? 'Solicitar orientación por WhatsApp'
            : 'Solicitar orientación — ir a la sección de contacto'
        }
        className={`group fixed right-5 bottom-5 z-40 hidden items-center gap-0 overflow-hidden rounded-full border border-navy/12 bg-navy text-warm shadow-[0_10px_30px_-12px_rgba(9,15,31,0.55)] transition-all duration-400 ease-out hover:border-gold hover:bg-ink md:right-7 md:bottom-7 md:flex ${
          enZonaConBoton ? 'pointer-events-none translate-y-4 opacity-0' : 'opacity-100'
        }`}
      >
        <span className="flex h-14 w-14 shrink-0 items-center justify-center">
          <Icon name="whatsapp" className="h-6.5 w-6.5" />
        </span>
        <span className="grid grid-cols-[0fr] transition-[grid-template-columns] duration-400 ease-out group-hover:grid-cols-[1fr] group-focus-visible:grid-cols-[1fr]">
          <span className="overflow-hidden">
            <span className="block pr-6 pl-0.5 text-[14.5px] font-semibold whitespace-nowrap">
              Solicitar orientación
            </span>
          </span>
        </span>
      </a>

      {/* Botón flotante compacto en celular (cuando la barra está cerrada) */}
      <a
        {...linkProps}
        aria-label={
          whatsappIsConfigured
            ? 'Solicitar orientación por WhatsApp'
            : 'Solicitar orientación — ir a la sección de contacto'
        }
        className={`fixed right-4 z-40 flex h-14 w-14 items-center justify-center rounded-full border border-navy/12 bg-navy text-warm shadow-[0_10px_30px_-12px_rgba(9,15,31,0.55)] transition-all duration-400 ease-out md:hidden ${
          showBar || enZonaConBoton
            ? 'pointer-events-none translate-y-3 opacity-0'
            : 'translate-y-0 opacity-100'
        }`}
        style={{ bottom: 'calc(16px + env(safe-area-inset-bottom))' }}
      >
        <Icon name="whatsapp" className="h-6.5 w-6.5" />
      </a>

      {/* Barra inferior en celular */}
      <div
        className={`fixed inset-x-0 bottom-0 z-40 border-t border-line bg-warm/96 backdrop-blur-md transition-transform duration-400 ease-out md:hidden ${
          showBar ? 'translate-y-0' : 'translate-y-full'
        }`}
        style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
        aria-hidden={!showBar}
      >
        <div className="flex items-center gap-3 px-4 py-3">
          <a
            {...linkProps}
            tabIndex={showBar ? 0 : -1}
            className="flex min-h-12 flex-1 items-center justify-center gap-2.5 rounded-[6px] border border-navy bg-navy px-5 text-[15px] font-semibold text-warm transition-colors duration-300 hover:border-gold hover:bg-ink"
          >
            <Icon name="whatsapp" className="h-5 w-5" />
            Escribir por WhatsApp
          </a>
          <button
            type="button"
            onClick={() => setBarDismissed(true)}
            tabIndex={showBar ? 0 : -1}
            className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[6px] border border-line text-navy transition-colors duration-300 hover:border-gold"
          >
            <span className="sr-only">Cerrar barra de contacto</span>
            <Icon name="close" className="h-5 w-5" strokeWidth={1.4} />
          </button>
        </div>
      </div>
    </>
  )
}
