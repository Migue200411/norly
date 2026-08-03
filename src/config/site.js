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
  /* Reemplazar por el archivo oficial cuando esté disponible. */
  logoSrc: '/logo-dvillegas.svg',
  monogramSrc: '/monograma.svg',
}

export const contact = {
  /* Dejar en cadena vacía mientras no esté confirmado:
     los botones de WhatsApp llevarán a la sección de contacto
     y mostrarán el marcador de pendiente. */
  whatsappNumber: '', // Ej: '573001234567'
  whatsappLabel: '[Confirmar número de WhatsApp]',
  instagramHandle: '@NorlyVillegas',
  instagramUrl: 'https://www.instagram.com/NorlyVillegas',
  email: '[Agregar correo profesional]',
  emailHref: '', // Ej: 'contacto@dvillegas.co'
  city: '[Agregar ciudad]',
  hours: '[Agregar horarios de atención]',
  modality: 'Virtual y presencial',
  coverage: '[Confirmar alcance nacional]',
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

export const navLinks = [
  { label: 'Inicio', href: '#inicio' },
  { label: 'Servicios', href: '#servicios' },
  { label: 'Sobre mí', href: '#sobre-mi' },
  { label: 'Cómo puedo ayudarte', href: '#proceso' },
  { label: 'Preguntas frecuentes', href: '#preguntas-frecuentes' },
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
