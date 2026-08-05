import { hero } from '../config/content'
import { brand, whatsappUrl, whatsappIsConfigured } from '../config/site'
import Button from './ui/Button'
import Icon from './ui/Icon'
import Marker from './ui/Marker'
import Reveal from './ui/Reveal'

/* Tarjeta del espacio de fotografía.
   Va sobre el bloque azul oscuro: fondo marfil, marco dorado fino,
   sombra muy suave y la identidad de la abogada en la parte inferior. */
function PhotoCard() {
  return (
    <div className="relative overflow-hidden rounded-[4px] border border-gold/75 bg-ivory shadow-[0_18px_45px_rgba(9,15,31,0.14)]">
      <div className="relative flex aspect-4/5 w-full items-center justify-center">
        {/* Marca de agua del monograma: filigrana discreta */}
        <div className="monogram-watermark absolute inset-0 opacity-[0.12]" aria-hidden="true" />

        <div className="relative flex max-w-[80%] flex-col items-center gap-4 text-center">
          <span className="flex h-13 w-13 items-center justify-center rounded-full border border-gold/45 text-gold-deep">
            <Icon name="person" className="h-6.5 w-6.5" strokeWidth={1} />
          </span>
          <Marker plain>{hero.photoPlaceholder}</Marker>
          <p className="text-[13px] leading-relaxed text-muted">{hero.photoHint}</p>
        </div>
      </div>

      {/* Identidad al pie de la tarjeta */}
      <div className="relative border-t border-gold/35 bg-warm px-5 py-4">
        <p className="font-serif text-[21px] leading-none text-ink sm:text-[23px]">
          {brand.professional}
        </p>
        <p className="mt-2 font-sans text-[10px] font-semibold tracking-[0.24em] text-gold-deep uppercase">
          {brand.professionalRoleLong}
        </p>
      </div>
    </div>
  )
}

export default function Hero() {
  return (
    <section id="inicio" className="bg-warm pt-[74px] md:pt-[78px]">
      {/* ---------- Zona superior: fondo dividido claro / azul ---------- */}
      <div className="relative overflow-hidden">
        {/* Bloque azul del 36% derecho. Solo en escritorio: en celular
            la portada permanece clara. */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 hidden w-[36%] bg-navy lg:block"
        />
        {/* Filete dorado en el corte entre las dos zonas */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-[36%] hidden w-px bg-linear-to-b from-transparent via-gold/55 to-transparent lg:block"
        />

        {/* Tres líneas decorativas, siempre detrás de la tarjeta */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-20 right-[-6%] hidden h-[460px] w-[460px] rotate-12 rounded-[22px] border border-gold-light/30 lg:block"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-16 right-[2%] hidden h-[300px] w-[300px] rotate-12 rounded-[16px] border border-gold-light/25 lg:block"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-0 bottom-24 hidden h-px w-[30%] bg-linear-to-l from-gold-light/40 to-transparent lg:block"
        />

        <div className="container-page relative">
          <div className="grid items-center gap-12 py-14 md:py-16 lg:grid-cols-[64fr_36fr] lg:gap-14 lg:py-20">
            {/* Columna de texto */}
            <div className="max-w-[720px]">
              <Reveal>
                <p className="flex items-center gap-3.5 font-sans text-eyebrow font-semibold tracking-[0.2em] text-gold-deep uppercase sm:tracking-[0.28em]">
                  <span className="h-[1.5px] w-10 bg-gold" aria-hidden="true" />
                  {hero.eyebrow}
                </p>
              </Reveal>

              <Reveal delay={80}>
                {/* Saltos de línea controlados solo en escritorio (≥1280 px).
                    En pantallas menores el título se adapta de forma natural. */}
                <h1 className="mt-7 text-display text-ink">
                  {hero.titleLines.map((linea, i) => (
                    <span key={linea}>
                      {linea}
                      {i < hero.titleLines.length - 1 && (
                        <>
                          {' '}
                          <br className="hidden xl:inline" aria-hidden="true" />
                        </>
                      )}
                    </span>
                  ))}
                </h1>
              </Reveal>

              <Reveal delay={160}>
                <p className="mt-7 max-w-[56ch] text-lead text-muted">{hero.lead}</p>
              </Reveal>

              <Reveal delay={240}>
                <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
                  <Button
                    href={whatsappUrl('general')}
                    target={whatsappIsConfigured ? '_blank' : undefined}
                    rel={whatsappIsConfigured ? 'noopener noreferrer' : undefined}
                    className="w-full sm:w-auto"
                  >
                    <Icon name="whatsapp" className="h-5 w-5" />
                    {hero.primaryCta}
                  </Button>
                  <Button href="#servicios" variant="outline" className="w-full sm:w-auto">
                    {hero.secondaryCta}
                    <Icon
                      name="arrowRight"
                      className="h-4 w-4 transition-all duration-300 group-hover:translate-x-1 group-hover:text-gold-deep"
                    />
                  </Button>
                </div>
              </Reveal>

              <Reveal delay={320}>
                <p className="mt-6 text-[13.5px] text-muted/90">{hero.note}</p>
              </Reveal>
            </div>

            {/* Columna de fotografía: sobresale hacia la zona clara */}
            <Reveal
              delay={200}
              className="relative mx-auto w-full max-w-[380px] lg:mx-0 lg:-ml-10 lg:max-w-none"
            >
              {/* En celular, un rectángulo azul discreto detrás de la tarjeta
                  aporta contraste sin oscurecer la portada. */}
              <div
                aria-hidden="true"
                className="absolute -top-4 -right-4 h-[46%] w-[58%] rounded-[4px] bg-navy lg:hidden"
              />
              <div className="relative">
                <PhotoCard />
              </div>
            </Reveal>
          </div>
        </div>
      </div>

      {/* ---------- Franja oscura de áreas: cierre de la portada ---------- */}
      <div className="bg-navy">
        <div className="container-page">
          <Reveal className="flex flex-col items-center gap-3.5 py-5 md:py-6">
            <p className="font-sans text-[10.5px] font-semibold tracking-[0.26em] text-champagne uppercase">
              {hero.areasNote}
            </p>
            <ul className="grid w-full grid-cols-2 gap-x-6 gap-y-3.5 md:flex md:w-auto md:flex-wrap md:items-center md:justify-center md:gap-x-5">
              {hero.areas.map((area, i) => (
                <li key={area} className="flex items-center md:gap-5">
                  {/* Separador entre áreas (escritorio) */}
                  {i > 0 && (
                    <span
                      className="hidden h-1.5 w-1.5 shrink-0 rotate-45 bg-gold-light/75 md:block"
                      aria-hidden="true"
                    />
                  )}
                  {/* Viñeta en celular */}
                  <span
                    className="mr-2.5 h-1 w-1 shrink-0 rotate-45 bg-gold-light/75 md:hidden"
                    aria-hidden="true"
                  />
                  <span className="font-sans text-[12.5px] font-semibold tracking-[0.08em] text-warm uppercase sm:text-[13px] sm:tracking-[0.13em]">
                    {area}
                  </span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
