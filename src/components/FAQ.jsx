import { useState } from 'react'
import { faq } from '../config/content'
import Icon from './ui/Icon'
import Reveal from './ui/Reveal'

function AccordionItem({ item, index, isOpen, onToggle }) {
  const buttonId = `faq-boton-${index}`
  const panelId = `faq-panel-${index}`

  return (
    <div className="border-b border-line">
      <h3>
        <button
          type="button"
          id={buttonId}
          aria-expanded={isOpen}
          aria-controls={panelId}
          onClick={onToggle}
          className="group flex w-full min-h-16 items-center justify-between gap-6 py-5 text-left transition-colors duration-300 hover:text-gold-deep"
        >
          <span className="font-serif text-[21px] leading-snug text-ink transition-colors duration-300 group-hover:text-gold-deep sm:text-[24px]">
            {item.q}
          </span>
          <span
            className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
              isOpen
                ? 'border-gold bg-gold/8 text-gold-deep'
                : 'border-line text-navy group-hover:border-gold/50'
            }`}
            aria-hidden="true"
          >
            <Icon name={isOpen ? 'minus' : 'plus'} className="h-4 w-4" strokeWidth={1.4} />
          </span>
        </button>
      </h3>

      {/* Animación por grid-template-rows: transición suave sin saltos de altura.
          'invisible' saca el panel cerrado del árbol de accesibilidad. */}
      <div
        id={panelId}
        role="region"
        aria-labelledby={buttonId}
        className={`grid transition-[grid-template-rows,opacity,visibility] duration-400 ease-out ${
          isOpen ? 'visible grid-rows-[1fr] opacity-100' : 'invisible grid-rows-[0fr] opacity-0'
        }`}
      >
        <div className="overflow-hidden">
          <p className="max-w-[68ch] pb-7 text-[16.5px] leading-relaxed text-muted">{item.a}</p>
        </div>
      </div>
    </div>
  )
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0)

  return (
    <section
      id="preguntas-frecuentes"
      className="section-y bg-warm"
      aria-labelledby="faq-titulo"
    >
      <div className="container-page">
        <div className="mx-auto max-w-[850px]">
          <Reveal className="text-center">
            <p className="font-sans text-eyebrow font-semibold uppercase tracking-[0.26em] text-gold-deep">
              {faq.eyebrow}
            </p>
            <span className="rule-gold mx-auto mt-4" aria-hidden="true" />
            <h2 id="faq-titulo" className="mt-6 text-h2 text-ink">
              {faq.title}
            </h2>
            <p className="mx-auto mt-5 max-w-[58ch] text-lead text-muted">{faq.intro}</p>
          </Reveal>

          <Reveal delay={100} className="mt-12 border-t border-line">
            {faq.items.map((item, index) => (
              <AccordionItem
                key={item.q}
                item={item}
                index={index}
                isOpen={openIndex === index}
                onToggle={() => setOpenIndex(openIndex === index ? -1 : index)}
              />
            ))}
          </Reveal>

          <Reveal className="mt-8 flex items-start gap-3 text-[13.5px] leading-relaxed text-muted">
            <Icon name="document" className="mt-0.5 h-4 w-4 shrink-0 text-gold" strokeWidth={1.1} />
            <p>{faq.note}</p>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
