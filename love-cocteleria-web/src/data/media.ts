/**
 * Manifiesto central de fotografías provisionales.
 * Sustituye los archivos en `/public/images/provisional/` (o actualiza estas rutas)
 * cuando dispongas de las fotografías reales de Love Coctelería.
 */
export interface MediaSlot {
  id: string;
  src: string;
  alt: string;
  width: number;
  height: number;
  slotLabel: string;
  replacementNote: string;
}

export const PROVISIONAL_MEDIA = {
  heroInicio: {
    id: "SLOT-01-HERO-INICIO",
    src: "/images/provisional/hero-corner-sevilla.jpg",
    alt: "Stand de coctelería para bodas y eventos en Sevilla iluminado en patio andaluz con vegetación tropical y cristalería",
    width: 1408,
    height: 768,
    slotLabel: "Hero principal — Inicio",
    replacementNote:
      "Sustituir por fotografía horizontal (16:9) de un corner montado de Love Coctelería en boda o hacienda de Sevilla con iluminación cálida.",
  },
  mojitoVariedades: {
    id: "SLOT-02-MOJITO-VARIEDADES",
    src: "/images/provisional/mojito-cuatro-variedades.jpg",
    alt: "Cuatro variedades de mojito artesanal: Mojito Clásico, Mojito de Fresa, Mojito Blue y Mojito de Mango sobre barra oscura",
    width: 1280,
    height: 960,
    slotLabel: "Cuatro variedades de Mojito Bar",
    replacementNote:
      "Sustituir por fotografía (4:3) de los cuatro mojitos reales (Clásico, Fresa, Blue y Mango) con fruta fresca y cristalería propia.",
  },
  selfieCocktailBar: {
    id: "SLOT-03-SELFIE-BAR",
    src: "/images/provisional/selfie-cocktail-bar.jpg",
    alt: "Invitados brindando y haciéndose una fotografía en el Selfie Cocktail Bar de Love Coctelería durante una celebración nocturna",
    width: 1280,
    height: 960,
    slotLabel: "Sección Selfie Cocktail Bar",
    replacementNote:
      "Sustituir por fotografía real (4:3) de invitados disfrutando y haciéndose selfies frente al stand iluminado de Love Coctelería.",
  },
  cartaCocteles: {
    id: "SLOT-04-CARTA-COCTELES",
    src: "/images/provisional/carta-cocteles-barra.jpg",
    alt: "Stand de cócteles variados con Sex on the Beach, San Francisco sin alcohol, Piña Colada, Mojito y Blue Lagoon",
    width: 1280,
    height: 960,
    slotLabel: "Carta de Cócteles — 5 propuestas",
    replacementNote:
      "Sustituir por fotografía real (4:3) mostrando la presentación de las cinco variedades de la Carta de Cócteles.",
  },
  mojitoStand: {
    id: "SLOT-05-MOJITO-STAND",
    src: "/images/provisional/mojito-bar-stand.jpg",
    alt: "Stand especializado de Mojito Bar decorado con lima fresca, hierbabuena, fruta tropical e iluminación cálida para bodas en Sevilla",
    width: 1280,
    height: 960,
    slotLabel: "Stand montado de Mojito Bar",
    replacementNote:
      "Sustituir por fotografía real (4:3) del stand de Mojito Bar en servicio durante una boda o evento privado.",
  },
  anfitrionesChupitos: {
    id: "SLOT-06-ANFITRIONES-CHUPITOS",
    src: "/images/provisional/selfie-cocktail-bar.jpg",
    alt: "Celebración nocturna en el stand de coctelería con cócteles especiales para anfitriones y ambiente festivo",
    width: 1280,
    height: 960,
    slotLabel: "Cóctel de anfitriones y ronda loca de chupitos",
    replacementNote:
      "Actualmente reutiliza selfie-cocktail-bar.jpg de forma provisional. Sustituir por fotografía real (4:3) del cóctel especial para los anfitriones y la ronda loca de chupitos.",
  },
} as const satisfies Record<string, MediaSlot>;
