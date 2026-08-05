/* Marcador visible y elegante para información pendiente de confirmar.
   Uso: <Marker>Confirmar número de WhatsApp</Marker>  →  [Confirmar número de WhatsApp] */

/* plain = sin corchetes. Se usa para espacios de diseño previstos
   (p. ej. la fotografía profesional), que no son datos por confirmar. */
export default function Marker({
  children,
  tone = 'dark',
  plain = false,
  className = '',
  as: Tag = 'span',
}) {
  const styles =
    tone === 'light'
      ? 'border-champagne/45 bg-white/6 text-champagne'
      : 'border-gold/40 bg-gold/6 text-gold-deep'

  return (
    <Tag
      className={`inline-flex items-center gap-2 rounded-[4px] border border-dashed ${styles} px-2.5 py-1 font-sans text-[12.5px] leading-snug font-medium tracking-[0.02em] ${className}`}
    >
      <svg viewBox="0 0 8 8" className="h-1.5 w-1.5 shrink-0" aria-hidden="true">
        <circle cx="4" cy="4" r="4" fill="currentColor" />
      </svg>
      {plain ? (
        <span>{children}</span>
      ) : (
        <span>
          <span aria-hidden="true">[</span>
          <span className="sr-only">Información pendiente de confirmar: </span>
          {children}
          <span aria-hidden="true">]</span>
        </span>
      )}
    </Tag>
  )
}
