/* ============================================================
   LOGOTIPO — VERSIÓN PROVISIONAL DEL BOCETO
   ------------------------------------------------------------
   El archivo oficial del logotipo no está incorporado todavía.
   Esta reconstrucción respeta la estructura descrita de la marca
   (monograma D’V + wordmark D’VILLEGAS + bajada CORPORATIVO LAW)
   y usa la tipografía serif del sistema de diseño.

   PARA SUSTITUIRLO POR EL ARCHIVO OFICIAL:
   1. Copiar el archivo a  public/logo-dvillegas.svg  (y la versión
      en blanco a  public/logo-dvillegas-blanco.svg ).
   2. Reemplazar el contenido de este componente por:
        <img src={variant === 'light' ? '/logo-dvillegas-blanco.svg'
                                      : '/logo-dvillegas.svg'}
             alt="D’Villegas Corporativo Law" className="..." />
      manteniendo la proporción original (no deformar).
   ============================================================ */

import { brand } from '../../config/site'

function Monogram({ className = '', tone = 'dark' }) {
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
      <rect x="0.75" y="0.75" width="62.5" height="62.5" rx="4" fill="none" stroke={stroke} strokeWidth="1.5" />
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

export default function Logo({ variant = 'dark', compact = false, className = '' }) {
  const isLight = variant === 'light'
  const wordColor = isLight ? 'text-warm' : 'text-navy'
  const subColor = isLight ? 'text-champagne' : 'text-gold-deep'
  const ruleColor = isLight
    ? 'bg-linear-to-r from-gold-light/70 to-transparent'
    : 'bg-linear-to-r from-gold to-gold-light/20'

  return (
    <span
      className={`flex items-center gap-2.5 sm:gap-3 ${className}`}
      aria-label={`${brand.nameFull} — ${brand.professional}, ${brand.professionalRole}`}
      role="img"
    >
      <Monogram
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
        {!compact && (
          <>
            <span className={`mt-1.5 h-px w-full ${ruleColor}`} aria-hidden="true" />
            <span
              className={`mt-1.5 font-sans text-[8.5px] sm:text-[9.5px] font-medium uppercase tracking-[0.34em] ${subColor}`}
            >
              Corporativo Law
            </span>
          </>
        )}
        {compact && (
          <span
            className={`mt-1 font-sans text-[7.5px] font-medium uppercase tracking-[0.3em] ${subColor}`}
          >
            Corporativo Law
          </span>
        )}
      </span>
    </span>
  )
}
