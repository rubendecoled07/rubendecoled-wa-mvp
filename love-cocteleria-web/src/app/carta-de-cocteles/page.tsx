import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Camera,
  CheckCircle2,
  Crown,
  Gift,
  MessageCircle,
  SlidersHorizontal,
  Sparkles,
} from "lucide-react";
import { CtaBanner } from "@/components/CtaBanner";
import { JsonLd } from "@/components/JsonLd";
import { RevealOnScroll } from "@/components/RevealOnScroll";
import { CARTA_COCKTAILS, CARTA_FEATURES } from "@/data/catalog";
import { PROVISIONAL_MEDIA } from "@/data/media";
import {
  buildWhatsAppUrl,
  RECOMMENDED_CTAS,
  SITE_CONFIG,
  WHATSAPP_MESSAGES,
} from "@/data/site";

export const metadata: Metadata = {
  title: {
    absolute: "Stand de Cócteles para Bodas y Eventos en Sevilla | Love Coctelería",
  },
  description:
    "Stand de cócteles para bodas y eventos en Sevilla. Cinco propuestas personalizables, Selfie Cocktail Bar, ronda loca de chupitos con botella de regalo y cóctel premium para anfitriones. Temporada 2027.",
  alternates: {
    canonical: "/carta-de-cocteles",
  },
  openGraph: {
    title: "Stand de Cócteles para Bodas y Eventos en Sevilla | Love Coctelería",
    description:
      "Sex on the Beach, San Francisco sin alcohol, Piña Colada, Mojito y Blue Lagoon en una experiencia diseñada para sorprender.",
    url: "/carta-de-cocteles",
    images: [
      {
        url: PROVISIONAL_MEDIA.cartaCocteles.src,
        width: PROVISIONAL_MEDIA.cartaCocteles.width,
        height: PROVISIONAL_MEDIA.cartaCocteles.height,
        alt: PROVISIONAL_MEDIA.cartaCocteles.alt,
      },
    ],
  },
};

const SPECIAL_MOMENTS = [
  {
    icon: SlidersHorizontal,
    title: "Carta personalizable con vosotros",
    text: "Adaptamos la selección de cócteles junto con el cliente para que encaje con el estilo de la boda o celebración y el perfil de vuestros invitados.",
  },
  {
    icon: Gift,
    title: "Ronda loca de chupitos con botella de regalo",
    text: "Un momento de máxima energía y complicidad en la fiesta para animar la pista y unir a amigos y familia en un brindis colectivo.",
  },
  {
    icon: Crown,
    title: "Cóctel premium para los anfitriones",
    text: "Preparamos un cóctel especial y decorado con mimo exclusivo para los novios o anfitriones de la celebración.",
  },
  {
    icon: Camera,
    title: "Selfie Cocktail Bar incluido",
    text: "Un espacio pensado para disfrutar, interactuar y llevarse fotografías vibrantes junto a nuestro stand de cócteles.",
  },
];

