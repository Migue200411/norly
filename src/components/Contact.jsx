import { useState } from 'react'
import { contactSection } from '../config/content'
import { contact, whatsappUrl, whatsappIsConfigured } from '../config/site'
import Button from './ui/Button'
import Icon from './ui/Icon'
import Marker from './ui/Marker'
import Reveal from './ui/Reveal'
import SectionHeading from './ui/SectionHeading'

const fieldBase =
  'w-full min-h-12 rounded-[6px] border bg-white px-4 py-3 text-[16px] text-text transition-colors duration-300 placeholder:text-gray-mid/70 focus:border-gold focus:outline-none'

function Field({ label, htmlFor, error, hint, children, required }) {
  return (
    <div>
      <label
        htmlFor={htmlFor}
        className="mb-2 block font-sans text-[13px] font-semibold tracking-[0.02em] text-navy"
      >
        {label}
        {required && (
          <>
            <span aria-hidden="true" className="ml-1 text-gold-deep">
              *
            </span>
            <span className="sr-only"> (obligatorio)</span>
          </>
        )}
      </label>
      {children}
      {hint && !error && <p className="mt-1.5 text-[12.5px] text-muted">{hint}</p>}
      {error && (
        <p
          id={`${htmlFor}-error`}
          role="alert"
          className="mt-1.5 flex items-center gap-1.5 text-[12.5px] font-medium text-[#9A2A2A]"
        >
          <Icon name="close" className="h-3.5 w-3.5" strokeWidth={1.6} />
          {error}
        </p>
      )}
    </div>
  )
}

function InfoRow({ icon, label, value, pending, href, external }) {
  const content = pending ? (
    <Marker>{String(value).replace(/^\[|\]$/g, '')}</Marker>
  ) : href ? (
    <a
      href={href}
      target={external ? '_blank' : undefined}
      rel={external ? 'noopener noreferrer' : undefined}
      className="link-underline relative text-[16px] text-text hover:text-gold-deep"
    >
      {value}
    </a>
  ) : (
    <span className="text-[16px] text-text">{value}</span>
  )

  return (
    <li className="flex gap-4 border-b border-line py-5 last:border-b-0">
      <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-[4px] border border-gold/30 text-gold-deep">
        <Icon name={icon} className="h-4.5 w-4.5" strokeWidth={1.1} />
      </span>
      <div>
        <p className="font-sans text-[10.5px] font-bold uppercase tracking-[0.2em] text-gray-mid">
          {label}
        </p>
        <div className="mt-1.5">{content}</div>
      </div>
    </li>
  )
}

