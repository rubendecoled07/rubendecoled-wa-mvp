export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://love-cocteleria-web.vercel.app"
).replace(/\/$/, "");

export const SITE_CONFIG = {
  name: "LOVE COCTELERÍA",
  shortName: "Love Coctelería",
  motto: "Alma, pasión y una pizca de sabor",
  brandMessage: "No es solo servir, es provocar recuerdos",
  season: "2027",
  phoneDisplay: "+34 632 985 492",
  phoneRaw: "34632985492",
  whatsappBaseUrl: "https://wa.me/34632985492",
  primaryMarket: "Sevilla y provincia",
  otherProvinces: ["Córdoba", "Cádiz", "Huelva", "Granada", "Málaga"] as const,
  allProvinces: ["Sevilla", "Córdoba", "Cádiz", "Huelva", "Granada", "Málaga"] as const,
} as const;

export function buildWhatsAppUrl(message?: string): string {
  if (!message) {
    return SITE_CONFIG.whatsappBaseUrl;
  }
  return `${SITE_CONFIG.whatsappBaseUrl}?text=${encodeURIComponent(message)}`;
}

export const WHATSAPP_MESSAGES = {
  general:
    "Hola, me gustaría consultar disponibilidad y solicitar presupuesto sin compromiso para la temporada 2027 con Love Coctelería.",
  mojitoBar:
    "Hola, me interesa el servicio de Mojito Bar para un evento en 2027. ¿Podríamos consultar disponibilidad?",
  cartaCocteles:
    "Hola, me interesa vuestro Stand de Carta de Cócteles para un evento en 2027. ¿Me podéis informar sobre disponibilidad?",
  selfieBar:
    "Hola, me gustaría saber más sobre los stands de coctelería con Selfie Cocktail Bar incluido para mi celebración de 2027.",
} as const;

export const NAV_LINKS = [
  { href: "/", label: "Inicio" },
  { href: "/mojito-bar", label: "Mojito Bar" },
  { href: "/carta-de-cocteles", label: "Carta de Cócteles" },
  { href: "/contacto", label: "Contacto y Reservas" },
] as const;

export const RECOMMENDED_CTAS = {
  availability2027: "Consulta nuestra disponibilidad para 2027",
  surpriseGuests: "Sorprende a tus invitados",
  tellUsCelebration: "Cuéntanos cómo será tu celebración",
  requestQuote: "Solicita tu presupuesto sin compromiso",
  differentEvent: "Tu evento merece algo diferente",
} as const;
