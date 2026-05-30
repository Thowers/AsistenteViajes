/**
 * data.js — Datos del sistema: destinos y actividades
 * Asistente de Viajes · Programación Web II
 */

// Array de destinos disponibles en el sistema
var destinos = [
  {
    id: 1,
    nombre: "Cartagena",
    pais: "Colombia",
    ciudad_api: "Cartagena,CO",
    emoji: "🏖",
    tags: ["Playa", "Historia", "Cultura"],
    descripcion: "Ciudad amurallada con playas caribeñas, arquitectura colonial y vibrante vida nocturna.",
    destacado: true
  },
  {
    id: 2,
    nombre: "Medellín",
    pais: "Colombia",
    ciudad_api: "Medellin,CO",
    emoji: "🌸",
    tags: ["Ciudad", "Naturaleza", "Aventura"],
    descripcion: "La ciudad de la eterna primavera, conocida por su innovación, cultura y gastronomía.",
    destacado: true
  },
  {
    id: 3,
    nombre: "Ciudad de México",
    pais: "México",
    ciudad_api: "Mexico City,MX",
    emoji: "🌮",
    tags: ["Historia", "Gastronomía", "Cultura"],
    descripcion: "Una de las ciudades más grandes del mundo, llena de arte, historia y sabores únicos.",
    destacado: true
  },
  {
    id: 4,
    nombre: "Buenos Aires",
    pais: "Argentina",
    ciudad_api: "Buenos Aires,AR",
    emoji: "💃",
    tags: ["Cultura", "Gastronomía", "Arte"],
    descripcion: "La París de Sudamérica: tango, arquitectura europea y una escena gastronómica incomparable.",
    destacado: true
  },
  {
    id: 5,
    nombre: "Cusco",
    pais: "Perú",
    ciudad_api: "Cusco,PE",
    emoji: "🏔",
    tags: ["Historia", "Aventura", "Naturaleza"],
    descripcion: "Puerta de entrada a Machu Picchu y corazón del Imperio Inca, con arquitectura milenaria.",
    destacado: false
  },
  {
    id: 6,
    nombre: "Río de Janeiro",
    pais: "Brasil",
    ciudad_api: "Rio de Janeiro,BR",
    emoji: "🎶",
    tags: ["Playa", "Naturaleza", "Cultura"],
    descripcion: "La ciudad maravillosa con el Cristo Redentor, Copacabana y el carnaval más famoso del mundo.",
    destacado: false
  },
  {
    id: 7,
    nombre: "Bogotá",
    pais: "Colombia",
    ciudad_api: "Bogota,CO",
    emoji: "🎨",
    tags: ["Ciudad", "Cultura", "Arte"],
    descripcion: "La capital colombiana, centro cultural y gastronómico con museos de clase mundial.",
    destacado: false
  },
  {
    id: 8,
    nombre: "Lima",
    pais: "Perú",
    ciudad_api: "Lima,PE",
    emoji: "🍽",
    tags: ["Gastronomía", "Historia", "Ciudad"],
    descripcion: "Capital gastronómica de Latinoamérica con fusión de culturas y frente al Pacífico.",
    destacado: false
  },
  {
    id: 9,
    nombre: "Santiago",
    pais: "Chile",
    ciudad_api: "Santiago,CL",
    emoji: "🍷",
    tags: ["Ciudad", "Naturaleza", "Aventura"],
    descripcion: "Rodeada de los Andes, moderna y cosmopolita, con acceso a playas y montañas de ski.",
    destacado: false
  },
  {
    id: 10,
    nombre: "Cancún",
    pais: "México",
    ciudad_api: "Cancun,MX",
    emoji: "🌊",
    tags: ["Playa", "Aventura", "Historia"],
    descripcion: "Paraíso caribeño mexicano con playas turquesa, ruinas mayas y arrecifes de coral.",
    destacado: false
  }
];

