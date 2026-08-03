# D’Villegas Corporativo Law — Boceto de sitio web

Boceto visual de la página de inicio para **Norly Villegas · Abogada** bajo la marca
**D’Villegas Corporativo Law**.

> Este es un **boceto de presentación**. Todos los textos son provisionales y la información
> entre corchetes está pendiente de confirmación por parte de la abogada. No contiene datos,
> credenciales, cifras, testimonios ni afirmaciones jurídicas inventadas.

## Cómo verlo

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # genera dist/
npm run preview  # sirve dist/
```

## Dónde se edita cada cosa

| Qué                                                    | Archivo                    |
| ------------------------------------------------------ | -------------------------- |
| Número de WhatsApp, Instagram, correo, ciudad, horarios | `src/config/site.js`       |
| Menú, enlaces del pie, enlaces legales                  | `src/config/site.js`       |
| Mensajes precargados de WhatsApp                        | `src/config/site.js`       |
| Todos los textos de las secciones                       | `src/config/content.js`    |
| Colores, tipografías, escalas, animaciones              | `src/index.css` (`@theme`) |

### Activar WhatsApp

En `src/config/site.js`, poner el número en formato internacional sin signos:

```js
whatsappNumber: '573001234567',
```

Mientras esté vacío, todos los botones de WhatsApp llevan a la sección de contacto y muestran
el marcador `[Confirmar número de WhatsApp]`. Al completarlo, los botones pasan a abrir
`wa.me` con el mensaje precargado que corresponde a cada sección.

### Sustituir el logotipo

El logotipo oficial **no está incorporado**: el que se ve es una reconstrucción provisional
hecha con la tipografía del sistema, que respeta la estructura descrita de la marca
(monograma D’V + wordmark + bajada «CORPORATIVO LAW»).

Para poner el archivo real:

1. Copiar el SVG a `public/logo-dvillegas.svg` y la versión en blanco a
   `public/logo-dvillegas-blanco.svg`.
2. Seguir las instrucciones del bloque de comentarios al inicio de
   `src/components/ui/Logo.jsx` (cambiar el componente por un `<img>`, sin deformar la
   proporción original).

También hay que reemplazar `public/monograma.svg` (favicon), `public/monograma-textura.svg`
(textura de fondo de las secciones azules) y `public/og-image.svg` (imagen para redes).

### Fotografías

Los dos espacios de fotografía (portada y sección «Sobre mí») son marcadores. Al recibir las
imágenes, reemplazar `PhotoPlaceholder` en `src/components/Hero.jsx` y `AboutPhoto` en
`src/components/About.jsx` por un `<img>` con `alt` descriptivo, formato WebP/AVIF y
`loading="lazy"` (la de la portada, `loading="eager"` + `fetchpriority="high"`).

## Componentes

```
src/components/
  Header.jsx            Encabezado fijo + menú móvil
  Hero.jsx              Portada + franja de áreas
  Situations.jsx        Situaciones con las que llegan los clientes
  Services.jsx          Seis áreas de acompañamiento
  InsolvencyFeature.jsx Sección destacada (fondo azul)
  About.jsx             Sobre Norly Villegas
  Process.jsx           Metodología de atención (6 pasos)
  Benefits.jsx          Razones para consultar
  Testimonials.jsx      Espacios de testimonio (sin contenido inventado)
  FAQ.jsx               Acordeón de preguntas frecuentes
  FinalCTA.jsx          Llamado final (fondo azul)
  Contact.jsx           Formulario con validación + datos de contacto
  Footer.jsx            Pie de página + nota legal + año dinámico
  WhatsAppButton.jsx    Botón flotante + barra inferior en celular
  DraftBanner.jsx       Aviso de boceto (eliminar antes de publicar)
  ui/                   Logo, Button, Icon, Marker, Reveal, SectionHeading
```

## Notas de accesibilidad

- El dorado del sistema (`#B9862D`) no alcanza contraste AA como texto sobre fondos claros,
  así que el texto dorado sobre blanco/marfil usa `--color-gold-deep: #8A5F16`. El dorado
  original se conserva para líneas, bordes e íconos, y el dorado claro solo sobre azul.
- El gris medio `#777982` tampoco alcanza AA para texto corrido; el texto secundario usa
  `--color-muted: #5F6169`. El gris medio queda para etiquetas e íconos.
- Navegación completa por teclado, foco visible, acordeón con `aria-expanded`/`aria-controls`,
  formulario con etiquetas, `aria-invalid` y mensajes de error asociados.
- Se respeta `prefers-reduced-motion`.

## Pendientes antes de publicar

- [ ] Confirmar y revisar todos los textos jurídicos con la abogada.
- [ ] Reemplazar el logotipo, el monograma y la imagen Open Graph por los archivos oficiales.
- [ ] Agregar las fotografías profesionales.
- [ ] Completar los datos marcados entre corchetes (WhatsApp, ciudad, horarios, correo,
      formación, años de experiencia, alcance, honorarios).
- [ ] Redactar aviso de privacidad, política de tratamiento de datos y términos de uso.
- [ ] Conectar el formulario a un servicio de envío.
- [ ] Añadir los testimonios autorizados o retirar la sección.
- [ ] Quitar `<meta name="robots" content="noindex, nofollow">` de `index.html`.
- [ ] Eliminar `DraftBanner` de `src/App.jsx`.
- [ ] Confirmar la ciudad antes de incluirla en el SEO y en los datos estructurados.
```
