import { brand, contact, footerLinks, legalLinks, legalNotice } from '../config/site'
import Icon from './ui/Icon'
import Logo from './ui/Logo'

const areas = ['Insolvencia', 'Derecho comercial', 'Sociedades', 'Conciliación extrajudicial']

function FooterHeading({ children }) {
  return (
    <h3 className="font-sans text-[10.5px] font-bold tracking-[0.22em] text-champagne uppercase">
      {children}
    </h3>
  )
}

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="on-dark relative bg-ink" aria-labelledby="pie-titulo">
      <h2 id="pie-titulo" className="sr-only">
        Información de la firma
      </h2>
      <span aria-hidden="true" className="gold-gradient block h-px opacity-40" />

      <div className="container-page">
        <div className="grid gap-12 py-16 md:grid-cols-2 md:py-20 lg:grid-cols-[1.5fr_0.8fr_0.8fr_1fr] lg:gap-10">
          {/* Marca */}
          <div>
            {/* El logotipo oficial lleva el wordmark en azul oscuro: sobre el fondo
                azul del pie se coloca sobre una superficie marfil para conservar
                el contraste y la identidad original, sin redibujarlo. */}
            <span className="inline-flex rounded-[6px] bg-ivory px-5 py-4">
              <Logo imgClassName="h-15 w-auto sm:h-16" />
            </span>

            <p className="mt-7 font-serif text-[26px] leading-none text-warm">
              {brand.professional}
            </p>
            <p className="mt-2.5 font-sans text-[10.5px] font-semibold tracking-[0.24em] text-champagne uppercase">
              {brand.professionalRole}
            </p>
          </div>

          {/* Áreas */}
          <div>
            <FooterHeading>Áreas principales</FooterHeading>
            <ul className="mt-5 space-y-3">
              {areas.map((area) => (
                <li key={area} className="text-[15px] text-warm/70">
                  {area}
                </li>
              ))}
            </ul>
          </div>

          {/* Navegación */}
          <div>
            <FooterHeading>Navegación</FooterHeading>
            <ul className="mt-5 space-y-1">
              {footerLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="link-underline relative inline-flex min-h-9 items-center text-[15px] text-warm/70 transition-colors duration-300 hover:text-warm"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contacto: solo lo confirmado */}
          <div>
            <FooterHeading>Contacto</FooterHeading>
            <ul className="mt-5 space-y-5">
              <li>
                <p className="text-[11px] font-semibold tracking-[0.16em] text-warm/45 uppercase">
                  Instagram
                </p>
                <a
                  href={contact.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1.5 inline-flex min-h-9 items-center gap-2.5 text-[15px] text-warm/80 transition-colors duration-300 hover:text-champagne"
                >
                  <Icon name="instagram" className="h-4 w-4 text-gold-light" />
                  <span className="link-underline relative">{contact.instagramHandle}</span>
                </a>
              </li>
              <li>
                <p className="text-[11px] font-semibold tracking-[0.16em] text-warm/45 uppercase">
                  Modalidad
                </p>
                <p className="mt-1.5 flex items-center gap-2.5 text-[15px] text-warm/80">
                  <Icon name="screen" className="h-4 w-4 text-gold-light" strokeWidth={1.1} />
                  {contact.modality}
                </p>
              </li>
            </ul>

            <p className="mt-6 flex items-center gap-2 text-[12.5px] text-warm/45">
              <span className="h-1 w-1 shrink-0 rotate-45 bg-gold-light" aria-hidden="true" />
              Datos de atención por confirmar
            </p>
          </div>
        </div>

        {/* Nota legal */}
        <div id="aviso-legal" className="scroll-mt-28 border-t border-warm/10 py-9">
          <p className="max-w-[92ch] text-[13px] leading-relaxed text-warm/50">{legalNotice}</p>
          <p className="mt-4 text-[12.5px] text-warm/40">
            Los documentos legales y de tratamiento de datos se incorporarán en la versión
            definitiva.
          </p>
        </div>

        <div className="flex flex-col gap-5 border-t border-warm/10 py-8 md:flex-row md:items-center md:justify-between">
          {/* Los enlaces legales llevan a la nota legal de esta misma página
              mientras los documentos definitivos no existan. */}
          <ul className="flex flex-wrap items-center gap-x-7 gap-y-2">
            {legalLinks.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  className="link-underline relative inline-flex min-h-9 items-center text-[13px] text-warm/55 transition-colors duration-300 hover:text-warm/85"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <p className="text-[12.5px] text-warm/45">
            © {year} {brand.nameFull}. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  )
}