var actividades = [
  // Cartagena
  { destinoId: 1, nombre: "Tour a las Islas del Rosario", categoria: "Aventura", icono: "⛵", descripcion: "Navega hasta este archipiélago de aguas cristalinas a 45 min de la ciudad." },
  { destinoId: 1, nombre: "Recorrido por el Centro Histórico", categoria: "Cultura", icono: "🏛", descripcion: "Explora murallas, iglesias y plazas coloniales del siglo XVI." },
  { destinoId: 1, nombre: "Gastronomía costeña", categoria: "Gastronomía", icono: "🍲", descripcion: "Prueba el ceviche, arroz con coco y fritanga en el mercado de Bazurto." },
  { destinoId: 1, nombre: "Atardecer en la bahía", categoria: "Recreativo", icono: "🌅", descripcion: "Paseo en chiva nocturna y contempla el atardecer desde los baluartes." },

  // Medellín 
  { destinoId: 2, nombre: "Visita a Guatapé y El Peñol", categoria: "Aventura", icono: "🧗", descripcion: "Sube los 740 escalones del Peñol para una vista 360° impresionante." },
  { destinoId: 2, nombre: "Recorrido en Metro Cable", categoria: "Cultura", icono: "🚡", descripcion: "Conecta barrios populares y ofrece vistas panorámicas de la ciudad." },
  { destinoId: 2, nombre: "Plaza Botero y Museo de Antioquia", categoria: "Arte", icono: "🗿", descripcion: "23 esculturas del maestro Fernando Botero en plena ciudad." },
  { destinoId: 2, nombre: "Parque Arví", categoria: "Naturaleza", icono: "🌿", descripcion: "Reserva ecológica con senderismo, mariposas y ambiente campesino." },

  // Ciudad de México
  { destinoId: 3, nombre: "Teotihuacán", categoria: "Historia", icono: "🏺", descripcion: "Sube a las Pirámides del Sol y la Luna, legado de una civilización milenaria." },
  { destinoId: 3, nombre: "Xochimilco en trajinera", categoria: "Recreativo", icono: "🚣", descripcion: "Navega los canales prehispánicos entre flores, música y gastronomía." },
  { destinoId: 3, nombre: "Recorrido por Coyoacán", categoria: "Cultura", icono: "🎨", descripcion: "Barrio bohemio con la Casa Azul de Frida Kahlo y mercados artesanales." },
  { destinoId: 3, nombre: "Mercado de San Juan", categoria: "Gastronomía", icono: "🌮", descripcion: "Prueba los tacos, quesadillas, chapulines y jugos de este icónico mercado." },

  // Buenos Aires 
  { destinoId: 4, nombre: "Tango en San Telmo", categoria: "Cultura", icono: "💃", descripcion: "Asiste a un espectáculo auténtico de tango en el barrio más antiguo de BA." },
  { destinoId: 4, nombre: "Caminito, La Boca", categoria: "Arte", icono: "🎭", descripcion: "Callejón colorido con casas de chapa y artistas callejeros." },
  { destinoId: 4, nombre: "Parrilla porteña", categoria: "Gastronomía", icono: "🥩", descripcion: "Disfruta del asado argentino con el mejor bife de chorizo de la región." },
  { destinoId: 4, nombre: "Teatro Colón", categoria: "Cultura", icono: "🎶", descripcion: "Uno de los teatros de ópera más importantes del mundo, de arquitectura monumental." },

  // Cusco 
  { destinoId: 5, nombre: "Machu Picchu", categoria: "Historia", icono: "🏔", descripcion: "Maravilla del mundo moderno, ciudadela inca entre montañas de los Andes." },
  { destinoId: 5, nombre: "Valle Sagrado de los Incas", categoria: "Naturaleza", icono: "🌄", descripcion: "Pisac, Ollantaytambo y Chinchero: historia, paisaje y artesanía." },
  { destinoId: 5, nombre: "City tour Cusco", categoria: "Historia", icono: "🏛", descripcion: "Saqsaywamán, Qorikancha y la Plaza de Armas: el corazón del Imperio Inca." },
  { destinoId: 5, nombre: "Cuy y chicha morada", categoria: "Gastronomía", icono: "🍽", descripcion: "Prueba platillos andinos tradicionales en los mercados locales." },

  // Río de Janeiro 
  { destinoId: 6, nombre: "Cristo Redentor y Pan de Azúcar", categoria: "Turismo", icono: "✝️", descripcion: "Las dos atracciones icónicas con vistas panorámicas de Rio." },
  { destinoId: 6, nombre: "Playas de Copacabana e Ipanema", categoria: "Playa", icono: "🏄", descripcion: "Las playas urbanas más famosas del mundo con ambiente único." },
  { destinoId: 6, nombre: "Favela Santa Marta", categoria: "Cultura", icono: "🎵", descripcion: "Tour comunitario guiado por residentes, arte urbano y samba en vivo." },
  { destinoId: 6, nombre: "Lapa y samba en vivo", categoria: "Entretenimiento", icono: "🥁", descripcion: "El barrio de la vida nocturna y la samba auténtica los fines de semana." },

  // Bogotá 
  { destinoId: 7, nombre: "Monserrate", categoria: "Naturaleza", icono: "⛰", descripcion: "Sube al cerro emblemático de la capital con vista de toda la ciudad." },
  { destinoId: 7, nombre: "Museo del Oro", categoria: "Historia", icono: "🏺", descripcion: "La colección de orfebrería precolombina más grande del mundo." },
  { destinoId: 7, nombre: "La Candelaria", categoria: "Cultura", icono: "🎨", descripcion: "Barrio histórico con arte de Botero, Graffitour y plazas coloniales." },
  { destinoId: 7, nombre: "Ciclovía y gastronomía", categoria: "Recreativo", icono: "🚴", descripcion: "Domingos en ciclovía y parrilla de ajiaco con chicha en la Macarena." },

  // Lima
  { destinoId: 8, nombre: "Circuito Mágico del Agua", categoria: "Recreativo", icono: "💦", descripcion: "El parque de fuentes más grande del mundo, con espectáculos nocturnos." },
  { destinoId: 8, nombre: "Miraflores y Barranco", categoria: "Cultura", icono: "🌊", descripcion: "Malecón del Pacífico, galerías de arte y la bohemia del Puente de los Suspiros." },
  { destinoId: 8, nombre: "Ceviche y gastronomía", categoria: "Gastronomía", icono: "🍋", descripcion: "Lima es la capital culinaria: ceviche, lomo saltado y pisco sour." },
  { destinoId: 8, nombre: "Pachacamac", categoria: "Historia", icono: "🏜", descripcion: "Sitio arqueológico precolombino a 30 km, centro religioso de la costa." },

  // Santiago 
  { destinoId: 9, nombre: "Cerro San Cristóbal", categoria: "Naturaleza", icono: "🌁", descripcion: "Funicular hasta la cima con vistas de la ciudad y los Andes." },
  { destinoId: 9, nombre: "Valle de Casablanca", categoria: "Gastronomía", icono: "🍷", descripcion: "Tour de viñedos a solo 45 min de Santiago con degustación de vinos." },
  { destinoId: 9, nombre: "Barrio Italia y Lastarria", categoria: "Arte", icono: "🖼", descripcion: "Barrios bohemios con cafés, vintage, galerías y diseño chileno." },
  { destinoId: 9, nombre: "Ski en Valle Nevado", categoria: "Aventura", icono: "⛷", descripcion: "Estación de ski en los Andes a 3000m, a solo 60 km de Santiago." },

  // Cancún 
  { destinoId: 10, nombre: "Chichén Itzá", categoria: "Historia", icono: "🐍", descripcion: "Una de las 7 Maravillas del Mundo: el Templo de Kukulcán te espera." },
  { destinoId: 10, nombre: "Snorkel en el arrecife", categoria: "Aventura", icono: "🤿", descripcion: "El segundo arrecife de coral más grande del mundo está aquí." },
  { destinoId: 10, nombre: "Cenote Ik Kil", categoria: "Naturaleza", icono: "💧", descripcion: "Nada en estas piscinas naturales sagradas de los mayas." },
  { destinoId: 10, nombre: "Xcaret y Xel-Há", categoria: "Recreativo", icono: "🦜", descripcion: "Parques ecoarqueológicos con ríos subterráneos, mariposas y tradiciones mayas." }
];

function getDestinoById(id) {
  return destinos.find(function(d) { return d.id === id; });
}

function getActividadesByDestino(id) {
  return actividades.filter(function(a) { return a.destinoId === id; });
}

function getDestacados() {
  return destinos.filter(function(d) { return d.destacado; });
}

function filtrarPorTag(tag) {
  if (tag === "Todos") return destinos;
  return destinos.filter(function(d) { return d.tags.indexOf(tag) !== -1; });
}
