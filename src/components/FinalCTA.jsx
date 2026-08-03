import { finalCta } from '../config/content'
import { whatsappUrl, whatsappIsConfigured } from '../config/site'
import Button from './ui/Button'
import Icon from './ui/Icon'
import Reveal from './ui/Reveal'

export default function FinalCTA() {
  return (
    <section
      id="llamado"
      className="on-dark relative overflow-hidden bg-navy"
      aria-labelledby="llamado-titulo"
    >
      <div
        aria-hidden="true"
        className="monogram-texture pointer-events-none absolute inset-0 opacity-[0.045] [background-position:center]"
      />
      <span aria-hidden="true" className="gold-gradient absolute inset-x-0 top-0 h-px opacity-50" />

      <div className="container-page relative">
        <div className="mx-auto max-w-[820px] py-20 text-center md:py-26 lg:py-30">
          <Reveal>
            <span className="rule-gold mx-auto" aria-hidden="true" />
            <h2 id="llamado-titulo" className="mt-8 text-h2 text-warm">
              {finalCta.title}
            </h2>
            <p className="mx-auto mt-6 max-w-[54ch] text-lead text-warm/72">{finalCta.text}</p>
          </Reveal>

          <Reveal delay={120}>
            <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
              <Button
                href={whatsappUrl('general')}
                target={whatsappIsConfigured ? '_blank' : undefined}
                rel={whatsappIsConfigured ? 'noopener noreferrer' : undefined}
                variant="light"
                className="w-full sm:w-auto"
              >
                <Icon name="whatsapp" className="h-5 w-5" />
                {finalCta.primaryCta}
              </Button>
              <Button href="#contacto" variant="outlineLight" className="w-full sm:w-auto">
                {finalCta.secondaryCta}
                <Icon
                  name="arrowDown"
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5"
                />
              </Button>
            </div>
          </Reveal>

          <Reveal delay={200}>
            <p className="mx-auto mt-9 max-w-[50ch] text-[13px] leading-relaxed text-warm/55">
              {finalCta.note}
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
