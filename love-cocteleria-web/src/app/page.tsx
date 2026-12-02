import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Camera,
  CheckCircle2,
  GlassWater,
  MapPin,
  MessageCircle,
  Sparkles,
  Users,
} from "lucide-react";
import { CtaBanner } from "@/components/CtaBanner";
import { FaqAccordion } from "@/components/FaqAccordion";
import { JsonLd } from "@/components/JsonLd";
import { RevealOnScroll } from "@/components/RevealOnScroll";
import {
  CARTA_COCKTAILS,
  HOME_FAQS,
  MOJITO_VARIETIES,
} from "@/data/catalog";
import { PROVISIONAL_MEDIA } from "@/data/media";
import {
  buildWhatsAppUrl,
  RECOMMENDED_CTAS,
  SITE_CONFIG,
  WHATSAPP_MESSAGES,
} from "@/data/site";

export const metadata: Metadata = {
  title: {
    absolute: "Stands de Coctelería para Bodas y Eventos en Sevilla | Love Coctelería",
  },
  description:
    "Stands de coctelería para bodas y eventos en Sevilla. Descubre nuestro Mojito Bar, Carta de Cócteles personalizable y Selfie Cocktail Bar para la temporada 2027.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Stands de Coctelería para Bodas y Eventos en Sevilla | Love Coctelería",
    description:
      "No es solo servir, es provocar recuerdos. Stands de coctelería independientes que complementan la barra libre en Sevilla y Andalucía.",
    url: "/",
    images: [
      {
        url: PROVISIONAL_MEDIA.heroInicio.src,
        width: PROVISIONAL_MEDIA.heroInicio.width,
        height: PROVISIONAL_MEDIA.heroInicio.height,
        alt: PROVISIONAL_MEDIA.heroInicio.alt,
      },
    ],
  },
};

const DIFFERENTIALS = [
  {
    icon: Sparkles,
    title: "Estética visual y tropical",
    text: "Un stand cuidado al detalle que eleva la decoración del jardín, patio o salón y atrae todas las miradas.",
  },
  {
    icon: GlassWater,
    title: "Atractivo gastronómico",
    text: "Cócteles frescos, coloridos y con presentación cuidada que complementan la barra libre convencional.",
  },
  {
    icon: Users,
    title: "Punto de encuentro",
    text: "Un rincón dinámico pensado para reunir a los invitados, conversar y romper el hielo durante la celebración.",
  },
  {
    icon: Camera,
    title: "Entretenimiento y recuerdos",
    text: "Con Selfie Cocktail Bar incluido para que cada brindis se transforme en una fotografía memorable.",
  },
];

