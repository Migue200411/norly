/* ============================================================
   CONTENIDO EDITORIAL DEL SITIO
   ------------------------------------------------------------
   Todos los textos son PROVISIONALES y están sujetos a revisión
   y aprobación de la abogada antes de su publicación.
   Los marcadores entre corchetes señalan información pendiente.
   ============================================================ */

export const hero = {
  eyebrow: 'Asesoría jurídica estratégica',
  title: 'Orientación jurídica para proteger sus intereses y tomar mejores decisiones.',
  /* Mismo texto, dividido para controlar los saltos de línea en escritorio.
     En pantallas menores se recompone de forma natural. */
  titleLines: [
    'Orientación jurídica',
    'para proteger sus intereses',
    'y tomar mejores decisiones.',
  ],
  lead: 'Acompañamiento jurídico en asuntos relacionados con insolvencia, derecho comercial, sociedades y conciliación, mediante una atención profesional, personalizada y estratégica.',
  primaryCta: 'Solicitar orientación por WhatsApp',
  secondaryCta: 'Conocer los servicios',
  note: 'Cada situación requiere una evaluación individual.',
  photoPlaceholder: 'Espacio para fotografía profesional',
  photoHint:
    'Plano medio · vestuario profesional · fondo neutro o despacho moderno · buena iluminación.',
  areas: ['Insolvencia', 'Derecho comercial', 'Sociedades', 'Conciliación extrajudicial'],
  areasNote: 'Áreas de acompañamiento jurídico',
}

export const situations = {
  title: '¿En cuál de estas situaciones necesita orientación?',
  intro:
    'Cada situación jurídica tiene características diferentes. El primer paso es comprender el problema y evaluar las alternativas disponibles.',
  blocks: [
    {
      id: 'personas',
      eyebrow: 'Personas y obligaciones',
      items: [
        'Tengo varias deudas y ya no puedo cumplirlas de la misma manera.',
        'Estoy recibiendo cobros y no sé qué alternativas existen.',
        'Necesito entender si mi situación puede ser evaluada dentro de un procedimiento de insolvencia.',
        'Me preocupa que mis obligaciones afecten mi patrimonio.',
        'Quiero recibir orientación antes de tomar una decisión.',
      ],
      cta: 'Consultar una situación de deudas',
      message: 'insolvencia',
    },
    {
      id: 'empresas',
      eyebrow: 'Comerciantes y empresas',
      items: [
        'Necesito organizar legalmente una empresa o sociedad.',
        'Tengo un conflicto con uno o varios socios.',
        'Necesito revisar o elaborar un contrato.',
        'Mi empresa requiere acompañamiento jurídico.',
        'Quiero prevenir riesgos en una decisión comercial.',
      ],
      cta: 'Consultar un asunto empresarial',
      message: 'comercial',
    },
  ],
  note: 'Las situaciones descritas son ejemplos generales. Cada caso debe ser evaluado individualmente.',
}

