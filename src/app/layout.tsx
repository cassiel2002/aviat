import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { CONFIG } from "@/lib/config";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsappFloat from "@/components/WhatsappFloat";
import RevealObserver from "@/components/RevealObserver";

/*
 * Tipografías del sitio publicado (Montserrat + Open Sans), autoalojadas como
 * fuentes variables: sin dependencia de Google Fonts en el build ni en runtime.
 * Licencia OFL-1.1 (vía @fontsource-variable).
 */
const montserrat = localFont({
  src: "../fonts/montserrat-latin-wght.woff2",
  variable: "--font-heading",
  weight: "100 900",
  display: "swap",
});

const openSans = localFont({
  src: "../fonts/open-sans-latin-wght.woff2",
  variable: "--font-body",
  weight: "300 800",
  display: "swap",
});

export const metadata: Metadata = {
  title: `${CONFIG.nombre} | ${CONFIG.subtitulo}`,
  description: `${CONFIG.subtitulo}, ${CONFIG.direccion}, con turnos por WhatsApp.`,
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#1b4360",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es"
      className={`${montserrat.variable} ${openSans.variable} h-full`}
      suppressHydrationWarning
    >
      <head>
        {/* Marca que hay JS antes del primer pintado: habilita los revelados al hacer scroll. */}
        <script
          dangerouslySetInnerHTML={{
            __html: "document.documentElement.classList.add('js')",
          }}
        />
      </head>
      <body className="flex min-h-full flex-col bg-bone font-body text-ink">
        <a
          href="#contenido"
          className="fixed top-3 left-3 z-[100] -translate-y-24 rounded-full bg-forest px-4 py-2 text-sm font-semibold text-white transition-transform duration-200 focus-visible:translate-y-0"
        >
          Saltar al contenido
        </a>
        <RevealObserver />
        <Header />
        <main id="contenido" className="flex-1">
          {children}
        </main>
        <Footer />
        <WhatsappFloat />
      </body>
    </html>
  );
}
