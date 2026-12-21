import type { Metadata, Viewport } from "next";
import { Inter, Plus_Jakarta_Sans, Playfair_Display } from "next/font/google";
import "./globals.css";
import PublicNavbar from "@/components/PublicNavbar";
import Footer from "@/components/Footer";
import ThemeInitializer from "@/components/ThemeInitializer";
import InspirAssistantWidget from "@/components/InspirAssistantWidget";
import AccessibilitySuite from "@/components/AccessibilitySuite";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-display",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["600", "700"],
  style: ["normal", "italic"],
  variable: "--font-editorial",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#006837" },
    { media: "(prefers-color-scheme: dark)", color: "#06101e" },
  ],
};

export const metadata: Metadata = {
  title: "INSP!R Sénégal, Réseau National Multi-Acteurs de Protection Sociale",
  description:
    "Plateforme officielle d'INSP!R Sénégal : plaidoyer pour la protection sociale universelle, Cellules de Veille Citoyenne (CVC), pétitions citoyennes, bulletins d'information et carte interactive des partenaires.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="fr"
      className={`light h-full antialiased ${inter.variable} ${plusJakarta.variable} ${playfair.variable}`}
      suppressHydrationWarning
    >
      <body className="bg-[#f8fafc] dark:bg-[#06101e] text-slate-900 dark:text-slate-100 min-h-full flex flex-col transition-colors font-sans">
        <a href="#main-content" className="skip-to-content">
          Aller directement au contenu principal
        </a>
        <ThemeInitializer />
        <PublicNavbar />
        <main id="main-content" tabIndex={-1} className="flex-1 flex flex-col focus:outline-none">
          {children}
        </main>
        <Footer />
        <AccessibilitySuite />
        <InspirAssistantWidget />
      </body>
    </html>
  );
}