export default function Contact() {
  const [values, setValues] = useState({
    nombre: '',
    ciudad: '',
    area: '',
    modalidad: '',
    descripcion: '',
    consent: false,
  })
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(false)

  const update = (key) => (event) => {
    const value = event.target.type === 'checkbox' ? event.target.checked : event.target.value
    setValues((prev) => ({ ...prev, [key]: value }))
    setErrors((prev) => ({ ...prev, [key]: undefined }))
  }

  const validate = () => {
    const next = {}
    if (values.nombre.trim().length < 2) next.nombre = 'Escriba su nombre.'
    if (!values.ciudad.trim()) next.ciudad = 'Indique su ciudad.'
    if (!values.area) next.area = 'Seleccione un área de consulta.'
    if (!values.modalidad) next.modalidad = 'Seleccione una modalidad.'
    if (values.descripcion.trim().length < 15)
      next.descripcion = 'Describa brevemente su consulta (mínimo 15 caracteres).'
    if (!values.consent) next.consent = 'Debe autorizar el tratamiento de datos para continuar.'
    return next
  }

  const onSubmit = (event) => {
    event.preventDefault()
    const next = validate()
    setErrors(next)
    if (Object.keys(next).length > 0) {
      const first = document.getElementById(Object.keys(next)[0])
      first?.focus()
      return
    }
    setSent(true)
  }

  return (
    <section id="contacto" className="section-y bg-ivory" aria-labelledby="contacto-titulo">
      <div className="container-page">
        <SectionHeading
          eyebrow={contactSection.eyebrow}
          title={contactSection.title}
          intro={contactSection.intro}
          titleId="contacto-titulo"
          maxWidth="max-w-[20ch]"
        />

        <div className="mt-14 grid gap-6 lg:grid-cols-[1.15fr_0.85fr] lg:gap-10">
          {/* Formulario */}
          <Reveal className="rounded-[6px] border border-line bg-white p-6 sm:p-9">
            {sent ? (
              <div role="status" className="flex flex-col items-start py-6">
                <span className="flex h-12 w-12 items-center justify-center rounded-full border border-gold/45 text-gold-deep">
                  <Icon name="check" className="h-6 w-6" strokeWidth={1.3} />
                </span>
                <h3 className="mt-6 text-h3 text-ink">Solicitud registrada en el boceto</h3>
                <p className="mt-3 max-w-[52ch] text-[16px] leading-relaxed text-muted">
                  Este formulario aún no está conectado a un servicio de envío. En la versión
                  definitiva, la solicitud llegará al correo profesional que se confirme.
                </p>
                <div className="mt-6">
                  <Marker>Confirmar destino de las solicitudes del formulario</Marker>
                </div>
                <button
                  type="button"
                  onClick={() => setSent(false)}
                  className="link-underline relative mt-8 min-h-11 text-[14.5px] font-semibold text-navy"
                >
                  Volver al formulario
                </button>
              </div>
            ) : (
              <form onSubmit={onSubmit} noValidate className="space-y-6">
                <div className="grid gap-6 sm:grid-cols-2">
                  <Field label="Nombre" htmlFor="nombre" error={errors.nombre} required>
                    <input
                      id="nombre"
                      name="nombre"
                      type="text"
                      autoComplete="name"
                      value={values.nombre}
                      onChange={update('nombre')}
                      aria-invalid={Boolean(errors.nombre)}
                      aria-describedby={errors.nombre ? 'nombre-error' : undefined}
                      placeholder="Nombre y apellido"
                      className={`${fieldBase} ${errors.nombre ? 'border-[#9A2A2A]' : 'border-line'}`}
                    />
                  </Field>

                  <Field label="Ciudad" htmlFor="ciudad" error={errors.ciudad} required>
                    <input
                      id="ciudad"
                      name="ciudad"
                      type="text"
                      autoComplete="address-level2"
                      value={values.ciudad}
                      onChange={update('ciudad')}
                      aria-invalid={Boolean(errors.ciudad)}
                      aria-describedby={errors.ciudad ? 'ciudad-error' : undefined}
                      placeholder="Ciudad de residencia"
                      className={`${fieldBase} ${errors.ciudad ? 'border-[#9A2A2A]' : 'border-line'}`}
                    />
                  </Field>

                  <Field label="Área de consulta" htmlFor="area" error={errors.area} required>
                    <select
                      id="area"
                      name="area"
                      value={values.area}
                      onChange={update('area')}
                      aria-invalid={Boolean(errors.area)}
                      aria-describedby={errors.area ? 'area-error' : undefined}
                      className={`${fieldBase} ${errors.area ? 'border-[#9A2A2A]' : 'border-line'} ${
                        values.area ? 'text-text' : 'text-gray-mid'
                      }`}
                    >
                      <option value="">Seleccione un área</option>
                      {contactSection.areaOptions.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </Field>

                  <Field
                    label="Modalidad preferida"
                    htmlFor="modalidad"
                    error={errors.modalidad}
                    required
                  >
                    <select
                      id="modalidad"
                      name="modalidad"
                      value={values.modalidad}
                      onChange={update('modalidad')}
                      aria-invalid={Boolean(errors.modalidad)}
                      aria-describedby={errors.modalidad ? 'modalidad-error' : undefined}
                      className={`${fieldBase} ${
                        errors.modalidad ? 'border-[#9A2A2A]' : 'border-line'
                      } ${values.modalidad ? 'text-text' : 'text-gray-mid'}`}
                    >
                      <option value="">Seleccione una modalidad</option>
                      {contactSection.modalityOptions.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </Field>
                </div>

                <Field
                  label="Descripción breve"
                  htmlFor="descripcion"
                  error={errors.descripcion}
                  hint="Una descripción general es suficiente. No incluya datos confidenciales."
                  required
                >
                  <textarea
                    id="descripcion"
                    name="descripcion"
                    rows={5}
                    value={values.descripcion}
                    onChange={update('descripcion')}
                    aria-invalid={Boolean(errors.descripcion)}
                    aria-describedby={errors.descripcion ? 'descripcion-error' : undefined}
                    placeholder="Cuénteme en pocas líneas cuál es su inquietud."
                    className={`${fieldBase} resize-y leading-relaxed ${
                      errors.descripcion ? 'border-[#9A2A2A]' : 'border-line'
                    }`}
                  />
                </Field>

                <div>
                  <div className="flex items-start gap-3">
                    <input
                      id="consent"
                      name="consent"
                      type="checkbox"
                      checked={values.consent}
                      onChange={update('consent')}
                      aria-invalid={Boolean(errors.consent)}
                      aria-describedby={errors.consent ? 'consent-error' : undefined}
                      className="mt-1 h-5 w-5 shrink-0 accent-[#8A5F16]"
                    />
                    <label htmlFor="consent" className="text-[14px] leading-relaxed text-muted">
                      {contactSection.consentLabel}
                    </label>
                  </div>
                  {errors.consent && (
                    <p
                      id="consent-error"
                      role="alert"
                      className="mt-2 flex items-center gap-1.5 text-[12.5px] font-medium text-[#9A2A2A]"
                    >
                      <Icon name="close" className="h-3.5 w-3.5" strokeWidth={1.6} />
                      {errors.consent}
                    </p>
                  )}
                </div>

                <Button as="button" type="submit" fullWidth className="sm:w-auto sm:min-w-64">
                  {contactSection.submitLabel}
                  <Icon
                    name="arrowRight"
                    className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                  />
                </Button>

                <p className="border-t border-line pt-5 text-[13px] leading-relaxed text-muted">
                  {contactSection.privacyNote}
                </p>
              </form>
            )}
          </Reveal>

          {/* Datos de contacto */}
          <Reveal delay={120} className="flex flex-col gap-6">
            <div className="rounded-[6px] border border-line bg-white p-6 sm:p-8">
              <h3 className="font-sans text-[11px] font-bold uppercase tracking-[0.22em] text-navy">
                Canales de atención
              </h3>
              <span className="rule-gold mt-4" aria-hidden="true" />

              <ul className="mt-4">
                <InfoRow icon="whatsapp" label="WhatsApp" value={contact.whatsappLabel} pending />
                <InfoRow
                  icon="instagram"
                  label="Instagram"
                  value={contact.instagramHandle}
                  href={contact.instagramUrl}
                  external
                />
                <InfoRow icon="mail" label="Correo" value={contact.email} pending />
                <InfoRow icon="pin" label="Ciudad" value={contact.city} pending />
                <InfoRow icon="clock" label="Horarios" value={contact.hours} pending />
                <InfoRow icon="screen" label="Modalidades" value={contact.modality} />
              </ul>

              <div className="mt-7">
                <Button
                  href={whatsappUrl('general')}
                  target={whatsappIsConfigured ? '_blank' : undefined}
                  rel={whatsappIsConfigured ? 'noopener noreferrer' : undefined}
                  fullWidth
                >
                  <Icon name="whatsapp" className="h-5 w-5" />
                  Escribir por WhatsApp
                </Button>
              </div>
            </div>

            <div className="rounded-[6px] border border-gold/25 bg-white/60 p-6 sm:p-8">
              <p className="text-[13.5px] leading-relaxed text-muted">
                {contactSection.disclaimer}
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
