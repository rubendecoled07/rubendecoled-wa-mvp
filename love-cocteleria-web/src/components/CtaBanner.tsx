import Link from "next/link";
import { ArrowRight, MessageCircle } from "lucide-react";
import { buildWhatsAppUrl, RECOMMENDED_CTAS, WHATSAPP_MESSAGES } from "@/data/site";

interface CtaBannerProps {
  eyebrow?: string;
  title?: string;
  description?: string;
  whatsappMessage?: string;
  primaryLabel?: string;
  primaryHref?: string;
}

export function CtaBanner({
  eyebrow = RECOMMENDED_CTAS.differentEvent,
  title = RECOMMENDED_CTAS.availability2027,
  description = "Cuéntanos cómo será tu celebración y diseñemos juntos un stand de coctelería que sorprenda a tus invitados en Sevilla o en cualquier punto de Andalucía.",
  whatsappMessage = WHATSAPP_MESSAGES.general,
  primaryLabel = RECOMMENDED_CTAS.requestQuote,
  primaryHref = "/contacto",
}: CtaBannerProps) {
  return (
    <section className="relative overflow-hidden rounded-3xl border border-[#D4AF37]/35 bg-gradient-to-br from-[#0F3D2E] via-[#102920] to-[#0B0B0C] p-8 shadow-2xl sm:p-12 lg:p-14">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-[#D4AF37]/15 blur-3xl"
      />
      <div className="relative z-10 flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#E7CB73]">
            {eyebrow}
          </p>
          <h2 className="mt-3 font-serif text-3xl font-semibold leading-tight text-[#FAF7F2] sm:text-4xl lg:text-5xl">
            {title}
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[#E3DDD3] sm:text-base">
            {description}
          </p>
        </div>

        <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row lg:flex-col xl:flex-row">
          <Link
            href={primaryHref}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-[#D4AF37] px-7 py-4 text-sm font-bold uppercase tracking-[0.1em] text-[#0B0B0C] transition-all duration-300 hover:bg-[#E7CB73]"
          >
            {primaryLabel}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <a
            href={buildWhatsAppUrl(whatsappMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-[#FAF7F2]/30 bg-[#0B0B0C]/60 px-6 py-4 text-sm font-semibold text-[#FAF7F2] transition-all duration-300 hover:border-[#E7CB73] hover:text-[#E7CB73]"
          >
            <MessageCircle className="h-4 w-4 text-[#E7CB73]" aria-hidden="true" />
            WhatsApp directo
          </a>
        </div>
      </div>
    </section>
  );
}