export const services = {
  eyebrow: 'Servicios',
  title: 'Áreas de acompañamiento jurídico',
  intro:
    'Servicios dirigidos a personas, comerciantes y empresas que necesitan comprender su situación y tomar decisiones con respaldo jurídico.',
  items: [
    {
      number: '01',
      title: 'Insolvencia',
      text: 'Orientación y acompañamiento para estudiar situaciones relacionadas con obligaciones, dificultades de pago y las alternativas jurídicas que puedan evaluarse.',
      cta: 'Consultar sobre insolvencia',
      message: 'insolvencia',
      icon: 'layers',
      featured: true,
    },
    {
      number: '02',
      title: 'Derecho comercial',
      text: 'Asesoría para comerciantes y empresas que necesitan organizar relaciones comerciales, revisar decisiones o prevenir riesgos jurídicos.',
      cta: 'Consultar un asunto comercial',
      message: 'comercial',
      icon: 'document',
    },
    {
      number: '03',
      title: 'Derecho societario',
      text: 'Orientación sobre la organización y funcionamiento jurídico de sociedades y sobre situaciones que puedan presentarse entre socios.',
      cta: 'Consultar sobre sociedades',
      message: 'sociedades',
      icon: 'nodes',
    },
    {
      number: '04',
      title: 'Conciliación extrajudicial',
      text: 'Evaluación de alternativas de solución dialogada para determinados conflictos, cuando jurídicamente resulte procedente.',
      cta: 'Consultar sobre conciliación',
      message: 'conciliacion',
      icon: 'dialogue',
    },
    {
      number: '05',
      title: 'Asesoría jurídica',
      text: 'Análisis y orientación sobre situaciones relacionadas con las áreas de experiencia de la abogada.',
      cta: 'Solicitar una consulta',
      message: 'general',
      icon: 'compass',
    },
    {
      number: '06',
      title: 'Representación judicial',
      text: 'Acompañamiento y representación en asuntos que correspondan a sus áreas de ejercicio profesional.',
      cta: 'Consultar disponibilidad',
      message: 'general',
      icon: 'shield',
    },
  ],
  /* Nota interna, no se muestra en la página:
     confirmar el alcance exacto de cada servicio antes de su publicación. */
}

export const insolvency = {
  eyebrow: 'Área de especialización',
  title: 'Comprender su situación es el primer paso para tomar una decisión responsable.',
  paragraphs: [
    'Las dificultades para cumplir con varias obligaciones pueden generar presión, incertidumbre y decisiones apresuradas. Una orientación jurídica adecuada permite revisar la información disponible, comprender la situación y evaluar las alternativas que podrían considerarse.',
    'Cada caso es diferente. Por esta razón, es necesario realizar una evaluación individual antes de definir una ruta de actuación.',
  ],
  cta: 'Quiero recibir orientación sobre mis deudas',
  note: 'Información general. Cada situación requiere una evaluación jurídica individual.',
}

export const about = {
  eyebrow: 'Sobre la abogada',
  title: 'Experiencia jurídica con una atención clara y personalizada',
  paragraphs: [
    'Soy Norly Villegas, abogada especialista en insolvencia, Derecho Comercial y Sociedades, y conciliadora extrajudicial.',
    'Durante mi ejercicio profesional he acompañado a personas, comerciantes y empresas en el análisis de situaciones que requieren conocimiento, organización y decisiones responsables.',
    'Mi forma de trabajo busca comprender cada caso, explicar sus implicaciones de manera clara y presentar las alternativas que puedan evaluarse, sin generar expectativas que no correspondan con la realidad jurídica.',
    'Ofrezco atención virtual y presencial, de acuerdo con las características de cada consulta.',
  ],
  photoPlaceholder: 'Espacio para retrato profesional',
  facts: [
    { label: 'Años de experiencia', value: 'Por confirmar', pending: true },
    { label: 'Formación', value: 'Información por completar', pending: true },
    { label: 'Atención presencial', value: 'Ciudad por definir', pending: true },
    { label: 'Cobertura', value: 'Alcance por definir', pending: true },
    { label: 'Modalidad', value: 'Virtual y presencial', pending: false },
    {
      label: 'Áreas',
      value: 'Insolvencia, Derecho Comercial, Sociedades y Conciliación',
      pending: false,
    },
  ],
}

