// Contenido de la web de Pojeto Detailing (sale de FICHA.md).
// Puedes pedirle cambios con tus palabras: "cambia el título", "agrega un servicio", "pon otra foto".

export const producto = {
  nombre: "Pojeto Detailing",
  lema: "Detailing & Cleaning",
  titulo: "Tu carro como nuevo, protegido y brillando",
  subtitulo:
    "Detallado y protección de carros en Bogotá. Agenda tu cita en un minuto, sin cuadrarla con mil mensajes.",
  botonPrincipal: "Agendar cita",
  whatsapp: "https://wa.me/message/EX766UPQMXFWE1",
  instagram: "https://www.instagram.com/pojeto_detailing/",
  ciudad: "Bogotá, Colombia",
  // Las fotos viven en public/fotos. Si una versión se publica sin ellas, esto va en false.
  conFotos: true,
  fotoPortada: "/fotos/amarok.webp",
  // Agente de voz de ElevenLabs (voz masculina, solo habla de Pojeto)
  agenteVoz: "agent_5601ma690eqwe0ctm2k5xqtf5d7h",
  // PostHog: token público del proyecto (es seguro en el navegador)
  posthogToken: "phc_AooGkrtpyFFRMB8bLrikfe2UB2hGrCRdRJFKBMnrci32",

  secciones: [
    { href: "/", texto: "Inicio" },
    { href: "/servicios", texto: "Servicios" },
    { href: "/trabajos", texto: "Trabajos" },
    { href: "/preguntas", texto: "Preguntas" },
  ],

  productos: ["3M", "Gtechniq", "Menzerna", "Liquid Cristal Technology"],

  porQue: [
    { titulo: "Productos de primera", texto: "Trabajamos con marcas como 3M, Gtechniq y Menzerna." },
    { titulo: "Cuidado en cada detalle", texto: "Desde la pintura hasta los rines y la cabina." },
    { titulo: "Cotización gratis", texto: "Nos mandas fotos y te decimos qué necesita tu carro." },
    { titulo: "Cita sin enredos", texto: "La pides en un minuto y te confirmamos por WhatsApp." },
  ],

  servicios: [
    {
      id: "ceramico",
      titulo: "Cerámico",
      texto: "Una capa que protege la pintura del sol, la lluvia y la mugre, y la deja brillando.",
      incluye: ["Lavado y descontaminado", "Preparación de la pintura", "Aplicación de la capa cerámica"],
      ideal: "Carros nuevos o recién pulidos que quieres proteger.",
      foto: "/fotos/gtechniq.webp",
    },
    {
      id: "porcelanizado",
      titulo: "Porcelanizado 3M",
      texto: "Brillo profundo y protección para que tu carro se vea recién salido del concesionario.",
      incluye: ["Lavado a fondo", "Pulido de brillo", "Porcelanizado con productos 3M"],
      ideal: "Quien quiere brillo de vitrina y protección para el día a día.",
      foto: "/fotos/cx5.webp",
    },
    {
      id: "liquid",
      titulo: "Liquid Cristal Technology",
      texto: "Protección con acabado cristalino que repele el agua.",
      incluye: ["Limpieza de superficies", "Aplicación del tratamiento", "Acabado cristalino"],
      ideal: "Ciudades lluviosas como Bogotá: el agua resbala sola.",
      foto: "/fotos/mazda3.webp",
    },
    {
      id: "pintura",
      titulo: "Corrección de pintura",
      texto: "Pulido que quita rayones finos y devuelve el color.",
      incluye: ["Revisión de la pintura", "Pulido por etapas", "Acabado final de brillo"],
      ideal: "Pintura opaca, con marcas de lavado o rayones finos.",
      foto: "/fotos/renault.webp",
    },
    {
      id: "rines",
      titulo: "Rines",
      texto: "Limpieza, restauración y pintura de rines para que se vean como nuevos.",
      incluye: ["Limpieza profunda", "Restauración de detalles", "Pintura o acabado a tu gusto"],
      ideal: "Rines sucios, rayados o que quieres cambiar de color.",
      foto: "/fotos/porsche.webp",
    },
    {
      id: "interior",
      titulo: "Interior y limpieza",
      texto: "Limpieza a fondo de cojinería, tapicería y cada detalle de la cabina.",
      incluye: ["Aspirado completo", "Limpieza de cojinería y tapicería", "Detalles de tablero y puertas"],
      ideal: "Cabina sucia, manchada o con olores.",
      foto: "/fotos/interior.webp",
    },
  ],

  proceso: [
    { titulo: "Revisamos tu carro", texto: "Miramos el estado de la pintura, los rines y la cabina." },
    { titulo: "Lo preparamos", texto: "Lavado y descontaminado para trabajar sobre una superficie limpia." },
    { titulo: "Hacemos el trabajo", texto: "Aplicamos el servicio que escogiste, con productos de primera." },
    { titulo: "Te lo entregamos", texto: "Revisamos cada detalle contigo antes de entregártelo." },
  ],

  pasos: [
    { titulo: "Escoge tu servicio", texto: "Mira lo que hacemos y elige lo que necesita tu carro." },
    { titulo: "Pide tu cita", texto: "Cuéntanos tu carro y el día que te sirve. Te cotizamos gratis." },
    { titulo: "Recíbelo brillando", texto: "Te confirmamos por WhatsApp y te entregamos tu carro protegido." },
  ],

  galeria: [
    { foto: "/fotos/amarok.webp", texto: "Rines y pintura a punto", tipo: "Rines" },
    { foto: "/fotos/honda.webp", texto: "Rines como nuevos", tipo: "Rines" },
    { foto: "/fotos/porsche.webp", texto: "Rin restaurado", tipo: "Rines" },
    { foto: "/fotos/cx5.webp", texto: "Protección y brillo", tipo: "Protección" },
    { foto: "/fotos/mazda3.webp", texto: "Brillo de espejo", tipo: "Protección" },
    { foto: "/fotos/renault.webp", texto: "Pintura recuperada", tipo: "Pintura" },
  ],

  preguntas: [
    { p: "¿Cuánto cuesta?", r: "Depende del tamaño y el estado de tu carro. Escríbenos por WhatsApp con unas fotos y te cotizamos gratis." },
    { p: "¿Qué servicio necesita mi carro?", r: "Mándanos fotos y te recomendamos lo mejor según cómo está la pintura y cómo usas tu carro. También puedes preguntarle a nuestro asistente de voz." },
    { p: "¿Cuál es la diferencia entre cerámico y porcelanizado?", r: "Los dos protegen la pintura y le dan brillo. Según tu carro y cómo lo usas, te recomendamos cuál te conviene más." },
    { p: "¿Cuánto se demora el trabajo?", r: "Depende del servicio. Al cotizar te decimos el tiempo exacto para que te organices." },
    { p: "¿Dónde están?", r: "Estamos en Bogotá. Escríbenos y coordinamos la cita." },
    { p: "¿Cómo confirmo mi cita?", r: "Después de pedirla en la sección Agendar, te escribimos por WhatsApp para confirmar el día y la hora." },
  ],

  colores: {
    principal: "#111111",
    secundario: "#D62828",
  },
};
