"use client";

import { useState, type FormEvent } from "react";
import { Check, Copy, MessageCircle, Send, Ticket } from "lucide-react";
import { buildWhatsAppUrl, SITE_CONFIG } from "@/data/site";
import { VALE10_KEY_PHRASE } from "@/data/vale10";

interface CopyPhraseButtonProps {
  className?: string;
}

export function CopyPhraseButton({ className = "" }: CopyPhraseButtonProps) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(VALE10_KEY_PHRASE);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label={`Copiar frase clave: ${VALE10_KEY_PHRASE}`}
      className={`inline-flex items-center justify-center gap-2 rounded-full border border-[#D4AF37]/60 bg-[#0B0B0C]/80 px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#E7CB73] transition-colors hover:border-[#E7CB73] hover:bg-[#141417] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37] ${className}`}
    >
      {copied ? (
        <>
          <Check className="h-3.5 w-3.5 text-[#4ADE80]" aria-hidden="true" />
          Frase copiada
        </>
      ) : (
        <>
          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
          Copiar frase clave
        </>
      )}
    </button>
  );
}

interface Vale10FormState {
  name: string;
  phone: string;
  eventType: string;
  date: string;
  location: string;
  guests: string;
  service: string;
  notes: string;
}

const INITIAL_STATE: Vale10FormState = {
  name: "",
  phone: "",
  eventType: "Boda",
  date: "",
  location: "",
  guests: "",
  service: "Mojito Bar",
  notes: "",
};

const EVENT_TYPES = [
  "Boda",
  "Celebración privada / Cumpleaños",
  "Evento corporativo",
  "Otro evento",
] as const;

const SERVICES = [
  "Mojito Bar",
  "Carta de Cócteles",
  "Stand con Selfie Cocktail Bar",
  "Quiero asesoramiento personalizado",
] as const;

