import type { Metadata } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import { GoogleTagManager } from "@next/third-parties/google";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";
import { PROVISIONAL_MEDIA } from "@/data/media";
import { SITE_CONFIG, SITE_URL } from "@/data/site";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),

  title: {
    default: "Stands de Coctelería para Bodas y Eventos en Sevilla | Love Coctelería",
    template: "%s | Love Coctelería",
  },

  description:
    "Love Coctelería: stands y corners de coctelería para bodas, eventos privados y celebraciones en Sevilla y Andalucía. Mojito Bar, Carta de Cócteles y Selfie Cocktail Bar para 2027.",

  verification: {
    google: "wDaP5yS06p273kBVsjFw24o5UenSAJX7V0K8kyxFxYA",
  },

  openGraph: {
    type: "website",
    locale: "es_ES",
    siteName: SITE_CONFIG.name,
    images: [
      {
        url: PROVISIONAL_MEDIA.heroInicio.src,
        width: PROVISIONAL_MEDIA.heroInicio.width,
        height: PROVISIONAL_MEDIA.heroInicio.height,
        alt: PROVISIONAL_MEDIA.heroInicio.alt,
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${cormorant.variable} ${jakarta.variable} h-full antialiased`}
    >
      <GoogleTagManager gtmId="GTM-T33TRJRM" />
      <body className="min-h-full flex flex-col bg-[#0B0B0C] text-[#FAF7F2] selection:bg-[#D4AF37] selection:text-[#0B0B0C]">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <WhatsAppFloat />
      </body>
    </html>
  );
}
