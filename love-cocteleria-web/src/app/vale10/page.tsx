import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  CalendarCheck2,
  CheckCircle2,
  MapPin,
  MessageCircle,
  Sparkles,
  Ticket,
} from "lucide-react";
import { FaqAccordion } from "@/components/FaqAccordion";
import { RevealOnScroll } from "@/components/RevealOnScroll";
import { CopyPhraseButton, Vale10Form } from "@/components/Vale10Form";
import { VALE10_KEY_PHRASE } from "@/data/vale10";
import type { FaqItem } from "@/data/catalog";
import { PROVISIONAL_MEDIA } from "@/data/media";
import { buildWhatsAppUrl, SITE_CONFIG } from "@/data/site";

const CAMPAIGN_VALIDITY = "01/01/2027–31/12/2027";

const VALE10_WHATSAPP_MESSAGE = `${VALE10_KEY_PHRASE}. Hola ${SITE_CONFIG.name}, tengo el vale promocional (/vale10) y quiero solicitar presupuesto con el 10 % de descuento para mi evento en 2027.`;

const VALE10_WHATSAPP_URL = buildWhatsAppUrl(VALE10_WHATSAPP_MESSAGE);

export const metadata: Metadata = {
  title: "Vale 10 % de Descuento en Coctelería y Bartender 2027",
  description:
    "Canjea tu vale promocional del 10 % de descuento en stands de coctelería, Mojito Bar, Carta de Cócteles y Selfie Cocktail Bar en Sevilla y Andalucía. Vigencia 01/01/2027–31/12/2027.",
  alternates: {
    canonical: "/vale10",
  },
  openGraph: {
    title: "Vale 10 % Dto. | Love Coctelería Sevilla 2027",
    description:
      "Vale promocional (no es dinero real): 10 % de descuento en tu próximo servicio de coctelería o bartender. Escribe con la frase «Mi evento se merece un bartender».",
    url: "/vale10",
  },
};

const STEPS = [
  {
    step: "01",
    title: "Elige tu fecha y formato",
    description:
      "Bodas, celebraciones privadas o eventos corporativos entre el 01/01/2027 y el 31/12/2027 en Sevilla o Andalucía.",
  },
  {
    step: "02",
    title: "Envía la frase clave",
    description:
      "Escríbenos por WhatsApp o rellena el formulario indicando «Mi evento se merece un bartender».",
  },
  {
    step: "03",
    title: "Aplicamos tu 10 % dto.",
    description:
      "Confirmamos disponibilidad para tu fecha y aplicamos el 10 % de descuento directo en tu presupuesto.",
  },
] as const;

const ELIGIBLE_SERVICES = [
  {
    title: "Mojito Bar",
    badge: "4 variedades + fruta fresca",
    description:
      "Stand especializado con Mojito Clásico, Fresa, Blue y Mango preparados al momento por nuestros bartenders.",
    media: PROVISIONAL_MEDIA.mojitoVariedades,
    href: "/mojito-bar",
  },
  {
    title: "Carta de Cócteles",
    badge: "5 propuestas + chupitos",
    description:
      "Selección personalizable de cócteles con y sin alcohol, cóctel especial para anfitriones y ronda loca de chupitos.",
    media: PROVISIONAL_MEDIA.cartaCocteles,
    href: "/carta-de-cocteles",
  },
  {
    title: "Selfie Cocktail Bar",
    badge: "Incluido en nuestros stands",
    description:
      "Corner iluminado y diseñado para que tus invitados brinden, compartan recuerdos y se lleven la foto del evento.",
    media: PROVISIONAL_MEDIA.selfieCocktailBar,
    href: "/#selfie-cocktail-bar",
  },
] as const;

