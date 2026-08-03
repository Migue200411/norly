import { testimonials } from '../config/content'
import Marker from './ui/Marker'
import Reveal from './ui/Reveal'
import SectionHeading from './ui/SectionHeading'

function QuoteMark() {
  return (
    <svg viewBox="0 0 40 28" className="h-6 w-8 text-gold" aria-hidden="true">
      <text
        x="0"
        y="26"
        fontFamily="'Cormorant Garamond', Georgia, serif"
        fontSize="52"
        fill="currentColor"
      >
        “
      </text>
    </svg>
  )
}

export default function Testimonials() {
  return (
    <section id="testimonios" className="section-y bg-warm" aria-labelledby="testimonios-titulo">
      <div className="container-page">
        <SectionHeading
          eyebrow={testimonials.eyebrow}
          title={testimonials.title}
          titleId="testimonios-titulo"
          maxWidth="max-w-[22ch]"
        />

        <ul className="mt-14 grid gap-5 md:grid-cols-3 md:gap-6">
          {testimonials.placeholders.map((placeholder, index) => (
            <Reveal
              as="li"
              key={placeholder}
              delay={index * 100}
              className="flex flex-col rounded-[6px] border border-line bg-white p-7 sm:p-8"
            >
              <QuoteMark />
              <div className="mt-5 flex-1">
                <div className="space-y-2.5" aria-hidden="true">
                  <span className="block h-2 w-full rounded-full bg-line" />
                  <span className="block h-2 w-[92%] rounded-full bg-line" />
                  <span className="block h-2 w-[78%] rounded-full bg-line" />
                  <span className="block h-2 w-[60%] rounded-full bg-line/70" />
                </div>
                <div className="mt-7">
                  <Marker>{placeholder}</Marker>
                </div>
              </div>
              <div className="mt-8 flex items-center gap-3 border-t border-line pt-5">
                <span
                  className="h-8 w-8 shrink-0 rounded-full border border-dashed border-gold/40"
                  aria-hidden="true"
                />
                <span className="font-sans text-[12.5px] text-muted">
                  Identificación de la persona, según su autorización
                </span>
              </div>
            </Reveal>
          ))}
        </ul>

        <Reveal className="mt-10 max-w-[70ch] border-l border-gold/40 pl-4 text-[13.5px] leading-relaxed text-muted">
          <p>{testimonials.note}</p>
        </Reveal>
      </div>
    </section>
  )
}