export default function CartaDeCoctelesPage() {
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Stand de Cócteles para Bodas y Eventos en Sevilla",
    serviceType: "Stand de coctelería variada y personalizable para bodas y eventos",
    provider: {
      "@type": "LocalBusiness",
      name: SITE_CONFIG.name,
      telephone: "+34 632 985 492",
    },
    areaServed: SITE_CONFIG.allProvinces,
    description:
      "Experiencia de coctelería variada con cinco propuestas personalizables, 2 horas de servicio continuo, Selfie Cocktail Bar, ronda loca de chupitos con botella de regalo y cóctel premium para los anfitriones.",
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
                Experiencia personalizable · Temporada 2027
              </div>

              <h1 className="mt-5 font-serif text-4xl font-semibold leading-[1.08] text-[#FAF7F2] sm:text-5xl lg:text-6xl">
                Stand de Cócteles para Bodas y Eventos en Sevilla
              </h1>

              <p className="mt-5 text-base leading-relaxed text-[#D6CEC2] sm:text-lg">
                Una experiencia diseñada para sorprender a los invitados y crear momentos
                especiales. Cinco propuestas emblemáticas, carta personalizable, ronda loca de
                chupitos con botella de regalo y un cóctel premium dedicado a los anfitriones.
              </p>

              <div className="mt-8 flex flex-col gap-3.5 sm:flex-row">
                <Link
                  href="/contacto"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#D4AF37] px-7 py-4 text-xs font-bold uppercase tracking-[0.12em] text-[#0B0B0C] transition-colors hover:bg-[#E7CB73]"
                >
                  Reservar temporada 2027
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <a
                  href={buildWhatsAppUrl(WHATSAPP_MESSAGES.cartaCocteles)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-[#D4AF37]/40 px-6 py-4 text-xs font-semibold uppercase tracking-[0.12em] text-[#FAF7F2] transition-colors hover:border-[#E7CB73] hover:text-[#E7CB73]"
                >
                  <MessageCircle className="h-4 w-4 text-[#E7CB73]" aria-hidden="true" />
                  Hablar por WhatsApp
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-[#D4AF37]/40 shadow-2xl">
                {/* FOTO PROVISIONAL [SLOT-04-CARTA-COCTELES] */}
                <Image
                  src={PROVISIONAL_MEDIA.cartaCocteles.src}
                  alt={PROVISIONAL_MEDIA.cartaCocteles.alt}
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

      {/* LAS 5 PROPUESTAS */}
      <section className="bg-[#FAF7F2] py-20 text-[#121214] sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <RevealOnScroll>
            <div className="mx-auto max-w-3xl text-center">
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#0F3D2E]">
                Cinco propuestas · Carta personalizable
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold sm:text-5xl">
                Sabores pensados para cada invitado
              </h2>
              <p className="mt-4 text-base text-[#544E46]">
                Desde propuestas afrutadas y cremosas hasta opciones refrescantes y{" "}
                <strong>sin alcohol</strong>, con la libertad de personalizar la carta junto con el
                cliente.
              </p>
            </div>

            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {CARTA_COCKTAILS.map((cocktail, index) => (
                <article
                  key={cocktail.name}
                  className="flex flex-col justify-between rounded-3xl border border-[#D4AF37]/35 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#D4AF37]"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-serif text-sm font-semibold text-[#A8862D]">
                        0{index + 1}
                      </span>
                      {cocktail.tag && (
                        <span className="rounded-full bg-[#0F3D2E]/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#0F3D2E]">
                          {cocktail.tag}
                        </span>
                      )}
                    </div>
                    <h3 className="mt-3 font-serif text-3xl font-semibold text-[#121214]">
                      {cocktail.name}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#544E46]">
                      {cocktail.description}
                    </p>
                  </div>
                  <div className="mt-5 flex flex-wrap gap-2 border-t border-[#F1EAE0] pt-4">
                    {cocktail.notes.map((note) => (
                      <span
                        key={note}
                        className="rounded-full bg-[#FAF7F2] px-3 py-1 text-xs font-medium text-[#464038]"
                      >
                        {note}
                      </span>
                    ))}
                  </div>
                </article>
              ))}

              {/* TARJETA PERSONALIZACIÓN */}
              <div className="flex flex-col justify-between rounded-3xl border border-[#D4AF37]/50 bg-[#0F3D2E] p-7 text-[#FAF7F2] shadow-lg">
                <div>
                  <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E7CB73]">
                    A tu medida
                  </span>
                  <h3 className="mt-3 font-serif text-3xl font-semibold">
                    Personaliza tu carta
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#E3DDD3]">
                    La carta podrá personalizarse con el cliente para reflejar vuestros gustos, la
                    temática de la celebración o los momentos clave del evento.
                  </p>
                </div>
                <div className="mt-6">
                  <Link
                    href="/contacto"
                    className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[#E7CB73] hover:text-[#FAF7F2]"
                  >
                    Cuéntanos tu idea
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </RevealOnScroll>
        </div>
      </section>

      {/* EXPERIENCIA DIFERENCIAL: ANFITRIONES + CHUPITOS + SELFIE BAR */}
      <section className="bg-[#0B0B0C] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <RevealOnScroll>
            <div className="grid items-center gap-12 lg:grid-cols-12">
              <div className="lg:col-span-6">
                <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-[#D4AF37]/40 shadow-2xl">
                  {/* FOTO PROVISIONAL [SLOT-06-ANFITRIONES-CHUPITOS] */}
                  <Image
                    src={PROVISIONAL_MEDIA.anfitrionesChupitos.src}
                    alt={PROVISIONAL_MEDIA.anfitrionesChupitos.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
              </div>

              <div className="lg:col-span-6">
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#D4AF37]">
                  Características del servicio
                </p>
                <h2 className="mt-2 font-serif text-3xl font-semibold text-[#FAF7F2] sm:text-5xl">
                  Más que una barra: momentos que se recuerdan
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-[#D6CEC2] sm:text-base">
                  Nuestra Carta de Cócteles está diseñada para sorprender a los invitados, romper el
                  ritmo tradicional de la fiesta y crear escenas de celebración inolvidables.
                </p>

                <ul className="mt-6 space-y-3.5">
                  {CARTA_FEATURES.map((feature) => (
                    <li key={feature} className="flex items-start gap-3">
                      <CheckCircle2
                        className="mt-0.5 h-5 w-5 shrink-0 text-[#D4AF37]"
                        aria-hidden="true"
                      />
                      <span className="text-sm text-[#FAF7F2] sm:text-base">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </RevealOnScroll>

          <RevealOnScroll delayMs={100}>
            <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {SPECIAL_MOMENTS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="rounded-2xl border border-[#D4AF37]/25 bg-[#141417] p-6"
                  >
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#0F3D2E] text-[#E7CB73]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="mt-4 font-serif text-xl font-semibold text-[#FAF7F2]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#D6CEC2]">{item.text}</p>
                  </div>
                );
              })}
            </div>
          </RevealOnScroll>

          <div className="mt-16">
            <RevealOnScroll>
              <CtaBanner
                eyebrow={RECOMMENDED_CTAS.surpriseGuests}
                title="Reserva tu Stand de Cócteles para 2027"
                description="¿Quieres personalizar la carta para tu boda o evento en Sevilla, Córdoba, Cádiz, Huelva, Granada o Málaga? Solicita tu presupuesto sin compromiso."
                whatsappMessage={WHATSAPP_MESSAGES.cartaCocteles}
              />
            </RevealOnScroll>
          </div>
        </div>
      </section>
    </>
  );
}
