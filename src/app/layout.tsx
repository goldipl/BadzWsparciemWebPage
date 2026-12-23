import type { Metadata, Viewport } from "next";
import { Montserrat, Plus_Jakarta_Sans } from "next/font/google";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { ScrollToTop } from "@/components/ScrollToTop";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin", "latin-ext"],
  variable: "--font-jakarta",
  display: "swap",
});

// Krój logotypu i tęczowych napisów (pierwotna identyfikacja kampanii) – tylko grube odmiany.
const montserrat = Montserrat({
  subsets: ["latin", "latin-ext"],
  weight: ["800", "900"],
  variable: "--font-montserrat",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Bądź Wsparciem – dla rodzeństwa osób LGBT+",
    template: "%s · Bądź Wsparciem",
  },
  description:
    "Kampania społeczna Lambdy Warszawa dla rodzeństwa osób LGBT+. Dowiedz się, jak zrozumieć, wspierać i reagować, gdy Twój brat lub Twoja siostra robi coming out.",
  openGraph: {
    type: "website",
    locale: "pl_PL",
    siteName: "Bądź Wsparciem",
  },
};

export const viewport: Viewport = {
  themeColor: "#622eab",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // data-scroll-behavior: przy zmianie podstrony Next.js przewija bez animacji (płynne zostaje dla kotwic #).
    <html lang="pl" className={`${jakarta.variable} ${montserrat.variable}`} data-scroll-behavior="smooth">
      <body className="flex min-h-dvh flex-col">
        <a
          href="#tresc"
          className="sr-only z-[60] rounded-full bg-ink-900 px-4 py-2 text-white focus:not-sr-only focus:fixed focus:top-4 focus:left-4"
        >
          Przejdź do treści
        </a>
        <ScrollToTop />
        <SiteHeader />
        <main id="tresc" className="flex-1">
          {children}
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}
