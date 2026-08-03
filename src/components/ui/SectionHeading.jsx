import Reveal from './Reveal'

/* Encabezado de sección: etiqueta + línea dorada + título + entradilla. */

export default function SectionHeading({
  eyebrow,
  title,
  intro,
  titleId,
  tone = 'dark', // 'dark' = texto oscuro sobre fondo claro | 'light' = sobre fondo azul
  align = 'left',
  as: Tag = 'h2',
  maxWidth = 'max-w-[46ch]',
  className = '',
}) {
  const isLight = tone === 'light'
  const alignment = align === 'center' ? 'items-center text-center' : 'items-start text-left'

  return (
    <Reveal className={`flex flex-col ${alignment} ${className}`}>
      {eyebrow && (
        <p
          className={`font-sans text-eyebrow font-semibold uppercase tracking-[0.26em] ${
            isLight ? 'text-champagne' : 'text-gold-deep'
          }`}
        >
          {eyebrow}
        </p>
      )}
      <span
        className={`rule-gold ${eyebrow ? 'mt-4' : ''} ${align === 'center' ? 'mx-auto' : ''}`}
        aria-hidden="true"
      />
      <Tag
        id={titleId}
        className={`mt-6 text-h2 ${maxWidth} ${isLight ? 'text-warm' : 'text-ink'}`}
      >
        {title}
      </Tag>
      {intro && (
        <p
          className={`mt-5 max-w-[62ch] text-lead ${isLight ? 'text-warm/75' : 'text-muted'}`}
        >
          {intro}
        </p>
      )}
    </Reveal>
  )
}
