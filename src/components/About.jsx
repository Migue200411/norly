import { about } from '../config/content'
import { brand } from '../config/site'
import Icon from './ui/Icon'
import Marker from './ui/Marker'
import Reveal from './ui/Reveal'

function AboutPhoto() {
  return (
    <div className="relative">
      <div
        aria-hidden="true"
        className="absolute -top-5 -left-5 h-32 w-32 border-t border-l border-gold/50"
      />
      <div className="relative flex aspect-3/4 w-full items-center justify-center overflow-hidden rounded-[6px] border border-line bg-ivory">
        <div
          className="absolute inset-3 rounded-[4px] border border-dashed border-gold/25"
          aria-hidden="true"
        />
        <div className="relative flex max-w-[76%] flex-col items-center gap-4 text-center">
          <span className="flex h-14 w-14 items-center justify-center rounded-full border border-gold/40 text-gold-deep">
            <Icon name="person" className="h-7 w-7" strokeWidth={1} />
          </span>
          <Marker plain>{about.photoPlaceholder}</Marker>
          <p className="text-[13px] leading-relaxed text-muted">
            Retrato vertical, fondo sobrio, iluminación natural.
          </p>
        </div>
      </div>
      <div
        aria-hidden="true"
        className="absolute -right-5 -bottom-5 h-32 w-32 border-r border-b border-gold/30"
      />
    </div>
  )
}

export default function About() {
  return (
    <section id="sobre-mi" className="section-y bg-warm" aria-labelledby="sobre-mi-titulo">
      <div className="container-page">
        <div className="grid gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          <Reveal className="mx-auto w-full max-w-[380px] lg:sticky lg:top-28 lg:max-w-none lg:self-start">
            <AboutPhoto />
          </Reveal>

          <div className="lg:border-l lg:border-line lg:pl-14 xl:pl-18">
            <Reveal>
              <p className="font-sans text-eyebrow font-semibold uppercase tracking-[0.26em] text-gold-deep">
                {about.eyebrow}
              </p>
              <span className="rule-gold mt-4" aria-hidden="true" />
              <h2 id="sobre-mi-titulo" className="mt-6 max-w-[20ch] text-h2 text-ink">
                {about.title}
              </h2>
            </Reveal>

            <div className="mt-8 space-y-5">
              {about.paragraphs.map((paragraph, index) => (
                <Reveal key={index} delay={index * 70}>
                  <p className="max-w-[62ch] text-lead text-muted">{paragraph}</p>
                </Reveal>
              ))}
            </div>

            {/* Cuadrícula de datos */}
            <Reveal delay={120}>
              <dl className="mt-12 grid gap-px overflow-hidden rounded-[6px] border border-line bg-line sm:grid-cols-2">
                {about.facts.map((fact) => (
                  <div key={fact.label} className="bg-white px-6 py-5">
                    <dt className="font-sans text-[10.5px] font-bold uppercase tracking-[0.2em] text-gray-mid">
                      {fact.label}
                    </dt>
                    <dd className="mt-2.5">
                      {fact.pending ? (
                        <span className="flex items-center gap-2 text-[15px] leading-snug text-muted italic">
                          <span
                            className="h-1 w-1 shrink-0 rotate-45 bg-gold"
                            aria-hidden="true"
                          />
                          {fact.value}
                        </span>
                      ) : (
                        <span className="text-[15.5px] leading-snug text-text">{fact.value}</span>
                      )}
                    </dd>
                  </div>
                ))}
              </dl>
            </Reveal>

            {/* Firma */}
            <Reveal delay={180}>
              <div className="mt-10 flex items-center gap-5">
                <span className="h-px w-12 bg-gold" aria-hidden="true" />
                <p className="font-serif text-[30px] leading-none text-ink italic sm:text-[34px]">
                  {brand.professional}
                </p>
              </div>
              <p className="mt-3 pl-17 font-sans text-[11px] font-semibold uppercase tracking-[0.24em] text-gold-deep">
                {brand.professionalRole} · {brand.nameFull}
              </p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