export const process = {
  eyebrow: 'Cómo puedo ayudarte',
  title: 'Un proceso de atención claro y organizado',
  intro:
    'Cada caso necesita ser evaluado individualmente. Este es el proceso general de atención.',
  steps: [
    {
      number: '01',
      title: 'Primer contacto',
      text: 'La persona realiza una consulta inicial mediante WhatsApp o el formulario.',
    },
    {
      number: '02',
      title: 'Información general',
      text: 'Se identifica de manera breve el área y el motivo de la consulta, sin solicitar información sensible innecesaria.',
    },
    {
      number: '03',
      title: 'Agendamiento',
      text: 'Se programa una consulta virtual o presencial de acuerdo con la disponibilidad.',
    },
    {
      number: '04',
      title: 'Evaluación',
      text: 'Durante la consulta se revisa la información necesaria para comprender la situación.',
    },
    {
      number: '05',
      title: 'Alternativas',
      text: 'Se explican las opciones que podrían considerarse y los posibles pasos siguientes.',
    },
    {
      number: '06',
      title: 'Acompañamiento',
      text: 'Cuando el caso corresponde a los servicios ofrecidos y existe aceptación, se establece una ruta de trabajo.',
    },
  ],
  note: 'El contacto inicial no implica la aceptación del caso ni garantiza la viabilidad de un procedimiento.',
}

export const benefits = {
  eyebrow: 'Criterio profesional',
  title: 'Un acompañamiento jurídico basado en claridad y criterio profesional',
  lead: 'La confianza no se construye con promesas, sino mediante información clara, análisis responsable y una comunicación profesional.',
  items: [
    {
      title: 'Atención personalizada',
      text: 'Cada consulta se atiende de manera directa, considerando las particularidades de la situación.',
      icon: 'person',
    },
    {
      title: 'Explicaciones comprensibles',
      text: 'La información jurídica se explica en un lenguaje claro, sin tecnicismos innecesarios.',
      icon: 'dialogue',
    },
    {
      title: 'Experiencia en áreas especializadas',
      text: 'Insolvencia, derecho comercial, sociedades y conciliación extrajudicial.',
      icon: 'layers',
    },
    {
      title: 'Alternativas virtuales y presenciales',
      text: 'La modalidad se define según las características de cada consulta.',
      icon: 'screen',
    },
    {
      title: 'Estudio individual de cada situación',
      text: 'Ninguna situación se resuelve con respuestas estándar: primero se revisa el caso.',
      icon: 'compass',
    },
    {
      title: 'Acompañamiento organizado',
      text: 'Un proceso de atención definido, con pasos claros desde el primer contacto.',
      icon: 'route',
    },
  ],
  /* Se mostrará cuando esté confirmado. Mientras 'coverageConfirmed' sea false,
     el bloque de cobertura no se renderiza en la sección. */
  coverageConfirmed: false,
  coverageLabel: 'Cobertura nacional',
  coverageValue: '',
}

export const testimonials = {
  eyebrow: 'Experiencias',
  title: 'Experiencias de quienes han recibido acompañamiento',
  placeholders: [
    'Agregar testimonio autorizado 1',
    'Agregar testimonio autorizado 2',
    'Agregar testimonio autorizado 3',
  ],
  note: 'Los testimonios de la versión definitiva deberán contar con autorización y proteger la privacidad de cada persona.',
}

