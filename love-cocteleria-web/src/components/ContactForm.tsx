"use client";

import { useState, type FormEvent } from "react";
import { Check, Copy, Info, MessageCircle, Send } from "lucide-react";
import { buildWhatsAppUrl, SITE_CONFIG } from "@/data/site";

interface FormState {
  name: string;
  phone: string;
  email: string;
  eventType: string;
  date: string;
  location: string;
  guests: string;
  service: string;
  message: string;
}

const INITIAL_STATE: FormState = {
  name: "",
  phone: "",
  email: "",
  eventType: "Boda",
  date: "",
  location: "",
  guests: "",
  service: "Mojito Bar",
  message: "",
};

const EVENT_TYPES = [
  "Boda",
  "Evento privado / Cumpleaños",
  "Evento corporativo",
  "Comunión o celebración familiar",
  "Otro evento",
];

const SERVICES = [
  "Mojito Bar (4 variedades + Selfie Cocktail Bar)",
  "Carta de Cócteles (5 propuestas + chupitos + cóctel anfitriones)",
  "Ambos / Quiero asesoramiento personalizado",
];

export function ContactForm() {
  const [form, setForm] = useState<FormState>(INITIAL_STATE);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [preparedText, setPreparedText] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  function validate(): boolean {
    const nextErrors: Partial<Record<keyof FormState, string>> = {};
    if (!form.name.trim()) nextErrors.name = "Indícanos tu nombre.";
    if (!form.phone.trim()) nextErrors.phone = "Necesitamos un teléfono de contacto.";
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = "Introduce un correo electrónico válido.";
    }
    if (!form.date.trim()) nextErrors.date = "Selecciona la fecha aproximada o prevista.";
    if (!form.location.trim()) nextErrors.location = "Indícanos la localidad del evento.";
    if (!form.guests.trim()) nextErrors.guests = "Indica un número aproximado de invitados.";

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  }

  function formatBudgetMessage(): string {
    const lines = [
      `Hola *${SITE_CONFIG.name}*, quiero solicitar presupuesto sin compromiso para 2027:`,
      "",
      `• *Nombre:* ${form.name.trim()}`,
      `• *Teléfono:* ${form.phone.trim()}`,
      `• *Email:* ${form.email.trim()}`,
      `• *Tipo de evento:* ${form.eventType}`,
      `• *Fecha:* ${form.date}`,
      `• *Localidad:* ${form.location.trim()}`,
      `• *Invitados aprox.:* ${form.guests.trim()}`,
      `• *Servicio de interés:* ${form.service}`,
    ];

    if (form.message.trim()) {
      lines.push(`• *Mensaje adicional:* ${form.message.trim()}`);
    }

    return lines.join("\n");
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!validate()) return;

    const text = formatBudgetMessage();
    setPreparedText(text);
    setCopied(false);

    // Abrir WhatsApp directamente tras preparar el mensaje (el usuario confirma el envío en WhatsApp)
    const waUrl = buildWhatsAppUrl(text);
    window.open(waUrl, "_blank", "noopener,noreferrer");
  }

  async function handleCopy() {
    if (!preparedText) return;
    try {
      await navigator.clipboard.writeText(preparedText);
      setCopied(true);
      setTimeout(() => setCopied(false), 3000);
    } catch {
      setCopied(false);
    }
  }

  function updateField<K extends keyof FormState>(field: K, value: FormState[K]) {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  }

  return (
    <div className="rounded-3xl border border-[#D4AF37]/30 bg-[#141417] p-6 shadow-2xl sm:p-10">
      <div className="mb-8">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#D4AF37]">
          Solicitud de presupuesto 2027
        </p>
        <h2 className="mt-2 font-serif text-3xl font-semibold text-[#FAF7F2] sm:text-4xl">
          Cuéntanos cómo será tu celebración
        </h2>
        <p className="mt-2 text-sm text-[#D6CEC2]">
          Completa los datos de tu evento y prepararemos tu solicitud lista para enviarla
          directamente por WhatsApp al{" "}
          <span className="font-semibold text-[#E7CB73]">{SITE_CONFIG.phoneDisplay}</span>.
        </p>
      </div>

      <form onSubmit={handleSubmit} noValidate className="space-y-5">
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="name" className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#EAE2D6]">
              Nombre *
            </label>
            <input
              id="name"
              name="name"
              type="text"
              value={form.name}
              onChange={(e) => updateField("name", e.target.value)}
              placeholder="Ej. Laura y Javier"
              className="w-full rounded-xl border border-[#D4AF37]/25 bg-[#0B0B0C] px-4 py-3 text-sm text-[#FAF7F2] placeholder-[#7C756B] focus:border-[#D4AF37] focus:outline-none"
            />
            {errors.name && <p className="mt-1 text-xs text-[#F28B82]">{errors.name}</p>}
          </div>

          <div>
            <label htmlFor="phone" className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#EAE2D6]">
              Teléfono *
            </label>
            <input
              id="phone"
              name="phone"
              type="tel"
              value={form.phone}
              onChange={(e) => updateField("phone", e.target.value)}
              placeholder="Ej. 600 000 000"
              className="w-full rounded-xl border border-[#D4AF37]/25 bg-[#0B0B0C] px-4 py-3 text-sm text-[#FAF7F2] placeholder-[#7C756B] focus:border-[#D4AF37] focus:outline-none"
            />
            {errors.phone && <p className="mt-1 text-xs text-[#F28B82]">{errors.phone}</p>}
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="email" className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#EAE2D6]">
              Correo electrónico *
            </label>
            <input
              id="email"
              name="email"
              type="email"
              value={form.email}
              onChange={(e) => updateField("email", e.target.value)}
              placeholder="tucorreo@ejemplo.com"
              className="w-full rounded-xl border border-[#D4AF37]/25 bg-[#0B0B0C] px-4 py-3 text-sm text-[#FAF7F2] placeholder-[#7C756B] focus:border-[#D4AF37] focus:outline-none"
            />
            {errors.email && <p className="mt-1 text-xs text-[#F28B82]">{errors.email}</p>}
          </div>

          <div>
            <label htmlFor="eventType" className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#EAE2D6]">
              Tipo de evento *
            </label>
            <select
              id="eventType"
              name="eventType"
              value={form.eventType}
              onChange={(e) => updateField("eventType", e.target.value)}
              className="w-full rounded-xl border border-[#D4AF37]/25 bg-[#0B0B0C] px-4 py-3 text-sm text-[#FAF7F2] focus:border-[#D4AF37] focus:outline-none"
            >
              {EVENT_TYPES.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-3">
          <div>
            <label htmlFor="date" className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#EAE2D6]">
              Fecha *
            </label>
            <input
              id="date"
              name="date"
              type="date"
              value={form.date}
              onChange={(e) => updateField("date", e.target.value)}
              className="w-full rounded-xl border border-[#D4AF37]/25 bg-[#0B0B0C] px-4 py-3 text-sm text-[#FAF7F2] [color-scheme:dark] focus:border-[#D4AF37] focus:outline-none"
            />
            {errors.date && <p className="mt-1 text-xs text-[#F28B82]">{errors.date}</p>}
          </div>

          <div>
            <label htmlFor="location" className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#EAE2D6]">
              Localidad *
            </label>
            <input
              id="location"
              name="location"
              type="text"
              value={form.location}
              onChange={(e) => updateField("location", e.target.value)}
              placeholder="Ej. Sevilla, Dos Hermanas, Córdoba..."
              className="w-full rounded-xl border border-[#D4AF37]/25 bg-[#0B0B0C] px-4 py-3 text-sm text-[#FAF7F2] placeholder-[#7C756B] focus:border-[#D4AF37] focus:outline-none"
            />
            {errors.location && <p className="mt-1 text-xs text-[#F28B82]">{errors.location}</p>}
          </div>

          <div>
            <label htmlFor="guests" className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#EAE2D6]">
              Invitados aprox. *
            </label>
            <input
              id="guests"
              name="guests"
              type="text"
              value={form.guests}
              onChange={(e) => updateField("guests", e.target.value)}
              placeholder="Ej. 150 personas"
              className="w-full rounded-xl border border-[#D4AF37]/25 bg-[#0B0B0C] px-4 py-3 text-sm text-[#FAF7F2] placeholder-[#7C756B] focus:border-[#D4AF37] focus:outline-none"
            />
            {errors.guests && <p className="mt-1 text-xs text-[#F28B82]">{errors.guests}</p>}
          </div>
        </div>

        <div>
          <label htmlFor="service" className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#EAE2D6]">
            Servicio que interesa *
          </label>
          <select
            id="service"
            name="service"
            value={form.service}
            onChange={(e) => updateField("service", e.target.value)}
            className="w-full rounded-xl border border-[#D4AF37]/25 bg-[#0B0B0C] px-4 py-3 text-sm text-[#FAF7F2] focus:border-[#D4AF37] focus:outline-none"
          >
            {SERVICES.map((svc) => (
              <option key={svc} value={svc}>
                {svc}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="message" className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#EAE2D6]">
            Mensaje adicional
          </label>
          <textarea
            id="message"
            name="message"
            rows={4}
            value={form.message}
            onChange={(e) => updateField("message", e.target.value)}
            placeholder="Cuéntanos si prefieres el stand en el cóctel de bienvenida, durante la barra libre, personalización de carta o cualquier detalle de tu celebración..."
            className="w-full rounded-xl border border-[#D4AF37]/25 bg-[#0B0B0C] px-4 py-3 text-sm text-[#FAF7F2] placeholder-[#7C756B] focus:border-[#D4AF37] focus:outline-none"
          />
        </div>

        <button
          type="submit"
          className="inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-[#D4AF37] px-7 py-4 text-sm font-bold uppercase tracking-[0.12em] text-[#0B0B0C] transition-all duration-300 hover:bg-[#E7CB73]"
        >
          <Send className="h-4 w-4" aria-hidden="true" />
          Preparar solicitud y abrir WhatsApp
        </button>

        <div className="flex items-start gap-3 rounded-2xl border border-[#D4AF37]/20 bg-[#0B0B0C]/70 p-4 text-xs leading-relaxed text-[#D6CEC2]">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#D4AF37]" aria-hidden="true" />
          <p>
            <strong className="text-[#FAF7F2]">Aviso transparente sobre el envío:</strong> esta web
            aún no dispone de servidor de correo ni base de datos propia, por lo que tus datos{" "}
            <strong>no se envían automáticamente en segundo plano</strong>. Al pulsar el botón,
            generamos el mensaje estructurado y abrimos tu aplicación de WhatsApp para que confirmes
            el envío directamente al {SITE_CONFIG.phoneDisplay}.
          </p>
        </div>
      </form>

      {preparedText && (
        <div
          role="region"
          aria-live="polite"
          className="mt-8 rounded-2xl border border-[#1C6E52] bg-[#0F3D2E]/35 p-5 sm:p-6"
        >
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#E7CB73]">
                Mensaje preparado para WhatsApp
              </p>
              <p className="mt-1 text-sm text-[#FAF7F2]">
                Si WhatsApp no se ha abierto automáticamente, pulsa el botón o copia el texto:
              </p>
            </div>
          </div>

          <pre className="mt-4 whitespace-pre-wrap rounded-xl border border-[#D4AF37]/20 bg-[#0B0B0C]/90 p-4 font-sans text-xs leading-relaxed text-[#EAE2D6]">
            {preparedText}
          </pre>

          <div className="mt-4 flex flex-col gap-3 sm:flex-row">
            <a
              href={buildWhatsAppUrl(preparedText)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#1C6E52] px-6 py-3 text-xs font-bold uppercase tracking-[0.12em] text-[#FAF7F2] transition-colors hover:bg-[#165740]"
            >
              <MessageCircle className="h-4 w-4 text-[#E7CB73]" aria-hidden="true" />
              Enviar ahora por WhatsApp
            </a>
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-[#D4AF37]/40 px-5 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-[#FAF7F2] transition-colors hover:border-[#D4AF37] hover:text-[#E7CB73]"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4 text-[#E7CB73]" aria-hidden="true" />
                  Texto copiado
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4 text-[#D4AF37]" aria-hidden="true" />
                  Copiar mensaje
                </>
              )}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
