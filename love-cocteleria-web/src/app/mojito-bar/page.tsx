import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Camera,
  CheckCircle2,
  Clock,
  MapPin,
  MessageCircle,
  Sparkles,
} from "lucide-react";
import { CtaBanner } from "@/components/CtaBanner";
import { JsonLd } from "@/components/JsonLd";
import { RevealOnScroll } from "@/components/RevealOnScroll";
import { MOJITO_FEATURES, MOJITO_VARIETIES } from "@/data/catalog";
import { PROVISIONAL_MEDIA } from "@/data/media";
import {
  buildWhatsAppUrl,
  RECOMMENDED_CTAS,
  SITE_CONFIG,
  WHATSAPP_MESSAGES,
} from "@/data/site";

export const metadata: Metadata = {
  title: {
    absolute: "Mojito Bar para Bodas y Eventos en Sevilla | Love Coctelería",
  },
  description:
    "Mojito Bar para bodas y eventos en Sevilla y Andalucía. Stand especializado con 4 variedades (Clásico, Fresa, Blue y Mango), 2 horas continuas y Selfie Cocktail Bar incluido. Reservas 2027.",
  alternates: {
    canonical: "/mojito-bar",
  },
  openGraph: {
    title: "Mojito Bar para Bodas y Eventos en Sevilla | Love Coctelería",
    description:
      "Cuatro variedades de mojito, 2 horas de servicio continuo y Selfie Cocktail Bar incluido para sorprender a tus invitados en 2027.",
    url: "/mojito-bar",
    images: [
      {
        url: PROVISIONAL_MEDIA.mojitoVariedades.src,
        width: PROVISIONAL_MEDIA.mojitoVariedades.width,
        height: PROVISIONAL_MEDIA.mojitoVariedades.height,
        alt: PROVISIONAL_MEDIA.mojitoVariedades.alt,
      },
    ],
  },
};

const MOJITO_BENEFITS = [
  {
    icon: Sparkles,
    title: "Un imán visual en tu celebración",
    text: "El colorido de los cuatro mojitos, la hierbabuena fresca y la puesta en escena tropical atraen a los invitados desde el primer minuto.",
  },
  {
    icon: Clock,
    title: "Ritmo constante durante 2 horas",
    text: "Dos horas de servicio continuo pensadas para el cóctel de bienvenida, el inicio de la fiesta o el tramo central del evento.",
  },
  {
    icon: Camera,
    title: "Selfie Cocktail Bar integrado",
    text: "Más allá de la degustación, el stand invita a interactuar, brindar en grupo y capturar recuerdos con luz cálida y estética cuidada.",
  },
  {
    icon: MapPin,
    title: "Sevilla y desplazamiento andaluz",
    text: "Servicio principal en Sevilla y provincia, con desplazamientos a Córdoba, Cádiz, Huelva, Granada y Málaga.",
  },
];