export const faq = {
  eyebrow: 'Preguntas frecuentes',
  title: 'Preguntas frecuentes',
  intro:
    'Respuestas generales de orientación. No sustituyen una asesoría jurídica ni el estudio individual de cada caso.',
  items: [
    {
      q: '¿Qué es un procedimiento de insolvencia?',
      a: 'De manera general, se trata de mecanismos previstos en la legislación para revisar de forma ordenada la situación de una persona o de un comerciante frente a sus obligaciones. Sus condiciones, requisitos y efectos dependen del tipo de procedimiento y de las características de cada caso, por lo que determinar si una situación puede enmarcarse en alguno de ellos requiere una evaluación individual.',
    },
    {
      q: '¿Cómo puedo saber si existen alternativas para mi situación?',
      a: 'Es necesario revisar previamente la información concreta de su caso. Durante la consulta se analiza la situación y se explican, si las hay, las opciones que podrían considerarse. No es posible anticipar alternativas ni resultados sin ese estudio previo.',
    },
    {
      q: '¿La asesoría puede realizarse virtualmente?',
      a: 'Sí. Se ofrece atención virtual y presencial según las características de cada consulta y la disponibilidad.',
    },
    {
      q: '¿Puedo recibir atención desde otra ciudad?',
      a: 'La modalidad virtual permite atender consultas desde diferentes ciudades. El alcance de otros servicios depende del tipo de asunto y debe confirmarse durante el contacto inicial.',
    },
    {
      q: '¿Cómo se agenda una consulta?',
      a: 'Puede escribir por WhatsApp o enviar el formulario de contacto indicando brevemente el área de su consulta. Posteriormente se coordina la fecha y la modalidad de acuerdo con la disponibilidad.',
    },
    {
      q: '¿Qué información debo preparar para la primera reunión?',
      a: 'Basta con una descripción breve y ordenada de su situación y de lo que desea consultar. No envíe documentos, datos financieros ni información confidencial antes de recibir indicaciones expresas.',
    },
    {
      q: '¿La consulta garantiza que puedo iniciar un proceso?',
      a: 'No. La consulta tiene como finalidad comprender la situación y explicar las alternativas que podrían evaluarse. El contacto inicial no implica la aceptación del caso ni asegura la viabilidad de un procedimiento.',
    },
    {
      q: '¿Cómo se define el valor de los servicios?',
      a: 'El valor depende del tipo de asunto, su complejidad y el alcance del acompañamiento requerido. Las condiciones se informan antes de iniciar cualquier servicio.',
    },
  ],
  note: 'Las respuestas tienen carácter informativo y deben ser validadas antes de la publicación definitiva.',
}

export const finalCta = {
  title: 'Cada situación jurídica necesita ser estudiada de manera individual.',
  text: 'Cuéntenos brevemente cuál es su inquietud y conozca cómo puede programar una consulta.',
  primaryCta: 'Contactar por WhatsApp',
  secondaryCta: 'Ver información de contacto',
  note: 'No envíe documentos ni información confidencial antes de recibir indicaciones.',
}

export const contactSection = {
  eyebrow: 'Contacto',
  title: 'Solicite información para agendar una consulta',
  intro:
    'Complete el formulario con una descripción breve. Le indicaremos los pasos siguientes para programar la consulta.',
  areaOptions: [
    'Insolvencia',
    'Derecho comercial',
    'Sociedades',
    'Conciliación',
    'Asesoría general',
    'Otro',
  ],
  consentLabel:
    'Autorizo el tratamiento de mis datos personales con la finalidad de recibir respuesta a esta solicitud, conforme a la política de tratamiento de datos.',
  submitLabel: 'Solicitar información',
  descriptionHint: 'Una descripción general es suficiente. No incluya datos confidenciales.',
  whatsappHint: 'Es el medio por el que recibirá la respuesta.',
  privacyNote:
    'No solicitamos número de cédula, información bancaria, contraseñas, fotografías de documentos ni datos sensibles en el primer contacto.',
  disclaimer:
    'El envío de este formulario no crea automáticamente una relación profesional ni implica aceptación del caso.',

  /* Aviso que se muestra al enviar mientras el número profesional de
     WhatsApp no esté configurado en src/config/site.js */
  pendingTitle: 'Formulario listo para la versión definitiva',
  pendingText:
    'El envío se activará cuando se confirme el número profesional de WhatsApp. En esta demostración no se ha transmitido ni almacenado ninguna información.',
  pendingBack: 'Volver al formulario',

  /* Errores de validación */
  errors: {
    nombre: 'Escriba su nombre y apellido.',
    whatsappEmpty: 'Indique un número de WhatsApp.',
    whatsappInvalid: 'Revise el número de WhatsApp ingresado.',
    ciudad: 'Indique su ciudad.',
    area: 'Seleccione un área de consulta.',
    descripcion: 'Describa brevemente su consulta (mínimo 15 caracteres).',
    consent: 'Debe autorizar el tratamiento de datos para continuar.',
  },
}
