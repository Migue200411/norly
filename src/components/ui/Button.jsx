/* Botón / enlace con las variantes de la marca.
   Radio 6 px, altura mínima 48 px (accesible en táctil). */

const base =
  'group inline-flex min-h-12 items-center justify-center gap-2.5 rounded-[6px] border px-6 text-[15px] font-semibold leading-tight tracking-[0.01em] transition-all duration-300 ease-out sm:text-base'

const variants = {
  /* Fondo azul oscuro sobre fondos claros */
  primary:
    'border-navy bg-navy text-warm hover:-translate-y-0.5 hover:border-gold hover:bg-ink hover:shadow-[0_6px_18px_-8px_rgba(9,15,31,0.45)]',
  /* Contorno sobre fondos claros */
  outline:
    'border-navy/30 bg-transparent text-navy hover:-translate-y-0.5 hover:border-gold hover:bg-white/70 hover:text-navy',
  /* Botón claro para secciones azul oscuro */
  light:
    'border-warm bg-warm text-navy hover:border-champagne hover:bg-ivory hover:shadow-[0_0_0_1px_rgba(234,201,120,0.6)]',
  /* Contorno sobre fondos azul oscuro */
  outlineLight:
    'border-warm/30 bg-transparent text-warm hover:border-champagne hover:bg-white/6 hover:text-champagne',
}

export default function Button({
  as: Tag = 'a',
  variant = 'primary',
  className = '',
  fullWidth = false,
  children,
  ...rest
}) {
  return (
    <Tag
      className={`${base} ${variants[variant]} ${fullWidth ? 'w-full' : ''} ${className}`}
      {...rest}
    >
      {children}
    </Tag>
  )
}
