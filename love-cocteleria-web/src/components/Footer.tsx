import Link from "next/link";
import { MapPin, MessageCircle, Phone, Sparkles } from "lucide-react";
import { buildWhatsAppUrl, NAV_LINKS, SITE_CONFIG, WHATSAPP_MESSAGES } from "@/data/site";

export function Footer() {
  return (
    <footer className="border-t border-[#D4AF37]/25 bg-[#080809] text-[#D6CEC2]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#D4AF37]/50 bg-[#0F3D2E]/80 text-[#E7CB73]">
                <Sparkles className="h-4 w-4" aria-hidden="true" />
              </span>
              <span className="font-serif text-2xl font-bold tracking-[0.14em] text-[#FAF7F2]">
                {SITE_CONFIG.name}
              </span>
            </div>
            <p className="mt-4 font-serif text-lg italic text-[#E7CB73]">
              «{SITE_CONFIG.motto}»
            </p>
            <p className="mt-2 max-w-md text-sm leading-relaxed text-[#D6CEC2]">
              {SITE_CONFIG.brandMessage}. Stands de coctelería independientes para bodas,
              celebraciones privadas y eventos corporativos. Temporada {SITE_CONFIG.season}.
            </p>
          </div>

          <div>
            <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D4AF37]">
              Experiencias
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="transition-colors hover:text-[#E7CB73]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D4AF37]">
              Contacto y Cobertura
            </h2>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#D4AF37]" aria-hidden="true" />
                <span>
                  <strong className="font-medium text-[#FAF7F2]">Sevilla y provincia</strong>
                  <br />
                  Desplazamientos a Córdoba, Cádiz, Huelva, Granada y Málaga.
                </span>
              </li>
              <li>
                <a
                  href={`tel:+${SITE_CONFIG.phoneRaw}`}
                  className="inline-flex items-center gap-2.5 transition-colors hover:text-[#E7CB73]"
                >
                  <Phone className="h-4 w-4 shrink-0 text-[#D4AF37]" aria-hidden="true" />
                  {SITE_CONFIG.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={buildWhatsAppUrl(WHATSAPP_MESSAGES.general)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 font-medium text-[#E7CB73] transition-colors hover:text-[#FAF7F2]"
                >
                  <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                  Escribir por WhatsApp
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-[#D4AF37]/15 pt-6 text-xs text-[#9C9488] sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {SITE_CONFIG.name}. Stands de coctelería para bodas y eventos en Sevilla.
          </p>
          <p>Reservas abiertas · Temporada {SITE_CONFIG.season}</p>
        </div>
      </div>
    </footer>
  );
}
