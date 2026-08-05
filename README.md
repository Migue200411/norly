# D’Villegas Corporativo Law — Boceto de sitio web

Boceto visual de la página de inicio para **Norly Villegas · Abogada** bajo la marca
**D’Villegas Corporativo Law**.

> Este es un **boceto de presentación**. Todos los textos son provisionales y están sujetos a
> revisión de la abogada. No contiene datos, credenciales, cifras, testimonios ni afirmaciones
> jurídicas inventadas: donde falta información se indica «Por confirmar».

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
| Punto de quiebre del menú (`--breakpoint-menu`)         | `src/index.css` (`@theme`) |

### Activar WhatsApp

En `src/config/site.js`, poner el número en formato internacional sin signos:

```js
whatsappNumber: '573001234567',
```

Mientras esté vacío:

- Los ~12 botones de WhatsApp del sitio llevan suavemente a `#contacto`, sin enlaces inválidos
  ni pestañas en blanco.
- El formulario valida normalmente, pero al enviar avisa que el envío se activará al confirmar
  el número. **No muestra ningún mensaje de «enviado» o «registrado».**

Al completarlo, los botones abren `wa.me` con el mensaje precargado de cada sección, y el
formulario abre WhatsApp con nombre, ciudad, área y descripción ya redactados.

### Integrar el logotipo oficial  ← paso pendiente

El logo oficial se integra con un solo comando, sin editar código:

```bash
cp /ruta/al/logo-oficial.png public/logo-fuente.png
npm run logo
```

`scripts/preparar-logo.py` (Pillow) toma ese archivo y, sin rediseñar nada ni
deformar proporciones, genera en `public/`:

| Archivo                                    | Uso                                          |
| ------------------------------------------ | -------------------------------------------- |
| `logo-dvillegas-oficial.png` / `.webp`     | Encabezado (escritorio) y pie de página      |
| `monograma-dvillegas-oficial.png` / `.webp`| Encabezado móvil y menú lateral              |
| `monograma-textura.png`                    | Textura de fondo de las secciones azules     |
| `og-image.png`                             | Imagen para redes sociales (1200×630)        |
| `favicon.png`                              | Icono del navegador                          |

Lo único que hace sobre la imagen es recortar el espacio blanco exterior y
escalar de forma proporcional. No cambia colores, no aplica sombras ni brillos.

Mientras esos archivos no existan, el componente
[Logo.jsx](src/components/ui/Logo.jsx) muestra una reconstrucción tipográfica de
respaldo, para que el sitio nunca aparezca sin marca. En cuanto se ejecuta
`npm run logo`, el logo oficial se toma automáticamente: no hay que tocar
ningún componente.

Después de ejecutarlo, cambiar el favicon en `index.html`:

```html
<link rel="icon" type="image/png" href="/favicon.png" />
```

**Contraste en el pie de página:** el wordmark del logo es azul oscuro, así que
sobre el fondo azul del pie se coloca sobre una superficie marfil discreta en
lugar de recolorearlo. Sobre los fondos claros se aplica `mix-blend-multiply`,
que hace desaparecer el blanco del archivo sin alterar el azul ni el dorado.

### Fotografías

Los dos espacios de fotografía (portada y sección «Sobre mí») están reservados y marcados. Al
recibir las imágenes, reemplazar `PhotoPlaceholder` en `src/components/Hero.jsx` y `AboutPhoto`
en `src/components/About.jsx` por un `<img>` con `alt` descriptivo, formato WebP/AVIF y
`loading="lazy"` (la de la portada, `loading="eager"` + `fetchpriority="high"`).

## Portada y encabezado

**Encabezado.** 78 px en escritorio y 74 px en celular; al desplazarse baja a 64 px. El menú usa
etiquetas cortas (Inicio · Servicios · Perfil · Atención · Preguntas · Contacto) con
`whitespace-nowrap`, de modo que nunca se parte en dos líneas. Por debajo de **1120 px**
(`--breakpoint-menu: 70rem` en `src/index.css`) se cambia al menú hamburguesa antes de que los
enlaces se apretujen. Cada etiqueta corta conserva su nombre completo: `labelLong` para el menú
móvil y `ariaLabel` para lectores de pantalla, siempre conteniendo el texto visible (WCAG 2.5.3).

