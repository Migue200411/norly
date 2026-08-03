import { brand, contact, footerLinks, legalLinks, legalNotice } from '../config/site'
import Icon from './ui/Icon'
import Logo from './ui/Logo'
import Marker from './ui/Marker'

const areas = ['Insolvencia', 'Derecho comercial', 'Sociedades', 'Conciliación extrajudicial']

function FooterHeading({ children }) {
  return (
    <h3 className="font-sans text-[10.5px] font-bold uppercase tracking-[0.22em] text-champagne">
      {children}
    </h3>
  )
}

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="on-dark relative bg-ink pb-24 md:pb-0" aria-labelledby="pie-titulo">
      <h2 id="pie-titulo" className="sr-only">
        Información de la firma
      </h2>
      <span aria-hidden="true" className="gold-gradient block h-px opacity-40" />

      <div className="container-page">
        <div className="grid gap-12 py-16 md:grid-cols-2 md:py-20 lg:grid-cols-[1.4fr_0.8fr_0.8fr_1.1fr] lg:gap-10">
          {/* Marca */}
          <div>
            <Logo variant="light" />
            <p className="mt-7 font-serif text-[26px] leading-none text-warm">
              {brand.professional}
            </p>
            <p className="mt-2.5 font-sans text-[10.5px] font-semibold uppercase tracking-[0.24em] text-champagne">
              {brand.professionalRole}
            </p>
            <a
              href={contact.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-7 inline-flex min-h-11 items-center gap-2.5 text-[14.5px] text-warm/75 transition-colors duration-300 hover:text-champagne"
            >
              <Icon name="instagram" className="h-4.5 w-4.5" />
              <span className="link-underline relative">{contact.instagramHandle}</span>
            </a>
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

          {/* Datos */}
          <div>
            <FooterHeading>Contacto</FooterHeading>
            <ul className="mt-5 space-y-4">
              <li>
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-warm/45">
                  WhatsApp
                </p>
                <div className="mt-1.5">
                  <Marker tone="light">
                    {contact.whatsappLabel.replace(/^\[|\]$/g, '')}
                  </Marker>
                </div>
              </li>
              <li>
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-warm/45">
                  Correo
                </p>
                <div className="mt-1.5">
                  <Marker tone="light">{contact.email.replace(/^\[|\]$/g, '')}</Marker>
                </div>
              </li>
              <li>
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-warm/45">
                  Ciudad
                </p>
                <div className="mt-1.5">
                  <Marker tone="light">{contact.city.replace(/^\[|\]$/g, '')}</Marker>
                </div>
              </li>
              <li>
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-warm/45">
                  Horarios
                </p>
                <div className="mt-1.5">
                  <Marker tone="light">{contact.hours.replace(/^\[|\]$/g, '')}</Marker>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Nota legal */}
        <div id="aviso-legal" className="border-t border-warm/10 py-9 scroll-mt-28">
          <p className="max-w-[92ch] text-[13px] leading-relaxed text-warm/50">{legalNotice}</p>
          <div className="mt-5">
            <Marker tone="light">
              Los documentos legales del sitio están pendientes de elaboración y aprobación
            </Marker>
          </div>
        </div>

        <div className="flex flex-col gap-5 border-t border-warm/10 py-8 md:flex-row md:items-center md:justify-between">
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
