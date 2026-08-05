/* ============================================================
   LOGOTIPO D’VILLEGAS CORPORATIVO LAW
   ------------------------------------------------------------
   Usa los archivos oficiales generados por  npm run logo
   (ver scripts/preparar-logo.py). Nunca se redibuja, se estira
   ni se recolorea el logo: solo se escala con object-contain y
   se conserva su proporción original.

   El logo oficial viene sobre fondo blanco. Sobre los fondos
   claros del sitio (blanco cálido y marfil) se aplica
   mix-blend-multiply, que hace desaparecer ese blanco sin
   alterar ni el azul del wordmark ni el degradado dorado.
   Sobre fondo azul oscuro NO se usa el lockup directamente:
   el pie de página lo coloca sobre una superficie marfil.

   RESPALDO: si los archivos oficiales no están en /public, se
   muestra una reconstrucción tipográfica para que el sitio
   nunca quede sin marca. Al ejecutar  npm run logo  el logo
   oficial aparece automáticamente.
   ============================================================ */

import { useState } from 'react'
import { brand } from '../../config/site'

/* ---------- Reconstrucción de respaldo (solo si falta el archivo) ---------- */

function MonogramaVectorial({ className = '', tone = 'dark' }) {
  const stroke = tone === 'light' ? '#D5A448' : 'url(#oro-monograma)'
  const letters = tone === 'light' ? '#FAF9F6' : '#111A2E'
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="oro-monograma" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#9C6A1C" />
          <stop offset="50%" stopColor="#D5A448" />
          <stop offset="100%" stopColor="#F0D181" />
        </linearGradient>
      </defs>
      <rect
        x="0.75"
        y="0.75"
        width="62.5"
        height="62.5"
        rx="4"
        fill="none"
        stroke={stroke}
        strokeWidth="1.5"
      />
      <text
        x="32"
        y="44"
        textAnchor="middle"
        fontFamily="'Cormorant Garamond', Georgia, serif"
        fontSize="32"
        fontWeight="500"
        letterSpacing="0.5"
        fill={letters}
      >
        D’V
      </text>
    </svg>
  )
}

function LockupVectorial({ variant, compact, className }) {
  const isLight = variant === 'light'
  const wordColor = isLight ? 'text-warm' : 'text-navy'
  const subColor = isLight ? 'text-champagne' : 'text-gold-deep'
  const ruleColor = isLight
    ? 'bg-linear-to-r from-gold-light/70 to-transparent'
    : 'bg-linear-to-r from-gold to-gold-light/20'

  return (
    <span
      className={`flex items-center gap-2.5 sm:gap-3 ${className}`}
      role="img"
      aria-label={brand.logoAlt}
    >
      <MonogramaVectorial
        tone={variant}
        className={compact ? 'h-9 w-9 shrink-0' : 'h-10 w-10 shrink-0 sm:h-12 sm:w-12'}
      />
      <span className="flex flex-col leading-none">
        <span
          className={`font-serif ${wordColor} ${
            compact ? 'text-[19px]' : 'text-[21px] sm:text-[26px]'
          } font-medium tracking-[0.11em]`}
        >
          D’VILLEGAS
        </span>
        {compact ? (
          <span
            className={`mt-1 font-sans text-[7.5px] font-medium uppercase tracking-[0.3em] ${subColor}`}
          >
            Corporativo Law
          </span>
        ) : (
          <>
            <span className={`mt-1.5 h-px w-full ${ruleColor}`} aria-hidden="true" />
            <span
              className={`mt-1.5 font-sans text-[8.5px] font-medium uppercase tracking-[0.34em] sm:text-[9.5px] ${subColor}`}
            >
              Corporativo Law
            </span>
          </>
        )}
      </span>
    </span>
  )
}

/* ---------- Componente público ---------- */

/**
 * @param {'dark'|'light'} variant  'dark' = sobre fondos claros (por defecto).
 *                                  'light' = solo para la reconstrucción de respaldo
 *                                  sobre fondo azul; el lockup oficial se coloca
 *                                  siempre sobre una superficie clara.
 * @param {boolean} compact         Muestra el monograma oficial D’V.
 * @param {boolean} withWordmark    En modo compacto, acompaña el monograma con
 *                                  el nombre «D’Villegas».
 * @param {string}  imgClassName    Clases de tamaño para la imagen (altura + w-auto).
 */
export default function Logo({
  variant = 'dark',
  compact = false,
  withWordmark = false,
  className = '',
  imgClassName,
  blend = true,
}) {
  const [falloOficial, setFalloOficial] = useState(false)

  if (falloOficial) {
    return <LockupVectorial variant={variant} compact={compact} className={className} />
  }

  const src = compact ? brand.monogramSrc : brand.logoSrc
  const srcWebp = compact ? brand.monogramSrcWebp : brand.logoSrcWebp
  const tamano = imgClassName ?? (compact ? 'h-10 w-auto' : 'h-14 w-auto')

  const imagen = (
    <picture>
      <source srcSet={srcWebp} type="image/webp" />
      <img
        src={src}
        alt={withWordmark || compact ? '' : brand.logoAlt}
        aria-hidden={withWordmark || compact ? 'true' : undefined}
        onError={() => setFalloOficial(true)}
        decoding="async"
        className={`${tamano} shrink-0 object-contain ${blend ? 'mix-blend-multiply' : ''}`}
      />
    </picture>
  )

  /* Monograma + nombre: se usa en el encabezado móvil. */
  if (compact && withWordmark) {
    return (
      <span className={`flex items-center gap-2.5 ${className}`} role="img" aria-label={brand.logoAlt}>
        {imagen}
        <span className="flex flex-col leading-none">
          <span className="font-serif text-[19px] font-medium tracking-[0.1em] text-navy">
            D’VILLEGAS
          </span>
          <span className="mt-1 font-sans text-[7.5px] font-medium tracking-[0.28em] text-gold-deep uppercase">
            Corporativo Law
          </span>
        </span>
      </span>
    )
  }

  if (compact) {
    return (
      <span className={`flex items-center ${className}`} role="img" aria-label={brand.logoAlt}>
        {imagen}
      </span>
    )
  }

  return <span className={`flex items-center ${className}`}>{imagen}</span>
}
