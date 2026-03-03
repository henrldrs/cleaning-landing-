"use client";

import Link from "next/link";
import {
  Building2,
  CalendarClock,
  Facebook,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";

import { useLanguage } from "@/components/language-provider";

export function SiteFooter() {
  const { t } = useLanguage();

  return (
    <footer className="border-t bg-secondary/30">
      <div className="mx-auto max-w-6xl px-6 py-8">
        <div className="grid gap-5 md:grid-cols-2">
          <section className="space-y-2 text-xs sm:text-sm text-muted-foreground">
            <h3 className="font-semibold text-foreground">{t.footer.legalTitle}</h3>
            <p className="text-foreground font-medium">
              Mary Cleaning Services – {t.footer.independentLabel}
            </p>
            <p className="flex items-start gap-2">
              <Building2 className="mt-0.5 h-4 w-4 text-primary" />
              {t.footer.statusLabel}: {t.footer.statusValue}
            </p>
            <p>{t.footer.businessNumberLabel}</p>
            <p>{t.footer.addressLabel}</p>
          </section>

          <section className="space-y-2 text-xs sm:text-sm text-muted-foreground">
            <h3 className="font-semibold text-foreground">{t.footer.contactTitle}</h3>
            <p className="flex items-center gap-2">
              <Mail className="h-4 w-4 text-primary" />
              <span className="font-medium">{t.footer.emailLabel}:</span>
              <a className="underline-offset-4 hover:underline" href="mailto:contact@mary-cleaning.be">
                contact@mary-cleaning.be
              </a>
            </p>
            <p className="flex items-center gap-2">
              <Phone className="h-4 w-4 text-primary" />
              <span className="font-medium">{t.footer.phoneLabel}:</span>
              <a className="underline-offset-4 hover:underline" href="tel:+32470111222">
                +32 470 11 12 22
              </a>
            </p>
            <p className="flex items-start gap-2">
              <CalendarClock className="mt-0.5 h-4 w-4 text-primary" />
              <span>
                <span className="font-medium">{t.footer.hoursLabel}:</span> {t.footer.hoursValue}
              </span>
            </p>
            <p className="flex items-start gap-2">
              <MapPin className="mt-0.5 h-4 w-4 text-primary" />
              <span>
                <span className="font-medium">{t.footer.zoneLabel}:</span> {t.footer.zoneValue}
              </span>
            </p>
          </section>
        </div>

        <div className="mt-4 border-t pt-3">
          <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-muted-foreground">
            <span className="text-foreground" aria-hidden="true">🌐</span>
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noreferrer"
              aria-label="Facebook"
              className="rounded-md border p-1.5 text-foreground hover:bg-secondary"
            >
              <Facebook className="h-4 w-4" />
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
              className="rounded-md border p-1.5 text-foreground hover:bg-secondary"
            >
              <Instagram className="h-4 w-4" />
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="rounded-md border p-1.5 text-foreground hover:bg-secondary"
            >
              <Linkedin className="h-4 w-4" />
            </a>
            <Link className="underline-offset-4 hover:underline" href="/mentions-legales">
              {t.footer.links.legal}
            </Link>
            <span>•</span>
            <Link className="underline-offset-4 hover:underline" href="/politique-confidentialite">
              {t.footer.links.privacy}
            </Link>
            <span>•</span>
            <Link className="underline-offset-4 hover:underline" href="/conditions-generales">
              {t.footer.links.cgv}
            </Link>
            <span>•</span>
            <Link className="underline-offset-4 hover:underline" href="/#contact">
              {t.footer.links.contact}
            </Link>
          </div>
        </div>

        <div className="mt-3 border-t pt-3 text-xs text-muted-foreground">
          <p>{t.footer.copyright}</p>
          <p className="mt-1">{t.footer.credits}</p>
        </div>
      </div>
    </footer>
  );
}