**Fondo dividido.** Desde 1024 px la portada tiene un bloque azul corporativo (`#111A2E`) que
ocupa el 36 % derecho y llega al borde de la pantalla, con un filete dorado vertical en el corte.
La rejilla es `64fr / 36fr` y la tarjeta de fotografía lleva `-ml-10`, así que sobresale hacia la
zona clara y genera profundidad. En celular no hay fondo dividido: solo un rectángulo azul
discreto como acento de esquina detrás de la tarjeta.

**Título.** Máximo 62 px (`--text-display`), altura de línea 1.04. Los saltos de línea se
controlan desde `hero.titleLines` en `src/config/content.js` y solo se aplican a partir de
1280 px, donde el título queda en tres líneas. Por debajo se recompone de forma natural.

**Franja de áreas.** Bloque azul de 103 px en escritorio que cierra la portada, con rombos
dorados como separadores. En celular pasa a dos columnas con viñetas doradas.

## Vistas previas

La carpeta [vistas/](vistas/) tiene capturas de la portada en escritorio (1440), tablet (768) y
celular (390), generadas con el proyecto compilado.

Medidas verificadas en los siete tamaños solicitados, sin desborde horizontal en ninguno:

| Ancho | Encabezado | Título          | Franja de áreas |
| ----- | ---------- | --------------- | --------------- |
| 1440  | 78 px      | 62 px, 3 líneas | 103 px          |
| 1280  | 78 px      | 62 px, 3 líneas | 103 px          |
| 1024  | 78 px      | 60 px, 4 líneas | 103 px          |
| 768   | 78 px      | 51 px, 3 líneas | 140 px          |
| 430   | 74 px      | 39 px, 4 líneas | 152 px          |
| 390   | 74 px      | 38 px, 4 líneas | 174 px          |
| 360   | 74 px      | 38 px, 4 líneas | 174 px          |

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
  Testimonials.jsx      OCULTO — sin testimonios autorizados todavía
  FAQ.jsx               Acordeón de preguntas frecuentes
  FinalCTA.jsx          Llamado final (fondo azul)
  Contact.jsx           Formulario con validación + datos de contacto
  Footer.jsx            Pie de página + nota legal + año dinámico
  WhatsAppButton.jsx    Botón flotante + barra inferior en celular
  DraftBanner.jsx       OCULTO — aviso interno de boceto
  ui/                   Logo, Button, Icon, Marker, Reveal, SectionHeading
```

## Secciones ocultas durante la presentación

Ninguno de los dos componentes fue borrado. Para reactivarlos, editar
[src/App.jsx](src/App.jsx):

| Componente       | Cómo reactivarlo                                                     |
| ---------------- | -------------------------------------------------------------------- |
| `<Testimonials />` | Importarlo y colocarlo entre `<Benefits />` y `<FAQ />`, cuando existan testimonios autorizados. |
| `<DraftBanner />`  | Importarlo y colocarlo al final del fragmento, después de `<WhatsAppButton />`. |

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
- [ ] Ejecutar `npm run logo` con el archivo oficial (ver arriba).
- [ ] Configurar `whatsappNumber` en `src/config/site.js`.
- [ ] Agregar las fotografías profesionales.
- [ ] Completar en `src/config/site.js`: correo, ciudad, horarios, alcance.
- [ ] Completar en `src/config/content.js` → `about.facts`: años de experiencia, formación,
      ciudad de atención, cobertura.
- [ ] Definir `benefits.coverageConfirmed: true` y su texto cuando se confirme la cobertura.
- [ ] Redactar aviso de privacidad, política de tratamiento de datos y términos de uso, y
      apuntar `legalLinks` a esas páginas.
- [ ] Añadir los testimonios autorizados y reactivar `<Testimonials />`, o dejar la sección fuera.
- [ ] Quitar `<meta name="robots" content="noindex, nofollow">` de `index.html`.
- [ ] Confirmar la ciudad antes de incluirla en el SEO y en los datos estructurados.
- [ ] Revisar y aprobar todas las respuestas de preguntas frecuentes.
```
