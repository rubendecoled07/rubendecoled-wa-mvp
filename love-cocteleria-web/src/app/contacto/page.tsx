import type { Metadata } from "next";
import { MapPin, MessageCircle, Phone, Sparkles } from "lucide-react";
import { ContactForm } from "@/components/ContactForm";
import { JsonLd } from "@/components/JsonLd";
import { buildWhatsAppUrl, SITE_CONFIG, WHATSAPP_MESSAGES } from "@/data/site";

export const metadata: Metadata = {
  title: {
    absolute: "Contacto y Reservas 2027 en Sevilla | Love Coctelería",
  },
  description:
    "Solicita presupuesto sin compromiso para stands de coctelería, Mojito Bar y Carta de Cócteles en Sevilla y Andalucía para la temporada 2027. WhatsApp directo +34 632 985 492.",
  alternates: {
    canonical: "/contacto",
  },
  openGraph: {
    title: "Contacto y Reservas 2027 en Sevilla | Love Coctelería",
    description:
      "Cuéntanos cómo será tu celebración y consulta disponibilidad para 2027 por WhatsApp (+34 632 985 492) o mediante nuestro formulario.",
    url: "/contacto",
  },
};

export default function ContactoPage() {
  const contactSchema = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    name: "Contacto y Reservas Love Coctelería",
    url: `${SITE_CONFIG.siteUrl}/contacto`,
    mainEntity: {
      "@type": "LocalBusiness",
      name: SITE_CONFIG.name,
      telephone: "+34 632 985 492",
      areaServed: SITE_CONFIG.allProvinces,
    },
  };

  return (
    <>
      <JsonLd data={contactSchema} />

      <section className="bg-tropical-glow bg-[#0B0B0C] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/45 bg-[#0F3D2E]/80 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#E7CB73]">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              Temporada 2027 · Sevilla y Andalucía
            </div>
            <h1 className="mt-5 font-serif text-4xl font-semibold leading-tight text-[#FAF7F2] sm:text-5xl lg:text-6xl">
              Contacto y Reservas para 2027
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[#D6CEC2] sm:text-lg">
              Solicita tu presupuesto sin compromiso. Te ayudamos a elegir el stand de coctelería
              ideal para tu boda, celebración privada o evento corporativo.
            </p>
          </div>

          <div className="mt-12 grid gap-10 lg:grid-cols-12">
            {/* COLUMNA IZQUIERDA: CONTACTO DIRECTO */}
            <aside className="space-y-6 lg:col-span-5">
              <div className="rounded-3xl border border-[#D4AF37]/35 bg-gradient-to-br from-[#0F3D2E] to-[#0B0B0C] p-7 shadow-xl sm:p-9">
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#E7CB73]">
                  Atención directa e inmediata
                </p>
                <h2 className="mt-2 font-serif text-3xl font-semibold text-[#FAF7F2]">
                  WhatsApp y Teléfono
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#E3DDD3]">
                  ¿Prefieres consultar disponibilidad al instante? Escríbenos directamente por
                  WhatsApp o llámanos y cuéntanos la fecha y localidad de tu evento.
                </p>

                <div className="mt-6 space-y-4">
                  <a
                    href={`tel:+${SITE_CONFIG.phoneRaw}`}
                    className="flex items-center gap-3.5 rounded-2xl border border-[#D4AF37]/30 bg-[#0B0B0C]/65 px-5 py-4 transition-colors hover:border-[#D4AF37]"
                  >
                    <Phone className="h-5 w-5 text-[#E7CB73]" aria-hidden="true" />
                    <div>
                      <span className="block text-[11px] uppercase tracking-wider text-[#D6CEC2]">
                        Teléfono / WhatsApp
                      </span>
                      <span className="text-lg font-bold text-[#FAF7F2]">
                        {SITE_CONFIG.phoneDisplay}
                      </span>
                    </div>
                  </a>

                  <a
                    href={buildWhatsAppUrl(WHATSAPP_MESSAGES.general)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-[#D4AF37] px-6 py-4 text-sm font-bold uppercase tracking-[0.12em] text-[#0B0B0C] transition-colors hover:bg-[#E7CB73]"
                  >
                    <MessageCircle className="h-5 w-5" aria-hidden="true" />
                    Abrir WhatsApp ahora
                  </a>
                </div>
              </div>

              <div className="rounded-3xl border border-[#D4AF37]/25 bg-[#141417] p-7 sm:p-9">
                <div className="flex items-center gap-3">
                  <MapPin className="h-5 w-5 text-[#D4AF37]" aria-hidden="true" />
                  <h2 className="font-serif text-2xl font-semibold text-[#FAF7F2]">
                    Zona de servicio
                  </h2>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-[#D6CEC2]">
                  Mercado principal en <strong className="text-[#FAF7F2]">Sevilla y provincia</strong>.
                  Realizamos desplazamientos para bodas y eventos en:
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {SITE_CONFIG.allProvinces.map((province) => (
                    <span
                      key={province}
                      className="rounded-full border border-[#D4AF37]/25 bg-[#0B0B0C] px-3.5 py-1.5 text-xs font-medium text-[#EAE2D6]"
                    >
                      {province}
                    </span>
                  ))}
                </div>
                <p className="mt-5 border-t border-[#D4AF37]/15 pt-4 font-serif text-base italic text-[#E7CB73]">
                  «{SITE_CONFIG.motto}»
                </p>
              </div>
            </aside>

            {/* COLUMNA DERECHA: FORMULARIO */}
            <div className="lg:col-span-7">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
