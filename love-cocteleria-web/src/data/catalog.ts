export interface CocktailItem {
  name: string;
  tag?: string;
  description: string;
  notes: string[];
  accentColor: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const MOJITO_VARIETIES: CocktailItem[] = [
  {
    name: "Mojito Clásico",
    tag: "Imprescindible",
    description:
      "Lima recién exprimida, hojas frescas de hierbabuena y el equilibrio perfecto de frescura para abrir la fiesta.",
    notes: ["Lima natural", "Hierbabuena fresca", "Refrescante"],
    accentColor: "#1E7A5A",
  },
  {
    name: "Mojito de Fresa",
    tag: "Vibrante",
    description:
      "Afrutado, colorido y refrescante. Su tono rubí y su sabor dulce y fresco conquistan tanto a la vista como al paladar.",
    notes: ["Fresa natural", "Colorido", "Toque dulce"],
    accentColor: "#B83B5E",
  },
  {
    name: "Mojito Blue",
    tag: "Visual y tropical",
    description:
      "Llamativo color azul y toque tropical. Ideal para sorprender a los invitados y dar protagonismo visual a cada fotografía.",
    notes: ["Color azul vibrante", "Perfil tropical", "Muy fotogénico"],
    accentColor: "#1B85B8",
  },
  {
    name: "Mojito de Mango",
    tag: "Exótico",
    description:
      "Sabor exótico, sedoso y refrescante con notas doradas de mango maduro que aportan un matiz inolvidable al stand.",
    notes: ["Mango tropical", "Exótico", "Aromático"],
    accentColor: "#D49B27",
  },
];

export const MOJITO_FEATURES = [
  "2 horas de servicio continuo",
  "Cuatro variedades de mojitos incluidas",
  "Selfie Cocktail Bar incluido",
  "Servicio profesional y presentación visual cuidada",
  "Desplazamientos por Sevilla y otras provincias andaluzas",
] as const;

export const CARTA_COCKTAILS: CocktailItem[] = [
  {
    name: "Sex on the Beach",
    tag: "Clásico festivo",
    description:
      "Frutal, luminoso y equilibrado, con matices cítricos y dulces que lo convierten en uno de los favoritos en bodas y celebraciones.",
    notes: ["Afrutado", "Color vibrante", "Muy demandado"],
    accentColor: "#D95D39",
  },
  {
    name: "San Francisco",
    tag: "Sin alcohol",
    description:
      "Propuesta vibrante sin alcohol, pensada para que todos los invitados disfruten de la experiencia con la misma estética y sabor.",
    notes: ["0,0% alcohol", "Para todos los públicos", "Cítrico y dulce"],
    accentColor: "#E09F3E",
  },
  {
    name: "Piña Colada",
    tag: "Espíritu tropical",
    description:
      "Cremosa, exótica y aromática. Transporta a los invitados a un ambiente relajado y festivo desde el primer sorbo.",
    notes: ["Piña y coco", "Textura cremosa", "Tropical"],
    accentColor: "#E5C76B",
  },
  {
    name: "Mojito",
    tag: "Frescura pura",
    description:
      "El icono refrescante de hierbabuena y lima preparado al momento para mantener el ritmo de la celebración.",
    notes: ["Hierbabuena", "Lima fresca", "Refrescante"],
    accentColor: "#1E7A5A",
  },
  {
    name: "Blue Lagoon",
    tag: "Impacto visual",
    description:
      "Refrescante, cítrico y con un azul eléctrico inconfundible que luce espectacular en mano y en el Selfie Cocktail Bar.",
    notes: ["Azul eléctrico", "Cítrico", "Fotogénico"],
    accentColor: "#1B85B8",
  },
];

export const CARTA_FEATURES = [
  "2 horas de servicio continuo",
  "Cinco variedades de cócteles (con opción personalizable)",
  "Selfie Cocktail Bar incluido",
  "Ronda loca de chupitos con botella de regalo",
  "Un cóctel premium especialmente decorado para los anfitriones",
] as const;

export const HOME_FAQS: FaqItem[] = [
  {
    question: "¿Qué diferencia a un stand de coctelería de una barra libre convencional?",
    answer:
      "No somos una barra libre convencional. Un stand de coctelería es un espacio independiente con identidad visual propia, pensado como complemento de la barra libre. Aporta un elemento visual, gastronómico y de entretenimiento donde los invitados disfrutan de cócteles cuidados, interactúan y se hacen fotografías.",
  },
  {
    question: "¿En qué momentos de una boda o evento suele funcionar mejor el stand de cócteles?",
    answer:
      "Suele brillar durante el cóctel de bienvenida, en la apertura del baile o durante las horas centrales de la fiesta, convirtiéndose en un punto de encuentro animado para los invitados.",
  },
  {
    question: "¿Trabajáis solo en Sevilla o os desplazáis a otras provincias?",
    answer:
      "Nuestro mercado principal es Sevilla y su provincia, y también realizamos desplazamientos para bodas y eventos en Córdoba, Cádiz, Huelva, Granada y Málaga.",
  },
  {
    question: "¿Qué incluye el Selfie Cocktail Bar?",
    answer:
      "El Selfie Cocktail Bar está incluido tanto en el servicio de Mojito Bar como en nuestra Carta de Cócteles. Está diseñado para que el stand sea un rincón atractivo y fotogénico donde los invitados posen con su cóctel y creen recuerdos de la celebración.",
  },
  {
    question: "¿Hay opciones sin alcohol o posibilidad de personalizar la carta?",
    answer:
      "Sí. En la Carta de Cócteles incluimos el San Francisco sin alcohol y además la carta puede personalizarse junto con el cliente según el estilo del evento y las preferencias de los invitados.",
  },
  {
    question: "¿Cómo puedo consultar disponibilidad y presupuesto para 2027?",
    answer:
      "Puedes escribirnos directamente por WhatsApp al +34 632 985 492 o completar el formulario de la página de Contacto y Reservas indicando la fecha, localidad, tipo de evento y número aproximado de invitados.",
  },
];
