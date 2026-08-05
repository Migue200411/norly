import { hero } from '../config/content'
import { brand, whatsappUrl, whatsappIsConfigured } from '../config/site'
import Button from './ui/Button'
import Icon from './ui/Icon'
import Marker from './ui/Marker'
import Reveal from './ui/Reveal'

function PhotoPlaceholder() {
  return (
    <div className="relative">
      {/* Marco dorado incompleto */}
      <div
        aria-hidden="true"
        className="absolute -top-4 -right-4 h-[62%] w-[62%] border-t border-r border-gold/55 sm:-top-5 sm:-right-5"
      />
      <div
        aria-hidden="true"
        className="absolute -bottom-4 -left-4 h-[38%] w-[38%] border-b border-l border-gold/35 sm:-bottom-5 sm:-left-5"
      />

      <div className="monogram-texture relative flex aspect-4/5 w-full items-center justify-center overflow-hidden rounded-[6px] border border-line bg-ivory bg-[position:center] bg-[size:120%_auto] opacity-100">
        <div className="absolute inset-3 rounded-[4px] border border-dashed border-gold/30" aria-hidden="true" />
        <div className="relative flex max-w-[78%] flex-col items-center gap-4 text-center">
          <span className="flex h-14 w-14 items-center justify-center rounded-full border border-gold/40 text-gold-deep">
            <Icon name="person" className="h-7 w-7" strokeWidth={1} />
          </span>
          <Marker plain>{hero.photoPlaceholder}</Marker>
          <p className="text-[13px] leading-relaxed text-muted">{hero.photoHint}</p>
        </div>
      </div>

      {/* Placa de identidad */}
      <div className="absolute -bottom-6 left-4 rounded-[6px] border border-line bg-warm px-5 py-3.5 shadow-soft sm:left-6 sm:-bottom-7">
        <p className="font-serif text-[21px] leading-none text-ink sm:text-[23px]">
          {brand.professional}
        </p>
        <p className="mt-2 font-sans text-[10.5px] font-semibold uppercase tracking-[0.24em] text-gold-deep">
          {brand.professionalRoleLong}
        </p>
      </div>
    </div>
  )
}

export default function Hero() {
  return (
    <section id="inicio" className="relative overflow-hidden bg-warm pt-[74px] md:pt-[82px]">
      {/* Trama geométrica muy tenue inspirada en el monograma */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-40 hidden h-[560px] w-[560px] rotate-12 rounded-[24px] border border-gold/8 lg:block"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-10 -right-24 hidden h-[420px] w-[420px] rotate-12 rounded-[18px] border border-gold/10 lg:block"
      />

      <div className="container-page">
        <div className="grid items-center gap-14 py-14 md:py-20 lg:grid-cols-[55fr_45fr] lg:gap-16 lg:py-24 xl:gap-20">
          {/* Columna de texto */}
          <div className="max-w-[640px]">
            <Reveal>
              <p className="flex items-center gap-3 font-sans text-eyebrow font-semibold uppercase tracking-[0.28em] text-gold-deep">
                <span className="h-px w-8 bg-gold" aria-hidden="true" />
                {hero.eyebrow}
              </p>
            </Reveal>

            <Reveal delay={80}>
              <h1 className="mt-7 text-display text-ink">{hero.title}</h1>
            </Reveal>

            <Reveal delay={160}>
              <p className="mt-7 max-w-[54ch] text-lead text-muted">{hero.lead}</p>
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
                    className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                  />
                </Button>
              </div>
            </Reveal>

            <Reveal delay={320}>
              <p className="mt-6 text-[13.5px] text-muted/90">{hero.note}</p>
            </Reveal>
          </div>

          {/* Columna de fotografía */}
          <Reveal delay={200} className="mx-auto w-full max-w-[420px] lg:max-w-none">
            <PhotoPlaceholder />
          </Reveal>
        </div>
      </div>

      {/* Franja de áreas */}
      <div className="mt-8 border-y border-line bg-ivory/70 lg:mt-4">
        <div className="container-page">
          <Reveal className="flex flex-col gap-4 py-6 lg:flex-row lg:items-center lg:justify-between lg:gap-8 lg:py-5">
            <ul className="flex flex-wrap items-center gap-x-7 gap-y-3 sm:gap-x-10">
              {hero.areas.map((area) => (
                <li
                  key={area}
                  className="flex items-center gap-2.5 font-sans text-[13px] font-semibold uppercase tracking-[0.14em] text-navy"
                >
                  <span
                    className="h-1.5 w-1.5 rotate-45 border border-gold bg-transparent"
                    aria-hidden="true"
                  />
                  {area}
                </li>
              ))}
            </ul>
            <p className="text-[12.5px] text-muted">{hero.areasNote}</p>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
