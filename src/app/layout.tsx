import type { Metadata } from "next";
import "./globals.css";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://miguelacm.es/tools/unit-converter";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Convertidor de Unidades Gratis Online",
    template: "%s | Unit Converter",
  },
  description:
    "Convierte unidades de longitud, peso, temperatura, área, volumen, velocidad, almacenamiento digital, tiempo y presión. Más de 80 unidades. Gratis, sin registro, 100% en el navegador.",
  keywords: [
    "convertidor de unidades",
    "unit converter",
    "convertir unidades",
    "conversor temperatura",
    "convertir metros pies",
    "convertir kg libras",
    "conversor longitud peso",
    "unit converter online free",
    "conversor unidades online",
    "convertidor celsius fahrenheit",
  ],
  authors: [{ name: "Miguel Ángel Colorado Marin", url: "https://miguelacm.es" }],
  creator: "Miguel Ángel Colorado Marin",
  openGraph: {
    title: "Convertidor de Unidades Gratis Online",
    description:
      "Convierte más de 80 unidades: longitud, peso, temperatura, volumen, velocidad, almacenamiento y más. Sin registro. Por MACM.",
    url: SITE_URL,
    siteName: "Unit Converter — MACM",
    type: "website",
    locale: "es_ES",
  },
  twitter: {
    card: "summary_large_image",
    title: "Convertidor de Unidades Gratis Online",
    description: "Convierte unidades gratis. +80 unidades en 9 categorías. Sin registro. Por MACM · miguelacm.es",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <head>
        <link rel="author" href="https://miguelacm.es" />
        <meta name="author" content="Miguel Ángel Colorado Marin" />
        <meta name="copyright" content="Miguel Ángel Colorado Marin — miguelacm.es" />
      </head>
      <body className="antialiased">
        {children}
        <footer className="pb-8 text-center text-xs text-text-muted/40">
          ⚡ por{" "}
          <a
            href="https://miguelacm.es"
            target="_blank"
            rel="noopener noreferrer"
            className="text-text-muted/60 transition-colors hover:text-text-muted underline-offset-2 hover:underline"
          >
            MACM · miguelacm.es
          </a>
          {" · "}
          <a
            href="https://github.com/m-a-c-m/UnitConverter"
            target="_blank"
            rel="noopener noreferrer"
            className="text-text-muted/60 transition-colors hover:text-text-muted underline-offset-2 hover:underline"
          >
            Código abierto
          </a>
        </footer>
      </body>
    </html>
  );
}
