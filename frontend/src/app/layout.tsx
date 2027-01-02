import type { Metadata, Viewport } from "next";
import "./globals.css";
import PublicNavbar from "@/components/PublicNavbar";
import Footer from "@/components/Footer";
import ThemeInitializer from "@/components/ThemeInitializer";
import InspirAssistantWidget from "@/components/InspirAssistantWidget";
import AccessibilitySuite from "@/components/AccessibilitySuite";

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
      className="light h-full antialiased"
      suppressHydrationWarning
    >
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Playfair+Display:ital,wght@0,600;0,700;1,600;1,700&family=Plus+Jakarta+Sans:wght@600;700;800&display=swap"
        />
      </head>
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
