import { MessageCircle } from "lucide-react";
import { buildWhatsAppUrl, WHATSAPP_MESSAGES } from "@/data/site";

export function WhatsAppFloat() {
  return (
    <a
      href={buildWhatsAppUrl(WHATSAPP_MESSAGES.general)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contactar por WhatsApp con Love Coctelería para consultar disponibilidad 2027"
      className="fixed bottom-5 right-5 z-50 inline-flex items-center gap-2.5 rounded-full bg-[#1C6E52] px-4 py-3 text-sm font-semibold text-[#FAF7F2] shadow-[0_10px_30px_rgba(0,0,0,0.45)] ring-1 ring-[#D4AF37]/50 transition-all duration-300 hover:scale-105 hover:bg-[#165740] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37]"
    >
      <MessageCircle className="h-5 w-5 text-[#E7CB73]" aria-hidden="true" />
      <span className="hidden sm:inline">WhatsApp 2027</span>
    </a>
  );
}
