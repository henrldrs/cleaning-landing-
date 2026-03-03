import type { Metadata } from "next";
import Link from "next/link";
import { Inter, Montserrat } from "next/font/google";

import { LanguageProvider } from "@/components/language-provider";
import { LanguageSelector } from "@/components/language-selector";
import { SiteFooter } from "@/components/site-footer";

import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Mary Cleaning Services — Indépendante",
  description:
    "Nettoyage professionnel indépendant en Brabant wallon, Brabant flamand et Bruxelles. Devis rapide pour bureaux, maisons, vitres et entretiens réguliers.",
  keywords: [
    "nettoyage Louvain",
    "ménage professionnel Brabant flamand",
    "nettoyage Brabant wallon",
    "nettoyage Bruxelles",
    "nettoyage bureaux Boutersem",
    "nettoyage indépendant",
  ],
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "Mary Cleaning Services — Indépendante",
    description:
      "Service de nettoyage premium et personnalisé en Brabant wallon, Brabant flamand et Bruxelles.",
    type: "website",
    locale: "fr_BE",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <body
        className={`${inter.variable} ${montserrat.variable} antialiased`}
      >
        <LanguageProvider>
          <header className="sticky top-0 z-50 px-4 py-3">
            <div className="mx-auto max-w-6xl rounded-2xl border border-primary/20 bg-background/70 shadow-sm backdrop-blur-md">
              <div className="flex items-center gap-3 px-3 py-3">
                <Link
                  href="/#services"
                  className="font-heading shrink-0 rounded-xl border border-primary/25 bg-primary/10 px-3 py-1.5 text-primary"
                >
                  <span className="block text-sm font-bold leading-tight tracking-tight sm:text-base">
                    Mary Cleaning Services
                  </span>
                  <span className="block text-[11px] font-medium leading-tight text-primary/80 sm:text-xs">
                    Service personnalisé
                  </span>
                </Link>

                <nav
                  aria-label="Navigation principale"
                  className="flex-1 overflow-x-auto whitespace-nowrap"
                >
                  <div className="flex min-w-max items-center gap-2 pr-1">
                    <Link
                      href="/"
                      className="rounded-lg border border-transparent bg-background/50 px-3 py-2 text-sm font-medium text-foreground transition-all hover:border-primary/25 hover:bg-primary/10 hover:shadow-sm"
                    >
                      Home
                    </Link>
                    <Link
                      href="/#services"
                      className="rounded-lg border border-transparent bg-background/50 px-3 py-2 text-sm font-medium text-foreground transition-all hover:border-primary/25 hover:bg-primary/10 hover:shadow-sm"
                    >
                      Services
                    </Link>
                    <Link
                      href="/#apropos"
                      className="rounded-lg border border-transparent bg-background/50 px-3 py-2 text-sm font-medium text-foreground transition-all hover:border-primary/25 hover:bg-primary/10 hover:shadow-sm"
                    >
                      À propos
                    </Link>
                    <Link
                      href="/#processus"
                      className="rounded-lg border border-transparent bg-background/50 px-3 py-2 text-sm font-medium text-foreground transition-all hover:border-primary/25 hover:bg-primary/10 hover:shadow-sm"
                    >
                      Processus
                    </Link>
                    <Link
                      href="/#contact"
                      className="rounded-lg border border-transparent bg-background/50 px-3 py-2 text-sm font-medium text-foreground transition-all hover:border-primary/25 hover:bg-primary/10 hover:shadow-sm"
                    >
                      Contact
                    </Link>
                    <Link
                      href="/login"
                      className="rounded-lg border border-primary/25 bg-primary/10 px-3 py-2 text-sm font-semibold text-primary transition-all hover:bg-primary hover:text-primary-foreground hover:shadow-sm"
                    >
                      Login
                    </Link>
                  </div>
                </nav>

                <LanguageSelector />
              </div>
            </div>
          </header>
          {children}
          <SiteFooter />
        </LanguageProvider>
      </body>
    </html>
  );
}
