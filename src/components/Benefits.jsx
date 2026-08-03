import { benefits } from '../config/content'
import Icon from './ui/Icon'
import Marker from './ui/Marker'
import Reveal from './ui/Reveal'

export default function Benefits() {
  return (
    <section id="razones" className="section-y bg-ivory" aria-labelledby="razones-titulo">
      <div className="container-page">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <Reveal className="lg:sticky lg:top-28 lg:self-start">
            <p className="font-sans text-eyebrow font-semibold uppercase tracking-[0.26em] text-gold-deep">
              {benefits.eyebrow}
            </p>
            <span className="rule-gold mt-4" aria-hidden="true" />
            <h2 id="razones-titulo" className="mt-6 max-w-[17ch] text-h2 text-ink">
              {benefits.title}
            </h2>
            <p className="mt-6 max-w-[46ch] text-lead text-muted">{benefits.lead}</p>

            <div className="mt-9 rounded-[6px] border border-line bg-white px-6 py-5">
              <p className="font-sans text-[10.5px] font-bold uppercase tracking-[0.2em] text-gray-mid">
                {benefits.coverageLabel}
              </p>
              <div className="mt-3">
                <Marker>{benefits.coverageValue.replace(/^\[|\]$/g, '')}</Marker>
              </div>
            </div>
          </Reveal>

          <ul className="grid gap-x-10 gap-y-0 sm:grid-cols-2">
            {benefits.items.map((item, index) => (
              <Reveal
                as="li"
                key={item.title}
                delay={(index % 2) * 90}
                className="border-b border-line/90 py-7 last:border-b-0 sm:[&:nth-last-child(-n+2)]:border-b-0"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-[4px] border border-gold/30 text-gold-deep">
                  <Icon name={item.icon} className="h-5 w-5" strokeWidth={1.1} />
                </span>
                <h3 className="mt-5 font-serif text-[23px] leading-snug text-navy">{item.title}</h3>
                <p className="mt-2.5 max-w-[40ch] text-[15.5px] leading-relaxed text-muted">
                  {item.text}
                </p>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