export default function HomePage() {
  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: SITE_CONFIG.name,
    description:
      "Servicio de stands de coctelería para bodas, celebraciones privadas y eventos corporativos en Sevilla y Andalucía.",
    url: SITE_CONFIG.siteUrl,
    telephone: "+34 632 985 492",
    slogan: SITE_CONFIG.motto,
    image: `${SITE_CONFIG.siteUrl}${PROVISIONAL_MEDIA.heroInicio.src}`,
    areaServed: SITE_CONFIG.allProvinces.map((province) => ({
      "@type": "AdministrativeArea",
      name: province,
    })),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Stands de Coctelería para Bodas y Eventos 2027",
      itemListElement: [
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Mojito Bar para Bodas y Eventos en Sevilla",
            url: `${SITE_CONFIG.siteUrl}/mojito-bar`,
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Stand de Carta de Cócteles para Bodas y Eventos en Sevilla",
            url: `${SITE_CONFIG.siteUrl}/carta-de-cocteles`,
          },
        },
      ],
    },
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: HOME_FAQS.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  return (
    <>
      <JsonLd data={[localBusinessSchema, faqSchema]} />

      {/* HERO PRINCIPAL */}
      <section className="relative flex min-h-[86vh] items-center overflow-hidden border-b border-[#D4AF37]/20">
        {/* FOTO PROVISIONAL [SLOT-01-HERO-INICIO] */}
        <Image
          src={PROVISIONAL_MEDIA.heroInicio.src}
          alt={PROVISIONAL_MEDIA.heroInicio.alt}
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#0B0B0C]/92 via-[#0B0B0C]/75 to-[#0B0B0C]/45"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#0B0B0C] via-transparent to-[#0B0B0C]/50"
        />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/45 bg-[#0F3D2E]/80 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#E7CB73] backdrop-blur-sm">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              Reservas abiertas · Temporada 2027
            </div>

            <h1 className="mt-6 font-serif text-4xl font-semibold leading-[1.08] tracking-tight text-[#FAF7F2] sm:text-5xl lg:text-6xl">
              Stands de Coctelería para Bodas y Eventos en Sevilla
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#EAE2D6] sm:text-lg">
              Creamos rincones de coctelería únicos para sorprender a tus invitados. Descubre
              nuestros Mojito Bar y Carta de Cócteles para bodas, celebraciones y eventos
              especiales.
            </p>

            <div className="mt-9 flex flex-col gap-4 sm:flex-row sm:items-center">
              <Link
                href="/contacto"
                className="inline-flex items-center justify-center gap-2.5 rounded-full bg-[#D4AF37] px-8 py-4 text-sm font-bold uppercase tracking-[0.12em] text-[#0B0B0C] shadow-[0_12px_32px_rgba(212,175,55,0.28)] transition-all duration-300 hover:scale-[1.02] hover:bg-[#E7CB73]"
              >
                QUIERO MI STAND DE COCTELERÍA
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>

              <a
                href={buildWhatsAppUrl(WHATSAPP_MESSAGES.general)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-[#FAF7F2]/35 bg-[#0B0B0C]/65 px-7 py-4 text-sm font-semibold text-[#FAF7F2] backdrop-blur-sm transition-all duration-300 hover:border-[#E7CB73] hover:text-[#E7CB73]"
              >
                <MessageCircle className="h-4 w-4 text-[#E7CB73]" aria-hidden="true" />
                Hablar por WhatsApp
              </a>
            </div>

            <p className="mt-8 font-serif text-lg italic text-[#E7CB73]">
              «{SITE_CONFIG.motto}» — {SITE_CONFIG.brandMessage}
            </p>
          </div>
        </div>
      </section>

      {/* 1. PRESENTACIÓN DE LOVE COCTELERÍA */}
      <section className="bg-[#FAF7F2] py-20 text-[#121214] sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <RevealOnScroll>
            <div className="grid items-center gap-12 lg:grid-cols-12">
              <div className="lg:col-span-6">
                <p className="text-xs font-bold uppercase tracking-[0.24em] text-[#0F3D2E]">
                  Presentación · {SITE_CONFIG.name}
                </p>
                <h2 className="mt-3 font-serif text-3xl font-semibold leading-tight text-[#121214] sm:text-5xl">
                  No es solo servir, es provocar recuerdos
                </h2>
                <p className="mt-5 text-base leading-relaxed text-[#464038] sm:text-lg">
                  En <strong>LOVE COCTELERÍA</strong> trabajamos bajo un lema que define cada
                  detalle de nuestro servicio:{" "}
                  <em className="font-serif text-xl text-[#0F3D2E]">
                    «{SITE_CONFIG.motto}»
                  </em>
                  .
                </p>
                <p className="mt-4 text-base leading-relaxed text-[#544E46]">
                  Diseñamos stands y corners de coctelería para bodas en Sevilla, celebraciones
                  privadas y eventos corporativos que buscan algo especial. Cuidamos la estética de
                  la barra, la frescura de las frutas y cítricos, la cristalería y la atención para
                  regalar a tus invitados un momento inolvidable.
                </p>
              </div>

              <div className="lg:col-span-6">
                <div className="rounded-3xl border border-[#D4AF37]/40 bg-[#0B0B0C] p-8 text-[#FAF7F2] shadow-xl sm:p-10">
                  <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#D4AF37]">
                    Nuestro concepto diferencial
                  </span>
                  <h3 className="mt-3 font-serif text-2xl font-semibold sm:text-3xl">
                    ¿Qué es un stand de coctelería y por qué complementa la barra libre?
                  </h3>
                  <p className="mt-4 text-sm leading-relaxed text-[#D6CEC2] sm:text-base">
                    <strong className="text-[#FAF7F2]">No somos una barra libre convencional.</strong>{" "}
                    Creamos espacios independientes de coctelería que complementan la barra libre y
                    aportan un elemento visual, gastronómico y de entretenimiento a las celebraciones.
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-[#D6CEC2] sm:text-base">
                    Nuestros stands se convierten en un auténtico punto de encuentro para los
                    invitados: un lugar donde disfrutar de cócteles preparados al momento,
                    interactuar, hacerse fotografías y vivir una experiencia diferente.
                  </p>
                  <div className="mt-6 flex flex-wrap gap-3">
                    <span className="rounded-full border border-[#D4AF37]/30 bg-[#0F3D2E]/60 px-4 py-1.5 text-xs font-medium text-[#E7CB73]">
                      Espacio independiente
                    </span>
                    <span className="rounded-full border border-[#D4AF37]/30 bg-[#0F3D2E]/60 px-4 py-1.5 text-xs font-medium text-[#E7CB73]">
                      Elemento visual y festivo
                    </span>
                    <span className="rounded-full border border-[#D4AF37]/30 bg-[#0F3D2E]/60 px-4 py-1.5 text-xs font-medium text-[#E7CB73]">
                      Experiencia para invitados
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </RevealOnScroll>

          {/* 2. PILARES DIFERENCIALES */}
          <RevealOnScroll delayMs={100}>
            <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {DIFFERENTIALS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="rounded-2xl border border-[#D4AF37]/30 bg-white/80 p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#D4AF37]"
                  >
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#0F3D2E] text-[#E7CB73]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="mt-4 font-serif text-xl font-semibold text-[#121214]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#544E46]">{item.text}</p>
                  </div>
                );
              })}
            </div>
          </RevealOnScroll>
        </div>
      </section>

      {/* 3. DOS GRANDES BLOQUES VISUALES DE SERVICIOS */}
      <section className="bg-tropical-glow bg-[#0B0B0C] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <RevealOnScroll>
            <div className="mx-auto max-w-3xl text-center">
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#D4AF37]">
                Nuestras experiencias 2027
              </p>
              <h2 className="mt-3 font-serif text-3xl font-semibold text-[#FAF7F2] sm:text-5xl">
                Dos stands diseñados para sorprender a tus invitados
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#D6CEC2] sm:text-base">
                Elige entre un stand especializado en mojitos o una carta variada personalizable.
                Ambos formatos incluyen 2 horas de servicio continuo y Selfie Cocktail Bar.
              </p>
            </div>
          </RevealOnScroll>

          <div className="mt-14 grid gap-8 lg:grid-cols-2">
            {/* BLOQUE 1: MOJITO BAR */}
            <RevealOnScroll>
              <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-[#D4AF37]/30 bg-[#141417] shadow-2xl transition-colors duration-300 hover:border-[#D4AF37]/70">
                <div className="relative aspect-[4/3] w-full overflow-hidden">
                  {/* FOTO PROVISIONAL [SLOT-02-MOJITO-VARIEDADES] */}
                  <Image
                    src={PROVISIONAL_MEDIA.mojitoVariedades.src}
                    alt={PROVISIONAL_MEDIA.mojitoVariedades.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#141417] via-transparent to-transparent" />
                  <span className="absolute left-5 top-5 rounded-full border border-[#D4AF37]/50 bg-[#0B0B0C]/80 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#E7CB73] backdrop-blur-sm">
                    Stand especializado
                  </span>
                </div>

                <div className="flex flex-1 flex-col justify-between p-7 sm:p-9">
                  <div>
                    <h3 className="font-serif text-3xl font-semibold text-[#FAF7F2] sm:text-4xl">
                      Mojito Bar
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#D6CEC2] sm:text-base">
                      Un stand de coctelería vibrante centrado en el rey de las fiestas, con
                      cuatro sabores irresistibles preparados al momento y una presentación llena de
                      color y frescura.
                    </p>

                    <ul className="mt-6 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                      {MOJITO_VARIETIES.map((m) => (
                        <li
                          key={m.name}
                          className="flex items-center gap-2 text-sm text-[#EAE2D6]"
                        >
                          <CheckCircle2
                            className="h-4 w-4 shrink-0 text-[#D4AF37]"
                            aria-hidden="true"
                          />
                          <span>{m.name}</span>
                        </li>
                      ))}
                    </ul>

                    <p className="mt-5 text-xs font-medium uppercase tracking-[0.14em] text-[#E7CB73]">
                      2 horas continuas · 4 variedades · Selfie Cocktail Bar incluido
                    </p>
                  </div>

                  <div className="mt-8 flex flex-wrap gap-3">
                    <Link
                      href="/mojito-bar"
                      className="inline-flex items-center gap-2 rounded-full bg-[#D4AF37] px-6 py-3 text-xs font-bold uppercase tracking-[0.12em] text-[#0B0B0C] transition-colors hover:bg-[#E7CB73]"
                    >
                      Descubrir Mojito Bar
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                    <a
                      href={buildWhatsAppUrl(WHATSAPP_MESSAGES.mojitoBar)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/35 px-5 py-3 text-xs font-semibold uppercase tracking-[0.1em] text-[#FAF7F2] transition-colors hover:border-[#E7CB73] hover:text-[#E7CB73]"
                    >
                      Consultar 2027
                    </a>
                  </div>
                </div>
              </article>
            </RevealOnScroll>

            {/* BLOQUE 2: CARTA DE CÓCTELES */}
            <RevealOnScroll delayMs={120}>
              <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-[#D4AF37]/30 bg-[#141417] shadow-2xl transition-colors duration-300 hover:border-[#D4AF37]/70">
                <div className="relative aspect-[4/3] w-full overflow-hidden">
                  {/* FOTO PROVISIONAL [SLOT-04-CARTA-COCTELES] */}
                  <Image
                    src={PROVISIONAL_MEDIA.cartaCocteles.src}
                    alt={PROVISIONAL_MEDIA.cartaCocteles.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#141417] via-transparent to-transparent" />
                  <span className="absolute left-5 top-5 rounded-full border border-[#D4AF37]/50 bg-[#0F3D2E]/85 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#E7CB73] backdrop-blur-sm">
                    Carta personalizable
                  </span>
                </div>

                <div className="flex flex-1 flex-col justify-between p-7 sm:p-9">
                  <div>
                    <h3 className="font-serif text-3xl font-semibold text-[#FAF7F2] sm:text-4xl">
                      Carta de Cócteles
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#D6CEC2] sm:text-base">
                      Cinco propuestas icónicas que pueden personalizarse con vosotros, acompañadas
                      de ronda loca de chupitos con botella de regalo y un cóctel premium para los
                      anfitriones.
                    </p>

                    <ul className="mt-6 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                      {CARTA_COCKTAILS.map((c) => (
                        <li
                          key={c.name}
                          className="flex items-center gap-2 text-sm text-[#EAE2D6]"
                        >
                          <CheckCircle2
                            className="h-4 w-4 shrink-0 text-[#D4AF37]"
                            aria-hidden="true"
                          />
                          <span>
                            {c.name}
                            {c.tag === "Sin alcohol" ? " (sin alcohol)" : ""}
                          </span>
                        </li>
                      ))}
                    </ul>

                    <p className="mt-5 text-xs font-medium uppercase tracking-[0.14em] text-[#E7CB73]">
                      2 horas continuas · Ronda de chupitos · Cóctel anfitriones
                    </p>
                  </div>

                  <div className="mt-8 flex flex-wrap gap-3">
                    <Link
                      href="/carta-de-cocteles"
                      className="inline-flex items-center gap-2 rounded-full bg-[#D4AF37] px-6 py-3 text-xs font-bold uppercase tracking-[0.12em] text-[#0B0B0C] transition-colors hover:bg-[#E7CB73]"
                    >
                      Ver Carta de Cócteles
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                    <a
                      href={buildWhatsAppUrl(WHATSAPP_MESSAGES.cartaCocteles)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/35 px-5 py-3 text-xs font-semibold uppercase tracking-[0.1em] text-[#FAF7F2] transition-colors hover:border-[#E7CB73] hover:text-[#E7CB73]"
                    >
                      Consultar 2027
                    </a>
                  </div>
                </div>
              </article>
            </RevealOnScroll>
          </div>
        </div>
      </section>

      {/* 4. SECCIÓN SELFIE COCKTAIL BAR */}
      <section className="border-y border-[#D4AF37]/20 bg-[#11261E] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <RevealOnScroll>
            <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
              <div className="lg:col-span-6">
                <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-[#D4AF37]/40 shadow-2xl">
                  {/* FOTO PROVISIONAL [SLOT-03-SELFIE-BAR] */}
                  <Image
                    src={PROVISIONAL_MEDIA.selfieCocktailBar.src}
                    alt={PROVISIONAL_MEDIA.selfieCocktailBar.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/40 bg-[#0B0B0C]/60 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#E7CB73]">
                  <Camera className="h-3.5 w-3.5" aria-hidden="true" />
                  Incluido en nuestras experiencias
                </div>
                <h2 className="mt-4 font-serif text-3xl font-semibold leading-tight text-[#FAF7F2] sm:text-5xl">
                  Selfie Cocktail Bar: un rincón creado para compartir recuerdos
                </h2>
                <p className="mt-5 text-base leading-relaxed text-[#E3DDD3]">
                  Cada stand de Love Coctelería está pensado para mucho más que servir bebidas.
                  Nuestro <strong>Selfie Cocktail Bar</strong> convierte la barra de cócteles en
                  un escenario luminoso, tropical y elegante donde tus invitados posan, brindan y
                  capturan momentos espontáneos de la fiesta.
                </p>
                <ul className="mt-6 space-y-3 text-sm text-[#FAF7F2] sm:text-base">
                  <li className="flex items-start gap-3">
                    <CheckCircle2
                      className="mt-0.5 h-5 w-5 shrink-0 text-[#E7CB73]"
                      aria-hidden="true"
                    />
                    <span>Ambientación cuidada con iluminación cálida y estética tropical.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2
                      className="mt-0.5 h-5 w-5 shrink-0 text-[#E7CB73]"
                      aria-hidden="true"
                    />
                    <span>Cócteles vibrantes y cristalería pensados para lucir en cada foto.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2
                      className="mt-0.5 h-5 w-5 shrink-0 text-[#E7CB73]"
                      aria-hidden="true"
                    />
                    <span>Incluido tanto en el Mojito Bar como en la Carta de Cócteles.</span>
                  </li>
                </ul>
                <div className="mt-8">
                  <a
                    href={buildWhatsAppUrl(WHATSAPP_MESSAGES.selfieBar)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-[#D4AF37] px-7 py-3.5 text-xs font-bold uppercase tracking-[0.12em] text-[#0B0B0C] transition-colors hover:bg-[#E7CB73]"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    {RECOMMENDED_CTAS.surpriseGuests}
                  </a>
                </div>
              </div>
            </div>
          </RevealOnScroll>
        </div>
      </section>

      {/* 5. SECCIÓN COBERTURA GEOGRÁFICA */}
      <section className="bg-[#FAF7F2] py-20 text-[#121214] sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <RevealOnScroll>
            <div className="grid items-center gap-10 lg:grid-cols-12">
              <div className="lg:col-span-6">
                <p className="text-xs font-bold uppercase tracking-[0.24em] text-[#0F3D2E]">
                  Cobertura geográfica
                </p>
                <h2 className="mt-3 font-serif text-3xl font-semibold leading-tight sm:text-5xl">
                  Sevilla es nuestra casa y viajamos por Andalucía
                </h2>
                <p className="mt-4 text-base leading-relaxed text-[#544E46]">
                  Llevamos nuestros stands de coctelería a haciendas, cortijos, fincas,
                  hoteles y espacios privados en <strong>{SITE_CONFIG.primaryMarket}</strong>, así
                  como a celebraciones especiales en las provincias andaluzas cercanas.
                </p>
                <div className="mt-7">
                  <Link
                    href="/contacto"
                    className="inline-flex items-center gap-2 rounded-full bg-[#0B0B0C] px-7 py-3.5 text-xs font-bold uppercase tracking-[0.12em] text-[#FAF7F2] transition-colors hover:bg-[#0F3D2E]"
                  >
                    {RECOMMENDED_CTAS.availability2027}
                    <ArrowRight className="h-4 w-4 text-[#E7CB73]" aria-hidden="true" />
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="rounded-3xl border border-[#D4AF37]/40 bg-white p-7 shadow-lg sm:p-9">
                  <div className="flex items-center gap-3 border-b border-[#EAE2D6] pb-4">
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#0F3D2E] text-[#E7CB73]">
                      <MapPin className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#0F3D2E]">
                        Mercado principal
                      </p>
                      <p className="font-serif text-2xl font-semibold text-[#121214]">
                        Sevilla y provincia
                      </p>
                    </div>
                  </div>

                  <p className="mt-5 text-xs font-bold uppercase tracking-[0.18em] text-[#544E46]">
                    Desplazamientos confirmados a:
                  </p>
                  <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3">
                    {SITE_CONFIG.otherProvinces.map((province) => (
                      <div
                        key={province}
                        className="flex items-center gap-2 rounded-xl border border-[#EAE2D6] bg-[#FAF7F2] px-4 py-3 text-sm font-semibold text-[#121214]"
                      >
                        <span className="h-2 w-2 rounded-full bg-[#D4AF37]" aria-hidden="true" />
                        {province}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </RevealOnScroll>
        </div>
      </section>

      {/* 6. PREGUNTAS FRECUENTES */}
      <section className="bg-[#0B0B0C] py-20 sm:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <RevealOnScroll>
            <div className="mb-12 text-center">
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#D4AF37]">
                Preguntas frecuentes
              </p>
              <h2 className="mt-3 font-serif text-3xl font-semibold text-[#FAF7F2] sm:text-5xl">
                Resolvemos tus dudas sobre nuestros stands
              </h2>
            </div>

            <FaqAccordion items={HOME_FAQS} />
          </RevealOnScroll>
        </div>
      </section>

      {/* 7. LLAMADAS A LA ACCIÓN PARA PRESUPUESTO 2027 */}
      <section className="bg-[#0B0B0C] pb-20 sm:pb-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <RevealOnScroll>
            <CtaBanner />
          </RevealOnScroll>
        </div>
      </section>
    </>
  );
}