const VALE10_FAQS: FaqItem[] = [
  {
    question: "¿Este vale con forma de billete es dinero real?",
    answer:
      "No. Se trata de un vale promocional que no es dinero real ni canjeable por efectivo. Da derecho a un 10 % de descuento directo al contratar tu próximo servicio de coctelería o bartender con Love Coctelería.",
  },
  {
    question: "¿Cómo activo el 10 % de descuento?",
    answer:
      "Solo tienes que escribirnos por WhatsApp al +34 632 985 492 o completar el formulario de esta página incluyendo la frase clave «Mi evento se merece un bartender» antes de cerrar tu reserva.",
  },
  {
    question: "¿Qué vigencia y zona de cobertura tiene la promoción?",
    answer:
      "La campaña es válida del 01/01/2027 al 31/12/2027, sujeta a disponibilidad de fecha. Trabajamos en Sevilla y provincia, con desplazamientos a Córdoba, Cádiz, Huelva, Granada y Málaga.",
  },
  {
    question: "¿Se puede acumular con otras promociones?",
    answer:
      "No, el vale del 10 % es de un único uso por evento y no es acumulable con otras ofertas o descuentos vigentes.",
  },
];

function InstagramIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-4 w-4 shrink-0 text-[#D4AF37]"
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

export default function Vale10Page() {
  return (
    <div className="bg-[#0B0B0C] text-[#FAF7F2]">
      {/* HERO — Comprensión en < 5 segundos */}
      <section className="relative overflow-hidden border-b border-[#D4AF37]/20 bg-tropical-glow">
        <div className="absolute inset-0 opacity-20">
          <Image
            src={PROVISIONAL_MEDIA.heroInicio.src}
            alt={PROVISIONAL_MEDIA.heroInicio.alt}
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0B0B0C]/80 via-[#0B0B0C]/85 to-[#0B0B0C]" />
        </div>

        <div className="relative mx-auto max-w-6xl px-4 pb-16 pt-10 sm:px-6 sm:pb-20 sm:pt-14 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            {/* Columna izquierda: Mensaje principal + CTAs */}
            <div className="lg:col-span-7">
              <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-[#D4AF37]/50 bg-[#0F3D2E]/75 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#E7CB73]">
                <Ticket className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Campaña {CAMPAIGN_VALIDITY}</span>
              </div>

              <h1 className="mt-5 font-serif text-4xl font-bold leading-[1.06] tracking-tight text-[#FAF7F2] sm:text-5xl lg:text-6xl">
                Tienes un{" "}
                <span className="text-[#E7CB73]">10&nbsp;% de descuento</span> en
                tu próximo servicio de coctelería
              </h1>

              <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#EAE2D6] sm:text-lg">
                Has recibido nuestro vale con forma de billete.{" "}
                <strong className="font-semibold text-[#FAF7F2]">
                  Vale promocional. No es dinero real.
                </strong>{" "}
                Canjéalo en stands de coctelería, Mojito Bar, Carta de Cócteles
                o Selfie Cocktail Bar para bodas, celebraciones privadas y
                eventos corporativos en Sevilla y Andalucía.
              </p>

              {/* Caja de frase clave */}
              <div className="mt-6 rounded-2xl border border-[#D4AF37]/45 bg-[#141417]/90 p-5 shadow-xl">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#D4AF37]">
                  Indica esta frase clave al escribirnos:
                </p>
                <div className="mt-2 flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
                  <p className="font-serif text-2xl font-bold italic text-[#FAF7F2] sm:text-3xl">
                    “{VALE10_KEY_PHRASE}”
                  </p>
                  <CopyPhraseButton />
                </div>
              </div>

              {/* CTAs inmediatos */}
              <div className="mt-7 flex flex-col gap-3.5 sm:flex-row sm:items-center">
                <a
                  href={VALE10_WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 rounded-full bg-[#D4AF37] px-7 py-4 text-sm font-bold uppercase tracking-[0.12em] text-[#0B0B0C] shadow-lg shadow-[#D4AF37]/25 transition-all duration-300 hover:bg-[#E7CB73] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E7CB73]"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  Canjear por WhatsApp ahora
                </a>

                <a
                  href="#canjear"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-[#D4AF37]/60 bg-[#0F3D2E]/70 px-7 py-4 text-sm font-semibold uppercase tracking-[0.12em] text-[#FAF7F2] transition-colors hover:border-[#E7CB73] hover:bg-[#165B44] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37]"
                >
                  Rellenar formulario
                </a>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-[#D6CEC2]">
                <span className="inline-flex items-center gap-1.5">
                  <CalendarCheck2 className="h-4 w-4 text-[#D4AF37]" aria-hidden="true" />
                  Vigencia: {CAMPAIGN_VALIDITY}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-4 w-4 text-[#D4AF37]" aria-hidden="true" />
                  Sevilla, Córdoba, Cádiz, Huelva, Granada y Málaga
                </span>
              </div>
            </div>

            {/* Columna derecha: Tarjeta visual tipo billete / vale */}
            <div className="lg:col-span-5">
              <div className="relative rounded-3xl border-2 border-dashed border-[#D4AF37]/70 bg-gradient-to-br from-[#0F3D2E] via-[#102A21] to-[#0B0B0C] p-6 shadow-2xl sm:p-8">
                <div className="flex items-center justify-between border-b border-[#D4AF37]/30 pb-4">
                  <span className="inline-flex items-center gap-2 font-serif text-lg font-bold tracking-[0.14em] text-[#FAF7F2]">
                    <Sparkles className="h-4 w-4 text-[#E7CB73]" aria-hidden="true" />
                    {SITE_CONFIG.name}
                  </span>
                  <span className="rounded-md border border-[#D4AF37]/50 bg-[#0B0B0C]/60 px-2.5 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-[#E7CB73]">
                    VALE10
                  </span>
                </div>

                <div className="py-7 text-center">
                  <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#E7CB73]">
                    Vale Promocional
                  </p>
                  <p className="mt-2 font-serif text-6xl font-bold tracking-tight text-[#FAF7F2] sm:text-7xl">
                    10<span className="text-[#E7CB73]">%</span>
                  </p>
                  <p className="mt-1 text-sm font-semibold uppercase tracking-[0.18em] text-[#D6CEC2]">
                    Descuento en Coctelería o Bartender
                  </p>
                </div>

                <div className="space-y-2.5 border-t border-[#D4AF37]/30 pt-4 text-xs text-[#EAE2D6]">
                  <p className="flex items-center justify-between gap-2">
                    <span className="text-[#D6CEC2]">Vigencia:</span>
                    <strong className="font-semibold text-[#FAF7F2]">{CAMPAIGN_VALIDITY}</strong>
                  </p>
                  <p className="flex items-center justify-between gap-2">
                    <span className="text-[#D6CEC2]">WhatsApp directo:</span>
                    <strong className="font-semibold text-[#E7CB73]">{SITE_CONFIG.phoneDisplay}</strong>
                  </p>
                  <p className="rounded-xl bg-[#0B0B0C]/70 px-3 py-2 text-center font-medium text-[#E7CB73]">
                    Vale promocional. No es dinero real.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CÓMO CANJEAR EN 3 PASOS */}
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <RevealOnScroll>
          <div className="text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#D4AF37]">
              Así de sencillo
            </p>
            <h2 className="mt-2 font-serif text-3xl font-bold text-[#FAF7F2] sm:text-4xl">
              Canjea tu vale en menos de un minuto
            </h2>
          </div>
        </RevealOnScroll>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {STEPS.map((item, idx) => (
            <RevealOnScroll key={item.step} delayMs={idx * 90}>
              <article className="h-full rounded-2xl border border-[#D4AF37]/25 bg-[#141417] p-6">
                <span className="font-serif text-3xl font-bold text-[#E7CB73]">
                  {item.step}
                </span>
                <h3 className="mt-3 font-serif text-2xl font-semibold text-[#FAF7F2]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#D6CEC2]">
                  {item.description}
                </p>
              </article>
            </RevealOnScroll>
          ))}
        </div>
      </section>

      {/* SERVICIOS ELEGIBLES */}
      <section className="border-y border-[#D4AF37]/15 bg-[#111114] py-14 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <RevealOnScroll>
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#D4AF37]">
                  Experiencias incluidas
                </p>
                <h2 className="mt-2 font-serif text-3xl font-bold text-[#FAF7F2] sm:text-4xl">
                  ¿Dónde puedes aplicar tu 10 % de descuento?
                </h2>
              </div>
              <p className="max-w-md text-sm text-[#D6CEC2]">
                Stands independientes con cristalería, fruta fresca, bartenders
                profesionales e iluminación para bodas, fiestas y empresas.
              </p>
            </div>
          </RevealOnScroll>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {ELIGIBLE_SERVICES.map((service, idx) => (
              <RevealOnScroll key={service.title} delayMs={idx * 90}>
                <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-[#D4AF37]/25 bg-[#141417]">
                  <div className="relative aspect-[4/3] w-full overflow-hidden">
                    <Image
                      src={service.media.src}
                      alt={service.media.alt}
                      width={service.media.width}
                      height={service.media.height}
                      loading="lazy"
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#E7CB73]">
                      {service.badge}
                    </span>
                    <h3 className="mt-1.5 font-serif text-2xl font-bold text-[#FAF7F2]">
                      {service.title}
                    </h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-[#D6CEC2]">
                      {service.description}
                    </p>
                    <Link
                      href={service.href}
                      className="mt-4 inline-flex items-center text-xs font-semibold uppercase tracking-[0.14em] text-[#E7CB73] transition-colors hover:text-[#FAF7F2] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37]"
                    >
                      Ver detalles del servicio →
                    </Link>
                  </div>
                </article>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* FORMULARIO DE CANJE + CANALES DIRECTOS */}
      <section
        id="canjear"
        className="mx-auto max-w-6xl scroll-mt-24 px-4 py-14 sm:px-6 sm:py-20 lg:px-8"
      >
        <div className="grid items-start gap-10 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#D4AF37]">
              Reserva con descuento
            </p>
            <h2 className="font-serif text-3xl font-bold leading-tight text-[#FAF7F2] sm:text-4xl">
              Cuéntanos tu evento y bloquea tu 10 %
            </h2>
            <p className="text-sm leading-relaxed text-[#D6CEC2] sm:text-base">
              Completa el formulario y se abrirá WhatsApp con todos tus datos y
              la frase clave{" "}
              <strong className="text-[#FAF7F2]">«{VALE10_KEY_PHRASE}»</strong>{" "}
              para que te enviemos presupuesto personalizado sin compromiso.
            </p>

            <ul className="space-y-3 text-sm text-[#EAE2D6]">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#D4AF37]" aria-hidden="true" />
                <span>
                  Base en <strong>{SITE_CONFIG.primaryMarket}</strong> y desplazamientos a{" "}
                  {SITE_CONFIG.otherProvinces.join(", ")}.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#D4AF37]" aria-hidden="true" />
                <span>
                  Válido del <strong>{CAMPAIGN_VALIDITY}</strong> (sujeto a disponibilidad).
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#D4AF37]" aria-hidden="true" />
                <span>
                  Vale promocional. No es dinero real ni acumulable a otras ofertas.
                </span>
              </li>
            </ul>

            <div className="rounded-2xl border border-[#D4AF37]/25 bg-[#141417] p-5">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#D4AF37]">
                Contacto directo y redes
              </p>
              <div className="mt-4 flex flex-col gap-3 text-sm">
                <a
                  href={VALE10_WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 font-semibold text-[#E7CB73] transition-colors hover:text-[#FAF7F2] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37]"
                >
                  <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                  WhatsApp directo: {SITE_CONFIG.phoneDisplay}
                </a>
                <a
                  href="https://instagram.com/love_cocteleria"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 text-[#D6CEC2] transition-colors hover:text-[#E7CB73] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37]"
                >
                  <InstagramIcon />
                  Instagram coctelería: @love_cocteleria
                </a>
                <a
                  href="https://instagram.com/rubendecoled"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 text-[#D6CEC2] transition-colors hover:text-[#E7CB73] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37]"
                >
                  <InstagramIcon />
                  Instagram principal: @rubendecoled
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <Vale10Form />
          </div>
        </div>
      </section>

      {/* FAQ Y CONDICIONES */}
      <section className="border-t border-[#D4AF37]/20 bg-[#0E0E10] py-14 sm:py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#D4AF37]">
              Condiciones del vale
            </p>
            <h2 className="mt-2 font-serif text-3xl font-bold text-[#FAF7F2] sm:text-4xl">
              Preguntas frecuentes sobre /vale10
            </h2>
          </div>

          <FaqAccordion items={VALE10_FAQS} />
        </div>
      </section>
    </div>
  );
}