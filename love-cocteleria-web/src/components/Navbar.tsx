"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, MessageCircle, Sparkles, X } from "lucide-react";
import { buildWhatsAppUrl, NAV_LINKS, SITE_CONFIG, WHATSAPP_MESSAGES } from "@/data/site";

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#D4AF37]/20 bg-[#0B0B0C]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="group flex items-center gap-3 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D4AF37]"
          onClick={() => setMobileOpen(false)}
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#D4AF37]/50 bg-[#0F3D2E]/80 text-[#E7CB73] transition-transform duration-300 group-hover:scale-105">
            <Sparkles className="h-4 w-4" aria-hidden="true" />
          </span>
          <div className="flex flex-col leading-none">
            <span className="font-serif text-xl font-bold tracking-[0.14em] text-[#FAF7F2] sm:text-2xl">
              {SITE_CONFIG.name}
            </span>
            <span className="mt-1 text-[10px] uppercase tracking-[0.22em] text-[#D4AF37]">
              Sevilla &amp; Andalucía · 2027
            </span>
          </div>
        </Link>

        <nav aria-label="Navegación principal" className="hidden items-center gap-7 lg:flex">
          {NAV_LINKS.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`relative text-sm font-medium tracking-wide transition-colors duration-200 ${
                  active ? "text-[#E7CB73]" : "text-[#EAE2D6] hover:text-[#E7CB73]"
                }`}
              >
                {link.label}
                {active && (
                  <span className="absolute -bottom-1.5 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent" />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={buildWhatsAppUrl(WHATSAPP_MESSAGES.general)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/60 bg-[#0F3D2E] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#FAF7F2] transition-all duration-300 hover:border-[#E7CB73] hover:bg-[#165B44]"
          >
            <MessageCircle className="h-4 w-4 text-[#E7CB73]" aria-hidden="true" />
            WhatsApp 2027
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? "Cerrar menú de navegación" : "Abrir menú de navegación"}
          className="inline-flex items-center justify-center rounded-lg border border-[#D4AF37]/30 p-2 text-[#FAF7F2] transition-colors hover:border-[#D4AF37] lg:hidden"
        >
          {mobileOpen ? (
            <X className="h-6 w-6 text-[#E7CB73]" aria-hidden="true" />
          ) : (
            <Menu className="h-6 w-6" aria-hidden="true" />
          )}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-[#D4AF37]/20 bg-[#0B0B0C] px-4 pb-6 pt-4 lg:hidden">
          <nav aria-label="Navegación móvil" className="flex flex-col gap-3">
            {NAV_LINKS.map((link) => {
              const active = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={`rounded-xl px-4 py-3 text-base font-medium transition-colors ${
                    active
                      ? "bg-[#0F3D2E]/70 text-[#E7CB73] ring-1 ring-[#D4AF37]/40"
                      : "text-[#FAF7F2] hover:bg-[#141417]"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
            <a
              href={buildWhatsAppUrl(WHATSAPP_MESSAGES.general)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-[#D4AF37] px-5 py-3.5 text-sm font-bold uppercase tracking-[0.12em] text-[#0B0B0C] transition-colors hover:bg-[#E7CB73]"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              Consultar disponibilidad 2027
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
