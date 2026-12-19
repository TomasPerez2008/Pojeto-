// Contenido de la landing de Pojeto Detailing (sale de FICHA.md).
// Puedes pedirle cambios con tus palabras: "cambia el título", "agrega un servicio", "pon otra foto".

export const producto = {
  nombre: "Pojeto Detailing",
  lema: "Detailing & Cleaning",
  // Frase del proyecto: ¿Qué es? → ¿Para quién? → ¿Qué soluciona?
  titulo: "Tu carro como nuevo, protegido y brillando",
  subtitulo:
    "Detallado y protección de carros en Bogotá. Agenda tu cita en un minuto, sin cuadrarla con mil mensajes.",
  botonPrincipal: "Agendar cita",
  // Enlaces reales del negocio (de su Instagram)
  whatsapp: "https://wa.me/message/EX766UPQMXFWE1",
  instagram: "https://www.instagram.com/pojeto_detailing/",
  ciudad: "Bogotá, Colombia",
  // Mientras las fotos no estén en GitHub, la web se muestra sin ellas (false).
  conFotos: true,
  fotoPortada: "/fotos/amarok.webp",
  servicios: [
    { titulo: "Cerámico", texto: "Una capa que protege la pintura del sol, la lluvia y la mugre, y la deja brillando.", foto: "/fotos/gtechniq.webp" },
    { titulo: "Porcelanizado 3M", texto: "Brillo profundo y protección para que tu carro se vea recién salido del concesionario.", foto: "/fotos/cx5.webp" },
    { titulo: "Liquid Cristal Technology", texto: "Protección con acabado cristalino que repele el agua.", foto: "/fotos/mazda3.webp" },
    { titulo: "Corrección de pintura", texto: "Pulido que quita rayones finos y devuelve el color.", foto: "/fotos/renault.webp" },
    { titulo: "Rines", texto: "Limpieza, restauración y pintura de rines para que se vean como nuevos.", foto: "/fotos/porsche.webp" },
    { titulo: "Interior y limpieza", texto: "Limpieza a fondo de cojinería, tapicería y cada detalle de la cabina.", foto: "/fotos/interior.webp" },
  ],
  pasos: [
    { titulo: "Escoge tu servicio", texto: "Mira lo que hacemos y elige lo que necesita tu carro." },
    { titulo: "Agenda tu cita", texto: "Cuéntanos tu carro y el día que te sirve. Te cotizamos gratis." },
    { titulo: "Recíbelo brillando", texto: "Te confirmamos por WhatsApp y te entregamos tu carro protegido." },
  ],
  galeria: [
    { foto: "/fotos/amarok.webp", texto: "Rines y pintura a punto" },
    { foto: "/fotos/honda.webp", texto: "Rines como nuevos" },
    { foto: "/fotos/cx5.webp", texto: "Protección y brillo" },
    { foto: "/fotos/renault.webp", texto: "Pintura recuperada" },
    { foto: "/fotos/porsche.webp", texto: "Rin restaurado" },
    { foto: "/fotos/mazda3.webp", texto: "Brillo de espejo" },
  ],
  preguntas: [
    { p: "¿Cuánto cuesta?", r: "Depende del tamaño y el estado de tu carro. Escríbenos por WhatsApp con unas fotos y te cotizamos gratis." },
    { p: "¿Qué servicio necesita mi carro?", r: "Mándanos fotos y te recomendamos lo mejor según cómo está la pintura y cómo usas tu carro." },
    { p: "¿Cuánto se demora el trabajo?", r: "Depende del servicio. Al cotizar te decimos el tiempo exacto para que te organices." },
    { p: "¿Dónde están?", r: "Estamos en Bogotá. Escríbenos y coordinamos la cita." },
  ],
  // Colores de la marca (del logo: fibra de carbono y el punto rojo)
  colores: {
    principal: "#111111",
    secundario: "#D62828",
  },
};
