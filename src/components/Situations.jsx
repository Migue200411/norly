import { situations } from '../config/content'
import { whatsappUrl, whatsappIsConfigured } from '../config/site'
import Button from './ui/Button'
import Icon from './ui/Icon'
import Reveal from './ui/Reveal'
import SectionHeading from './ui/SectionHeading'

export default function Situations() {
  return (
    <section id="situaciones" className="section-y bg-warm" aria-labelledby="situaciones-titulo">
      <div className="container-page">
        <SectionHeading
          eyebrow="Punto de partida"
          title={situations.title}
          intro={situations.intro}
          titleId="situaciones-titulo"
          maxWidth="max-w-[20ch]"
        />

        <div className="mt-14 grid gap-px overflow-hidden rounded-[6px] border border-line bg-line md:mt-16 lg:grid-cols-2">
          {situations.blocks.map((block, index) => (
            <Reveal
              key={block.id}
              delay={index * 120}
              className={`flex flex-col bg-white p-7 sm:p-10 lg:p-12 ${
                index === 0 ? '' : 'bg-ivory/45'
              }`}
            >
              <div className="flex items-baseline gap-4">
                <span className="font-serif text-[15px] leading-none text-gold-deep">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <h3 className="font-sans text-[12px] font-bold uppercase tracking-[0.24em] text-navy">
                  {block.eyebrow}
                </h3>
              </div>
              <span className="rule-gold mt-5" aria-hidden="true" />

              <ul className="mt-8 flex-1 space-y-5">
                {block.items.map((item) => (
                  <li key={item} className="flex gap-4">
                    <span
                      className="mt-2.5 h-1.5 w-1.5 shrink-0 rotate-45 border border-gold"
                      aria-hidden="true"
                    />
                    <span className="text-[16.5px] leading-relaxed text-text/90">{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-10">
                <Button
                  href={whatsappUrl(block.message)}
                  target={whatsappIsConfigured ? '_blank' : undefined}
                  rel={whatsappIsConfigured ? 'noopener noreferrer' : undefined}
                  variant={index === 0 ? 'primary' : 'outline'}
                  className="w-full sm:w-auto"
                >
                  <Icon name="whatsapp" className="h-4.5 w-4.5" />
                  {block.cta}
                </Button>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-8 flex items-start gap-3 text-[13.5px] leading-relaxed text-muted">
          <Icon name="compass" className="mt-0.5 h-4 w-4 shrink-0 text-gold" strokeWidth={1.1} />
          <p>{situations.note}</p>
        </Reveal>
      </div>
    </section>
  )
}
