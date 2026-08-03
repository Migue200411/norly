import { insolvency } from '../config/content'
import { whatsappUrl, whatsappIsConfigured } from '../config/site'
import Button from './ui/Button'
import Icon from './ui/Icon'
import Reveal from './ui/Reveal'

/* Ilustración abstracta: organización, documentos y rutas.
   Solo líneas finas — sin metáforas jurídicas literales. */
function AbstractDiagram() {
  return (
    <svg
      viewBox="0 0 420 380"
      className="h-auto w-full"
      role="img"
      aria-label="Ilustración abstracta de organización de información y rutas de decisión"
    >
      <defs>
        <linearGradient id="oro-diagrama" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#9C6A1C" />
          <stop offset="50%" stopColor="#D5A448" />
          <stop offset="100%" stopColor="#F0D181" />
        </linearGradient>
      </defs>

      {/* Documentos apilados */}
      <g stroke="#FAF9F6" strokeOpacity="0.22" fill="none" strokeWidth="1">
        <rect x="34" y="70" width="150" height="196" rx="4" />
        <rect x="46" y="58" width="150" height="196" rx="4" strokeOpacity="0.35" />
      </g>
      <rect
        x="58"
        y="46"
        width="150"
        height="196"
        rx="4"
        fill="#0B1223"
        stroke="url(#oro-diagrama)"
        strokeWidth="1"
      />
      <g stroke="#FAF9F6" strokeOpacity="0.4" strokeWidth="1" strokeLinecap="round">
        <path d="M80 84h80M80 104h106M80 124h64M80 144h96M80 164h50" />
      </g>
      <path d="M80 196h50" stroke="url(#oro-diagrama)" strokeWidth="1.4" strokeLinecap="round" />

      {/* Ruta de decisión */}
      <g fill="none" stroke="#FAF9F6" strokeOpacity="0.3" strokeWidth="1">
        <path d="M244 96h84a18 18 0 0 1 18 18v34a18 18 0 0 0 18 18h22" />
        <path d="M244 176h60a18 18 0 0 1 18 18v46a18 18 0 0 0 18 18h46" />
        <path d="M244 256h108a18 18 0 0 1 18 18v22" />
      </g>

      <g>
        {[
          [244, 96],
          [244, 176],
          [244, 256],
        ].map(([cx, cy]) => (
          <circle key={cy} cx={cx} cy={cy} r="4" fill="#0B1223" stroke="url(#oro-diagrama)" strokeWidth="1.2" />
        ))}
        <circle cx="386" cy="166" r="6" fill="none" stroke="url(#oro-diagrama)" strokeWidth="1.2" />
        <circle cx="386" cy="258" r="6" fill="none" stroke="#FAF9F6" strokeOpacity="0.35" strokeWidth="1" />
        <circle cx="370" cy="296" r="6" fill="none" stroke="#FAF9F6" strokeOpacity="0.35" strokeWidth="1" />
      </g>

      {/* Marco geométrico del monograma */}
      <rect
        x="248"
        y="36"
        width="140"
        height="140"
        rx="6"
        fill="none"
        stroke="#D5A448"
        strokeOpacity="0.14"
      />
    </svg>
  )
}

export default function InsolvencyFeature() {
  return (
    <section
      id="insolvencia"
      className="on-dark relative overflow-hidden bg-ink"
      aria-labelledby="insolvencia-titulo"
    >
      {/* Textura del monograma, muy baja opacidad */}
      <div
        aria-hidden="true"
        className="monogram-texture pointer-events-none absolute inset-0 opacity-[0.05]"
      />
      <span
        aria-hidden="true"
        className="gold-gradient absolute inset-x-0 top-0 h-px opacity-60"
      />

      <div className="container-page relative">
        <div className="grid items-center gap-14 py-20 md:py-26 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20 lg:py-32">
          <div>
            <Reveal>
              <p className="flex items-center gap-3 font-sans text-eyebrow font-semibold uppercase tracking-[0.28em] text-champagne">
                <span className="h-px w-8 bg-gold-light" aria-hidden="true" />
                {insolvency.eyebrow}
              </p>
            </Reveal>

            <Reveal delay={80}>
              <h2 id="insolvencia-titulo" className="mt-7 max-w-[19ch] text-h2 text-warm">
                {insolvency.title}
              </h2>
            </Reveal>

            <div className="mt-8 space-y-6">
              {insolvency.paragraphs.map((paragraph, index) => (
                <Reveal key={index} delay={140 + index * 80}>
                  <p className="max-w-[58ch] text-lead text-warm/72">{paragraph}</p>
                </Reveal>
              ))}
            </div>

            <Reveal delay={320}>
              <div className="mt-10">
                <Button
                  href={whatsappUrl('insolvencia')}
                  target={whatsappIsConfigured ? '_blank' : undefined}
                  rel={whatsappIsConfigured ? 'noopener noreferrer' : undefined}
                  variant="light"
                  className="w-full sm:w-auto"
                >
                  <Icon name="whatsapp" className="h-5 w-5" />
                  {insolvency.cta}
                </Button>
              </div>
            </Reveal>

            <Reveal delay={380}>
              <p className="mt-8 max-w-[52ch] border-l border-gold-light/40 pl-4 text-[13px] leading-relaxed text-warm/55">
                {insolvency.note}
              </p>
            </Reveal>
          </div>

          <Reveal delay={220} className="mx-auto w-full max-w-[440px] lg:max-w-none">
            <AbstractDiagram />
          </Reveal>
        </div>
      </div>
    </section>
  )
}