export function Vale10Form() {
  const [form, setForm] = useState<Vale10FormState>(INITIAL_STATE);
  const [errors, setErrors] = useState<Partial<Record<keyof Vale10FormState, string>>>({});
  const [preparedText, setPreparedText] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  function validate(): boolean {
    const nextErrors: Partial<Record<keyof Vale10FormState, string>> = {};
    if (!form.name.trim()) nextErrors.name = "Indícanos tu nombre.";
    if (!form.phone.trim()) nextErrors.phone = "Necesitamos tu teléfono o WhatsApp.";
    if (!form.date.trim()) nextErrors.date = "Indica la fecha prevista en 2027.";
    if (!form.location.trim()) nextErrors.location = "Indica la localidad o provincia.";
    if (!form.guests.trim()) nextErrors.guests = "Indica un número aproximado de invitados.";

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  }

  function formatWhatsAppMessage(): string {
    const lines = [
      VALE10_KEY_PHRASE,
      "",
      `Hola *${SITE_CONFIG.name}*, quiero canjear mi *vale promocional del 10 % de descuento* (/vale10 · vigencia 01/01/2027–31/12/2027):`,
      "",
      `• *Nombre:* ${form.name.trim()}`,
      `• *Teléfono:* ${form.phone.trim()}`,
      `• *Tipo de evento:* ${form.eventType}`,
      `• *Fecha prevista:* ${form.date}`,
      `• *Localidad / Provincia:* ${form.location.trim()}`,
      `• *Invitados aprox.:* ${form.guests.trim()}`,
      `• *Servicio de interés:* ${form.service}`,
    ];

    if (form.notes.trim()) {
      lines.push(`• *Detalles adicionales:* ${form.notes.trim()}`);
    }

    return lines.join("\n");
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!validate()) return;

    const text = formatWhatsAppMessage();
    setPreparedText(text);
    setCopied(false);

    const waUrl = buildWhatsAppUrl(text);
    window.open(waUrl, "_blank", "noopener,noreferrer");
  }

  async function handleCopyMessage() {
    if (!preparedText) return;
    try {
      await navigator.clipboard.writeText(preparedText);
      setCopied(true);
      setTimeout(() => setCopied(false), 3000);
    } catch {
      setCopied(false);
    }
  }

  function updateField<K extends keyof Vale10FormState>(field: K, value: Vale10FormState[K]) {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  }

  const inputBase =
    "mt-1.5 w-full rounded-xl border border-[#D4AF37]/30 bg-[#0B0B0C] px-4 py-3 text-sm text-[#FAF7F2] placeholder:text-[#8E867B] transition-colors focus:border-[#E7CB73] focus:outline-none focus:ring-2 focus:ring-[#D4AF37]/30";

  return (
    <div className="rounded-3xl border border-[#D4AF37]/35 bg-[#141417] p-6 shadow-2xl sm:p-8 lg:p-10">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-[#D4AF37]/20 pb-5">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E7CB73]">
            Canje directo · 10 % de descuento
          </p>
          <h3 className="mt-1 font-serif text-2xl font-bold text-[#FAF7F2] sm:text-3xl">
            Solicita tu presupuesto con el vale aplicado
          </h3>
        </div>
        <span className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/40 bg-[#0F3D2E]/70 px-3.5 py-1.5 text-xs font-medium text-[#E7CB73]">
          <Ticket className="h-3.5 w-3.5" aria-hidden="true" />
          01/01/2027 – 31/12/2027
        </span>
      </div>

      <div className="mb-6 rounded-2xl border border-dashed border-[#D4AF37]/50 bg-[#0F3D2E]/30 px-4 py-3.5 text-sm text-[#EAE2D6]">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#E7CB73]">
          Frase clave incluida automáticamente
        </p>
        <p className="mt-1 font-serif text-lg font-semibold italic text-[#FAF7F2]">
          «{VALE10_KEY_PHRASE}»
        </p>
      </div>

      <form onSubmit={handleSubmit} noValidate className="space-y-5">
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="vale10-name" className="block text-sm font-medium text-[#FAF7F2]">
              Nombre y apellidos <span className="text-[#E7CB73]">*</span>
            </label>
            <input
              id="vale10-name"
              name="name"
              type="text"
              autoComplete="name"
              required
              value={form.name}
              onChange={(e) => updateField("name", e.target.value)}
              placeholder="Ej. Laura Martínez"
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? "vale10-name-error" : undefined}
              className={inputBase}
            />
            {errors.name && (
              <p id="vale10-name-error" role="alert" className="mt-1.5 text-xs text-[#FCA5A5]">
                {errors.name}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="vale10-phone" className="block text-sm font-medium text-[#FAF7F2]">
              Teléfono / WhatsApp <span className="text-[#E7CB73]">*</span>
            </label>
            <input
              id="vale10-phone"
              name="phone"
              type="tel"
              autoComplete="tel"
              required
              value={form.phone}
              onChange={(e) => updateField("phone", e.target.value)}
              placeholder="Ej. 600 123 456"
              aria-invalid={Boolean(errors.phone)}
              aria-describedby={errors.phone ? "vale10-phone-error" : undefined}
              className={inputBase}
            />
            {errors.phone && (
              <p id="vale10-phone-error" role="alert" className="mt-1.5 text-xs text-[#FCA5A5]">
                {errors.phone}
              </p>
            )}
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="vale10-event-type" className="block text-sm font-medium text-[#FAF7F2]">
              Tipo de evento
            </label>
            <select
              id="vale10-event-type"
              name="eventType"
              value={form.eventType}
              onChange={(e) => updateField("eventType", e.target.value)}
              className={inputBase}
            >
              {EVENT_TYPES.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="vale10-date" className="block text-sm font-medium text-[#FAF7F2]">
              Fecha prevista (2027) <span className="text-[#E7CB73]">*</span>
            </label>
            <input
              id="vale10-date"
              name="date"
              type="date"
              min="2027-01-01"
              max="2027-12-31"
              required
              value={form.date}
              onChange={(e) => updateField("date", e.target.value)}
              aria-invalid={Boolean(errors.date)}
              aria-describedby={errors.date ? "vale10-date-error" : undefined}
              className={inputBase}
            />
            {errors.date && (
              <p id="vale10-date-error" role="alert" className="mt-1.5 text-xs text-[#FCA5A5]">
                {errors.date}
              </p>
            )}
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="vale10-location" className="block text-sm font-medium text-[#FAF7F2]">
              Localidad o hacienda <span className="text-[#E7CB73]">*</span>
            </label>
            <input
              id="vale10-location"
              name="location"
              type="text"
              required
              value={form.location}
              onChange={(e) => updateField("location", e.target.value)}
              placeholder="Ej. Sevilla, Dos Hermanas, Córdoba..."
              aria-invalid={Boolean(errors.location)}
              aria-describedby={errors.location ? "vale10-location-error" : undefined}
              className={inputBase}
            />
            {errors.location && (
              <p id="vale10-location-error" role="alert" className="mt-1.5 text-xs text-[#FCA5A5]">
                {errors.location}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="vale10-guests" className="block text-sm font-medium text-[#FAF7F2]">
              Invitados aproximados <span className="text-[#E7CB73]">*</span>
            </label>
            <input
              id="vale10-guests"
              name="guests"
              type="text"
              inputMode="numeric"
              required
              value={form.guests}
              onChange={(e) => updateField("guests", e.target.value)}
              placeholder="Ej. 120"
              aria-invalid={Boolean(errors.guests)}
              aria-describedby={errors.guests ? "vale10-guests-error" : undefined}
              className={inputBase}
            />
            {errors.guests && (
              <p id="vale10-guests-error" role="alert" className="mt-1.5 text-xs text-[#FCA5A5]">
                {errors.guests}
              </p>
            )}
          </div>
        </div>

        <div>
          <label htmlFor="vale10-service" className="block text-sm font-medium text-[#FAF7F2]">
            Servicio que te interesa
          </label>
          <select
            id="vale10-service"
            name="service"
            value={form.service}
            onChange={(e) => updateField("service", e.target.value)}
            className={inputBase}
          >
            {SERVICES.map((service) => (
              <option key={service} value={service}>
                {service}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="vale10-notes" className="block text-sm font-medium text-[#FAF7F2]">
            Cuéntanos un poco más (opcional)
          </label>
          <textarea
            id="vale10-notes"
            name="notes"
            rows={3}
            value={form.notes}
            onChange={(e) => updateField("notes", e.target.value)}
            placeholder="Horario aproximado, estilo del evento o cualquier duda..."
            className={inputBase}
          />
        </div>

        <button
          type="submit"
          className="inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-[#D4AF37] px-6 py-4 text-sm font-bold uppercase tracking-[0.14em] text-[#0B0B0C] shadow-lg shadow-[#D4AF37]/20 transition-all duration-300 hover:bg-[#E7CB73] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E7CB73]"
        >
          <Send className="h-4 w-4" aria-hidden="true" />
          Enviar por WhatsApp con mi 10 % DTO.
        </button>

        <p className="text-center text-xs leading-relaxed text-[#B8B0A4]">
          Al enviar, se abrirá WhatsApp con tu solicitud y la frase clave{" "}
          <strong className="text-[#FAF7F2]">«{VALE10_KEY_PHRASE}»</strong> lista para enviar.
        </p>
      </form>

      {preparedText && (
        <div
          role="status"
          aria-live="polite"
          className="mt-6 rounded-2xl border border-[#D4AF37]/40 bg-[#0B0B0C] p-5"
        >
          <p className="text-sm font-semibold text-[#E7CB73]">
            ¡Mensaje preparado con tu vale del 10 %!
          </p>
          <p className="mt-1 text-xs text-[#D6CEC2]">
            Si WhatsApp no se abrió automáticamente, pulsa el botón o copia el texto:
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            <a
              href={buildWhatsAppUrl(preparedText)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#0F3D2E] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#FAF7F2] transition-colors hover:bg-[#165B44] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37]"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              Abrir WhatsApp ahora
            </a>
            <button
              type="button"
              onClick={handleCopyMessage}
              className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/40 px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#E7CB73] transition-colors hover:border-[#E7CB73] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37]"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-[#4ADE80]" aria-hidden="true" />
                  Copiado
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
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