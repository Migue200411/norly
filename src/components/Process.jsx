import { process } from '../config/content'
import Icon from './ui/Icon'
import Reveal from './ui/Reveal'
import SectionHeading from './ui/SectionHeading'

export default function Process() {
  return (
    <section id="proceso" className="section-y bg-warm" aria-labelledby="proceso-titulo">
      <div className="container-page">
        <SectionHeading
          eyebrow={process.eyebrow}
          title={process.title}
          intro={process.intro}
          titleId="proceso-titulo"
          maxWidth="max-w-[18ch]"
        />

        <ol className="mt-14 grid gap-0 sm:grid-cols-2 sm:gap-x-10 lg:mt-18 lg:grid-cols-3 lg:gap-x-12">
          {process.steps.map((step, index) => (
            <Reveal
              as="li"
              key={step.number}
              delay={(index % 3) * 90}
              className="relative border-l border-line pt-0 pb-9 pl-7 last:pb-0 sm:pb-11 lg:border-l-0 lg:border-t lg:pt-8 lg:pb-0 lg:pl-0 lg:[&:nth-child(n+4)]:mt-14"
            >
              {/* Punto de la línea */}
              <span
                aria-hidden="true"
                className="absolute top-1.5 -left-[3.5px] h-1.5 w-1.5 rotate-45 bg-gold lg:top-[-3.5px] lg:left-0"
              />

              <span className="block font-serif text-[42px] leading-none text-gold-deep/80 sm:text-[46px]">
                {step.number}
              </span>
              <h3 className="mt-4 font-serif text-[23px] leading-snug text-navy sm:text-[25px]">
                {step.title}
              </h3>
              <p className="mt-3 max-w-[38ch] text-[16px] leading-relaxed text-muted lg:pr-6">
                {step.text}
              </p>
            </Reveal>
          ))}
        </ol>

        <Reveal className="mt-14 flex items-start gap-3 border-t border-line pt-6 text-[13.5px] leading-relaxed text-muted">
          <Icon name="shield" className="mt-0.5 h-4 w-4 shrink-0 text-gold" strokeWidth={1.1} />
          <p className="max-w-[76ch]">{process.note}</p>
        </Reveal>
      </div>
    </section>
  )
}