export default function MojitoBarPage() {
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Mojito Bar para Bodas y Eventos en Sevilla",
    serviceType: "Stand especializado de Mojito Bar para bodas y eventos",
    provider: {
      "@type": "LocalBusiness",
      name: SITE_CONFIG.name,
      telephone: "+34 632 985 492",
    },
    areaServed: SITE_CONFIG.allProvinces,
    description:
      "Stand especializado en mojitos con cuatro variedades incluidas (Clásico, Fresa, Blue y Mango), 2 horas de servicio continuo y Selfie Cocktail Bar incluido.",
  };

  return (
    <>
      <JsonLd data={serviceSchema} />

      {/* CABECERA */}
      <section className="bg-tropical-glow border-b border-[#D4AF37]/20 bg-[#0B0B0C] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/45 bg-[#0F3D2E]/80 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#E7CB73]">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                Stand especializado · Temporada 2027
              </div>

              <h1 className="mt-5 font-serif text-4xl font-semibold leading-[1.08] text-[#FAF7F2] sm:text-5xl lg:text-6xl">
                Mojito Bar para Bodas y Eventos en Sevilla
              </h1>

              <p className="mt-5 text-base leading-relaxed text-[#D6CEC2] sm:text-lg">
                Un stand independiente de coctelería centrado en el frescor tropical del mojito,
                con <strong>cuatro variedades incluidas</strong>, estética cuidada y{" "}
                <strong>Selfie Cocktail Bar</strong> para sorprender a tus invitados y complementar
                la barra libre.
              </p>

              <div className="mt-8 flex flex-col gap-3.5 sm:flex-row">
                <Link
                  href="/contacto"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#D4AF37] px-7 py-4 text-xs font-bold uppercase tracking-[0.12em] text-[#0B0B0C] transition-colors hover:bg-[#E7CB73]"
                >
                  {RECOMMENDED_CTAS.availability2027}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <a
                  href={buildWhatsAppUrl(WHATSAPP_MESSAGES.mojitoBar)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-[#D4AF37]/40 px-6 py-4 text-xs font-semibold uppercase tracking-[0.12em] text-[#FAF7F2] transition-colors hover:border-[#E7CB73] hover:text-[#E7CB73]"
                >
                  <MessageCircle className="h-4 w-4 text-[#E7CB73]" aria-hidden="true" />
                  Consultar por WhatsApp
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-[#D4AF37]/40 shadow-2xl">
                {/* FOTO PROVISIONAL [SLOT-05-MOJITO-STAND] */}
                <Image
                  src={PROVISIONAL_MEDIA.mojitoStand.src}
                  alt={PROVISIONAL_MEDIA.mojitoStand.alt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CUATRO VARIEDADES */}
      <section className="bg-[#FAF7F2] py-20 text-[#121214] sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <RevealOnScroll>
            <div className="grid items-center gap-12 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-[#D4AF37]/45 shadow-xl">
                  {/* FOTO PROVISIONAL [SLOT-02-MOJITO-VARIEDADES] */}
                  <Image
                    src={PROVISIONAL_MEDIA.mojitoVariedades.src}
                    alt={PROVISIONAL_MEDIA.mojitoVariedades.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover"
                  />
                </div>
              </div>

              <div className="lg:col-span-7">
                <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#0F3D2E]">
                  Cuatro variedades incluidas
                </p>
                <h2 className="mt-2 font-serif text-3xl font-semibold sm:text-5xl">
                  Color, aroma y frescura en cada vaso
                </h2>
                <p className="mt-3 text-base text-[#544E46]">
                  Nuestro Mojito Bar combina la receta tradicional con tres propuestas frutales y
                  llamativas pensadas para conquistar todo tipo de paladares.
                </p>

                <div className="mt-8 grid gap-4 sm:grid-cols-2">
                  {MOJITO_VARIETIES.map((mojito) => (
                    <article
                      key={mojito.name}
                      className="rounded-2xl border border-[#D4AF37]/30 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-[#D4AF37]"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="font-serif text-2xl font-semibold text-[#121214]">
                          {mojito.name}
                        </h3>
                        <span
                          className="h-3 w-3 rounded-full"
                          style={{ backgroundColor: mojito.accentColor }}
                          aria-hidden="true"
                        />
                      </div>
                      <p className="mt-2 text-sm leading-relaxed text-[#544E46]">
                        {mojito.description}
                      </p>
                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {mojito.notes.map((note) => (
                          <span
                            key={note}
                            className="rounded-full bg-[#F1EAE0] px-2.5 py-1 text-[11px] font-medium text-[#464038]"
                          >
                            {note}
                          </span>
                        ))}
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            </div>
          </RevealOnScroll>
        </div>
      </section>

      {/* CARACTERÍSTICAS DEL SERVICIO Y BENEFICIOS */}
      <section className="bg-[#0B0B0C] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <RevealOnScroll>
            <div className="grid gap-10 lg:grid-cols-12">
              <div className="rounded-3xl border border-[#D4AF37]/35 bg-[#141417] p-8 lg:col-span-5 sm:p-10">
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#D4AF37]">
                  Características del servicio
                </p>
                <h2 className="mt-3 font-serif text-3xl font-semibold text-[#FAF7F2] sm:text-4xl">
                  Todo lo que incluye tu Mojito Bar
                </h2>
                <ul className="mt-7 space-y-4">
                  {MOJITO_FEATURES.map((feature) => (
                    <li key={feature} className="flex items-start gap-3 text-sm sm:text-base">
                      <CheckCircle2
                        className="mt-0.5 h-5 w-5 shrink-0 text-[#D4AF37]"
                        aria-hidden="true"
                      />
                      <span className="text-[#EAE2D6]">{feature}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-8 border-t border-[#D4AF37]/20 pt-6">
                  <p className="font-serif text-lg italic text-[#E7CB73]">
                    «{SITE_CONFIG.brandMessage}»
                  </p>
                </div>
              </div>

              <div className="grid gap-6 sm:grid-cols-2 lg:col-span-7">
                {MOJITO_BENEFITS.map((benefit) => {
                  const Icon = benefit.icon;
                  return (
                    <div
                      key={benefit.title}
                      className="rounded-3xl border border-[#D4AF37]/20 bg-[#141417]/80 p-7"
                    >
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#0F3D2E] text-[#E7CB73]">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <h3 className="mt-4 font-serif text-2xl font-semibold text-[#FAF7F2]">
                        {benefit.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#D6CEC2]">
                        {benefit.text}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </RevealOnScroll>

          <div className="mt-16">
            <RevealOnScroll>
              <CtaBanner
                eyebrow="Mojito Bar para eventos en Sevilla y Andalucía"
                title={RECOMMENDED_CTAS.availability2027}
                description="Reserva tu Mojito Bar para bodas o eventos privados de la temporada 2027. Escríbenos con tu fecha y localidad y te asesoramos sin compromiso."
                whatsappMessage={WHATSAPP_MESSAGES.mojitoBar}
              />
            </RevealOnScroll>
          </div>
        </div>
      </section>
    </>
  );
}
