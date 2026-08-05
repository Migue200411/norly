/* ============================================================
   CONFIGURACIÓN GENERAL DEL SITIO
   ------------------------------------------------------------
   Este es el único archivo que hay que tocar para actualizar
   marca, datos de contacto, número de WhatsApp y menú.
   ============================================================ */

export const brand = {
  name: 'D’Villegas',
  nameFull: 'D’Villegas Corporativo Law',
  tagline: 'Corporativo Law',
  professional: 'Norly Villegas',
  professionalRole: 'Abogada',
  professionalRoleLong: 'Abogada especialista',

  /* Texto alternativo único del logotipo. */
  logoAlt: 'D’Villegas Corporativo Law — Norly Villegas, abogada',

  /* Recursos generados por  npm run logo  a partir del archivo oficial
     guardado en  public/logo-fuente.png  (ver scripts/preparar-logo.py).
     Mientras no existan, el componente Logo muestra la reconstrucción
     tipográfica de respaldo. */
  logoSrc: '/logo-dvillegas-oficial.png',
  logoSrcWebp: '/logo-dvillegas-oficial.webp',
  monogramSrc: '/monograma-dvillegas-oficial.png',
  monogramSrcWebp: '/monograma-dvillegas-oficial.webp',
}

/* Texto único para los datos que aún no están confirmados.
   Se muestra en lugar de marcadores largos entre corchetes. */
export const PENDIENTE = 'Por confirmar'

export const contact = {
  /* ==========================================================
     NÚMERO DE WHATSAPP
     ----------------------------------------------------------
     Este es el ÚNICO lugar donde se configura. Formato
     internacional, solo dígitos, sin +, espacios ni guiones:

        whatsappNumber: '573001234567',

     Mientras esté vacío:
       - Todos los botones de WhatsApp llevan a #contacto.
       - El formulario no simula un envío.
     ========================================================== */
  whatsappNumber: '573206054763',

  instagramHandle: '@NorlyVillegas',
  instagramUrl: 'https://www.instagram.com/NorlyVillegas',

  /* Datos pendientes de confirmar con la abogada. */
  whatsappLabel: '+57 320 605 4763',
  email: PENDIENTE,
  emailHref: '', // Ej: 'contacto@dvillegas.co'
  city: PENDIENTE,
  hours: PENDIENTE,
  coverage: PENDIENTE,

  /* Datos confirmados. */
  modality: 'Atención virtual y presencial',
}

/* Mensajes precargados de WhatsApp — sin datos confidenciales. */
export const whatsappMessages = {
  general:
    'Hola, doctora Norly. Vi su página web y quisiera recibir información para programar una consulta jurídica.',
  insolvencia:
    'Hola, doctora Norly. Vi su página y quisiera recibir información para agendar una consulta relacionada con una situación de deudas.',
  comercial:
    'Hola, doctora Norly. Necesito orientación sobre un asunto comercial y quisiera conocer cómo puedo agendar una consulta.',
  sociedades:
    'Hola, doctora Norly. Quisiera consultar una situación relacionada con una sociedad o con sus socios.',
  conciliacion:
    'Hola, doctora Norly. Quisiera conocer si una situación que tengo puede ser evaluada mediante conciliación.',
}

/**
 * Construye el enlace de WhatsApp con mensaje precargado.
 * Si el número aún no está confirmado, devuelve un ancla a la
 * sección de contacto para que el boceto siga siendo navegable.
 */
export function whatsappUrl(key = 'general') {
  const text = whatsappMessages[key] ?? whatsappMessages.general
  if (!contact.whatsappNumber) return '#contacto'
  return `https://wa.me/${contact.whatsappNumber}?text=${encodeURIComponent(text)}`
}

export const whatsappIsConfigured = Boolean(contact.whatsappNumber)

/**
 * Enlace de WhatsApp para el formulario de contacto.
 * Solo incluye lo que el visitante escribió: nada más.
 * Devuelve null si el número profesional todavía no está configurado.
 */
export function whatsappFormUrl({ nombre, ciudad, area, descripcion }) {
  if (!contact.whatsappNumber) return null
  const texto = [
    'Hola, doctora Norly. Quisiera solicitar información para agendar una consulta.',
    '',
    `Nombre: ${nombre}`,
    `Ciudad: ${ciudad}`,
    `Área de consulta: ${area}`,
    `Descripción breve: ${descripcion}`,
  ].join('\n')
  return `https://wa.me/${contact.whatsappNumber}?text=${encodeURIComponent(texto)}`
}

/* Etiquetas cortas para que el menú de escritorio quepa en una sola línea.
   - label      → menú de escritorio
   - labelLong  → menú móvil, donde hay espacio
   - ariaLabel  → nombre accesible; siempre contiene el texto visible
                  (WCAG 2.5.3 «Label in Name»), para no romper el control por voz. */
export const navLinks = [
  { label: 'Inicio', href: '#inicio' },
  { label: 'Servicios', href: '#servicios' },
  {
    label: 'Perfil',
    labelLong: 'Sobre mí',
    href: '#sobre-mi',
    ariaLabel: 'Perfil profesional',
  },
  {
    label: 'Atención',
    labelLong: 'Cómo puedo ayudarte',
    href: '#proceso',
    ariaLabel: 'Atención: cómo puedo ayudarte',
  },
  {
    label: 'Preguntas',
    labelLong: 'Preguntas frecuentes',
    href: '#preguntas-frecuentes',
    ariaLabel: 'Preguntas frecuentes',
  },
  { label: 'Contacto', href: '#contacto' },
]

export const footerLinks = [
  { label: 'Inicio', href: '#inicio' },
  { label: 'Servicios', href: '#servicios' },
  { label: 'Sobre mí', href: '#sobre-mi' },
  { label: 'Preguntas frecuentes', href: '#preguntas-frecuentes' },
  { label: 'Contacto', href: '#contacto' },
]

export const legalLinks = [
  { label: 'Aviso de privacidad', href: '#aviso-legal' },
  { label: 'Política de tratamiento de datos', href: '#aviso-legal' },
  { label: 'Términos de uso', href: '#aviso-legal' },
]

export const legalNotice =
  'La información publicada en este sitio tiene fines informativos y no sustituye una asesoría jurídica. Cada caso debe ser estudiado de manera individual. El envío de información mediante este sitio no crea automáticamente una relación profesional.'
