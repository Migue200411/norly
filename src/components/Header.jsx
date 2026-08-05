import { useEffect, useState } from 'react'
import { brand, navLinks, whatsappUrl, whatsappIsConfigured, contact } from '../config/site'
import Logo from './ui/Logo'
import Icon from './ui/Icon'
import Button from './ui/Button'

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('#inicio')

  /* Encabezado compacto al desplazarse */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  /* Enlace activo según la sección visible */
  useEffect(() => {
    const sections = navLinks
      .map((link) => document.querySelector(link.href))
      .filter(Boolean)
    if (!sections.length || typeof IntersectionObserver === 'undefined') return
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
        if (visible) setActive(`#${visible.target.id}`)
      },
      { rootMargin: '-45% 0px -50% 0px', threshold: [0, 0.25, 0.5] },
    )
    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  /* Bloquear el scroll del cuerpo con el menú móvil abierto */
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  /* Cerrar con Escape */
  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <>
      <a
        href="#contenido"
        className="sr-only rounded-[6px] focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-100 focus:bg-navy focus:px-4 focus:py-3 focus:text-sm focus:font-semibold focus:text-warm"
      >
        Saltar al contenido principal
      </a>

      <header
        className={`fixed inset-x-0 top-0 z-50 border-b transition-[height,background-color,border-color,box-shadow] duration-400 ease-out ${
          scrolled
            ? 'h-17 border-line/90 bg-warm/88 shadow-[0_1px_20px_-14px_rgba(9,15,31,0.45)] backdrop-blur-md'
            : 'h-[74px] border-transparent bg-warm/70 backdrop-blur-sm md:h-[82px]'
        }`}
      >
        <div className="container-page flex h-full items-center justify-between gap-6">
          <a
            href="#inicio"
            aria-label={`${brand.logoAlt} — Ir al inicio`}
            className="flex shrink-0 items-center gap-4 rounded-[4px] transition-opacity duration-300 hover:opacity-85"
          >
            {/* Escritorio y tablet: lockup oficial completo */}
            <Logo
              className="hidden sm:flex"
              imgClassName={`w-auto transition-[height] duration-400 ease-out ${
                scrolled ? 'h-11 md:h-12' : 'h-12 md:h-14'
              }`}
            />
            {/* Celular: monograma oficial + nombre */}
            <Logo compact withWordmark className="sm:hidden" imgClassName="h-9 w-auto" />

            {/* Relación marca ↔ profesional */}
            <span
              className={`hidden shrink-0 border-l border-line pl-4 leading-none 2xl:block ${
                scrolled ? '2xl:hidden' : ''
              }`}
            >
              <span className="block font-serif text-[17px] text-navy">{brand.professional}</span>
              <span className="mt-1.5 block font-sans text-[9px] font-semibold tracking-[0.22em] text-gold-deep uppercase">
                {brand.professionalRoleLong}
              </span>
            </span>
          </a>

          {/* Navegación de escritorio */}
          <nav aria-label="Principal" className="hidden xl:block">
            <ul className="flex items-center gap-6 2xl:gap-8">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    data-active={active === link.href}
                    aria-current={active === link.href ? 'page' : undefined}
                    className="link-underline relative py-2 text-[14.5px] font-medium text-text/80 transition-colors duration-300 hover:text-navy data-[active=true]:text-navy"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="hidden shrink-0 items-center gap-4 xl:flex">
            <Button
              href={whatsappUrl('general')}
              target={whatsappIsConfigured ? '_blank' : undefined}
              rel={whatsappIsConfigured ? 'noopener noreferrer' : undefined}
              className={scrolled ? 'min-h-11 px-5' : 'px-5'}
            >
              <Icon name="whatsapp" className="h-4.5 w-4.5" />
              Solicitar orientación
            </Button>
          </div>

          {/* Botón de menú móvil */}
          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-expanded={open}
            aria-controls="menu-movil"
            className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[6px] border border-navy/15 text-navy transition-colors duration-300 hover:border-gold xl:hidden"
          >
            <span className="sr-only">Abrir menú de navegación</span>
            <Icon name="menu" className="h-6 w-6" strokeWidth={1.4} />
          </button>
        </div>
      </header>

      {/* Panel lateral móvil */}
      <div
        className={`fixed inset-0 z-60 xl:hidden ${open ? '' : 'pointer-events-none'}`}
        aria-hidden={!open}
      >
        <div
          onClick={() => setOpen(false)}
          className={`absolute inset-0 bg-ink/45 backdrop-blur-[2px] transition-opacity duration-400 ${
            open ? 'opacity-100' : 'opacity-0'
          }`}
        />
        <div
          id="menu-movil"
          role="dialog"
          aria-modal="true"
          aria-label="Menú de navegación"
          className={`absolute inset-y-0 right-0 flex w-[min(88vw,380px)] flex-col bg-warm shadow-[-24px_0_60px_-40px_rgba(9,15,31,0.6)] transition-transform duration-400 ease-out ${
            open ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          <div className="flex items-center justify-between border-b border-line px-5 py-4">
            <Logo compact withWordmark imgClassName="h-9 w-auto" />
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="flex h-11 w-11 items-center justify-center rounded-[6px] border border-navy/15 text-navy transition-colors duration-300 hover:border-gold"
            >
              <span className="sr-only">Cerrar menú</span>
              <Icon name="close" className="h-5 w-5" strokeWidth={1.4} />
            </button>
          </div>

          <nav aria-label="Navegación móvil" className="flex-1 overflow-y-auto px-5 py-3">
            <ul className="divide-y divide-line">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="flex min-h-14 items-center justify-between gap-4 font-serif text-[22px] text-ink transition-colors duration-300 hover:text-gold-deep"
                  >
                    {link.label}
                    <Icon name="arrowRight" className="h-4 w-4 text-gold" />
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="border-t border-line px-5 py-5 pb-[max(20px,env(safe-area-inset-bottom))]">
            <Button
              href={whatsappUrl('general')}
              target={whatsappIsConfigured ? '_blank' : undefined}
              rel={whatsappIsConfigured ? 'noopener noreferrer' : undefined}
              onClick={() => setOpen(false)}
              fullWidth
            >
              <Icon name="whatsapp" className="h-5 w-5" />
              Solicitar orientación
            </Button>
            <p className="mt-4 flex items-center gap-2 text-[13px] text-muted">
              <Icon name="instagram" className="h-4 w-4 text-gold" />
              <a
                href={contact.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="link-underline"
              >
                {contact.instagramHandle}
              </a>
            </p>
          </div>
        </div>
      </div>
    </>
  )
}
