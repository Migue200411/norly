import { services } from '../config/content'
import { whatsappUrl, whatsappIsConfigured } from '../config/site'
import Icon from './ui/Icon'
import Marker from './ui/Marker'
import Reveal from './ui/Reveal'
import SectionHeading from './ui/SectionHeading'

function ServiceCard({ item, index }) {
  return (
    <Reveal
      delay={(index % 3) * 90}
      as="article"
      className={`group relative flex h-full flex-col rounded-[6px] border bg-white p-7 transition-all duration-300 ease-out hover:-translate-y-1 hover:border-gold/45 hover:shadow-lift sm:p-8 ${
        item.featured ? 'border-gold/35 shadow-soft' : 'border-line shadow-none'
      }`}
    >
      {item.featured && (
        <span
          aria-hidden="true"
          className="gold-gradient absolute inset-x-0 top-0 h-px rounded-t-[6px]"
        />
      )}

      <div className="flex items-start justify-between gap-4">
        <span className="flex h-11 w-11 items-center justify-center rounded-[4px] border border-line text-gold-deep transition-colors duration-300 group-hover:border-gold/40">
          <Icon name={item.icon} className="h-5.5 w-5.5" strokeWidth={1.1} />
        </span>
        <span className="font-serif text-[19px] leading-none text-gold-deep/85">{item.number}</span>
      </div>

      <h3 className="mt-7 text-h3 text-ink">{item.title}</h3>
      <p className="mt-4 flex-1 text-[16px] leading-relaxed text-muted">{item.text}</p>

      <a
        href={whatsappUrl(item.message)}
        target={whatsappIsConfigured ? '_blank' : undefined}
        rel={whatsappIsConfigured ? 'noopener noreferrer' : undefined}
        className="mt-7 inline-flex min-h-11 items-center gap-2.5 self-start border-t border-line pt-5 text-[14.5px] font-semibold text-navy transition-colors duration-300 group-hover:text-gold-deep"
      >
        <span className="link-underline">{item.cta}</span>
        <Icon
          name="arrowRight"
          className="h-4 w-4 text-gold transition-transform duration-300 group-hover:translate-x-1"
        />
      </a>
    </Reveal>
  )
}

export default function Services() {
  return (
    <section id="servicios" className="section-y bg-ivory" aria-labelledby="servicios-titulo">
      <div className="container-page">
        <SectionHeading
          eyebrow={services.eyebrow}
          title={services.title}
          intro={services.intro}
          titleId="servicios-titulo"
          maxWidth="max-w-[22ch]"
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 md:gap-6 lg:grid-cols-3">
          {services.items.map((item, index) => (
            <ServiceCard key={item.number} item={item} index={index} />
          ))}
        </div>

        <Reveal className="mt-10">
          <Marker>{services.note}</Marker>
        </Reveal>
      </div>
    </section>
  )
}
