"use client";

import Image from "next/image";
import {
  BadgeCheck,
  CheckCircle2,
  ClipboardCheck,
  Clock3,
  FileBadge2,
  Heart,
  Leaf,
  ShieldCheck,
  Sparkles,
  Users,
  MessageCircle,
} from "lucide-react";
import { useEffect, useRef, useState, type FormEvent } from "react";

import { useLanguage } from "@/components/language-provider";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { WavyBackground } from "@/components/ui/wavy-background";

const services = [
  {
    image:
      "https://images.unsplash.com/photo-1603712725038-e9334ae8f39f?auto=format&fit=crop&w=900&q=80",
  },
  {
    image:
      "https://images.unsplash.com/photo-1563453392212-326f5e854473?auto=format&fit=crop&w=900&q=80",
  },
  {
    image:
      "https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?auto=format&fit=crop&w=900&q=80",
  },
];

const serviceCardTints = [
  "from-card via-card to-primary/10",
  "from-card via-card to-accent/25",
  "from-card via-card to-secondary/35",
];

const serviceBadgeStyles = [
  "border-primary/30 bg-primary/15 text-primary",
  "border-accent/40 bg-accent/30 text-foreground",
  "border-secondary/70 bg-secondary/90 text-foreground",
];

export default function Home() {
  const { t } = useLanguage();
  const valueIcons = [ShieldCheck, Users, Heart];
  const processIcons = [ClipboardCheck, Sparkles, CheckCircle2];
  const commitmentIcons = [Clock3, ShieldCheck, BadgeCheck];
  const certificationIcons = [FileBadge2, Leaf, ShieldCheck];
  const whyUsRef = useRef<HTMLElement | null>(null);
  const [whyUsVisible, setWhyUsVisible] = useState(false);

  const handleContactSubmit = (event: FormEvent<HTMLFormElement>) => {
    const formData = new FormData(event.currentTarget);
    const honeyPot = String(formData.get("company_name") ?? "").trim();
    if (honeyPot.length > 0) {
      event.preventDefault();
    }
  };

  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "CleaningService",
    name: "Mary Cleaning Services",
    areaServed: ["Brabant wallon", "Brabant flamand", "Bruxelles"],
    telephone: "+32470111222",
    email: "contact@mary-cleaning.be",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Honsemesestraat 47",
      postalCode: "3370",
      addressLocality: "Boutersem",
      addressCountry: "BE",
    },
    description:
      "Service de nettoyage professionnel indépendant pour bureaux, commerces, vitres et entretiens réguliers.",
  };

  useEffect(() => {
    if (!whyUsRef.current) {
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setWhyUsVisible(true);
          observer.disconnect();
        }
      },
      {
        threshold: 0.25,
      },
    );

    observer.observe(whyUsRef.current);

    return () => observer.disconnect();
  }, []);

  return (
    <main className="min-h-screen bg-background text-foreground">
      <section>
        <WavyBackground
          containerClassName="min-h-[72vh] px-6"
          className="mx-auto flex max-w-4xl flex-col items-center gap-6 text-center"
          waveColors={["#A9D6E5", "#FFFFFF", "#E9ECEF", "#4A6FA5"]}
          backgroundFill="#FFFFFF"
          waveOpacity={0.45}
        >
          <span className="rounded-full bg-secondary px-4 py-1 text-sm font-medium text-secondary-foreground">
            {t.hero.badge}
          </span>
          <h1 className="font-heading max-w-3xl text-4xl font-bold tracking-tight text-balance md:text-6xl">
            {t.hero.heading}
          </h1>
          <p className="max-w-2xl text-lg text-muted-foreground md:text-xl">
            {t.hero.subheading}
          </p>
          <a href="#contact">
            <Button size="lg" className="h-12 min-w-[220px] px-8 text-base">
              {t.hero.cta}
            </Button>
          </a>
        </WavyBackground>
      </section>

      <section id="services" className="mx-auto max-w-6xl scroll-mt-28 px-6 py-16 md:py-24">
        <div className="mx-auto mb-10 max-w-3xl space-y-3 text-center">
          <span className="inline-flex items-center rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-xs font-semibold tracking-wide text-primary">
            {t.services.badge}
          </span>
          <h2 className="font-heading text-3xl font-bold tracking-tight md:text-4xl">{t.services.title}</h2>
          <p className="text-sm leading-6 text-muted-foreground md:text-base">
            {t.services.subtitle}
          </p>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {services.map((service, index) => (
            <Card
              key={t.services.items[index].title}
              className={`overflow-hidden border-primary/15 bg-gradient-to-b ${serviceCardTints[index]} shadow-sm ring-1 ring-primary/10 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:ring-primary/20`}
            >
              <div className="relative h-56 w-full overflow-hidden">
                <Image
                  src={service.image}
                  alt={t.services.items[index].title}
                  fill
                  className="object-cover transition-transform duration-500 hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent" />
                <div
                  className={`absolute bottom-3 left-3 rounded-full border px-3 py-1.5 text-sm font-semibold tracking-tight shadow-sm backdrop-blur-sm ${serviceBadgeStyles[index]}`}
                >
                  {t.services.items[index].title}
                </div>
              </div>
              <CardContent className="pt-6">
                <ul className="space-y-2.5 text-sm leading-6 text-muted-foreground">
                  {t.services.items[index].details.map((detail) => (
                    <li key={detail} className="flex items-start gap-2">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary/70" />
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section id="apropos" className="mx-auto max-w-6xl scroll-mt-28 px-6 pb-16 md:pb-24">
        <div className="rounded-2xl border border-primary/15 bg-gradient-to-b from-card to-accent/15 p-6 md:p-8">
          <h2 className="font-heading text-3xl font-bold tracking-tight md:text-4xl">{t.about.title}</h2>
          <p className="mt-2 text-sm leading-6 text-muted-foreground md:text-base">{t.about.subtitle}</p>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            <Card className="border-primary/10 bg-card/90 shadow-sm">
              <CardContent className="p-5">
                <p className="text-sm leading-7 text-muted-foreground">{t.about.story}</p>
              </CardContent>
            </Card>
            <Card className="border-primary/10 bg-card/90 shadow-sm">
              <CardContent className="p-5">
                <p className="text-sm leading-7 text-muted-foreground">{t.about.method}</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section id="processus" className="mx-auto max-w-6xl scroll-mt-28 px-6 pb-16 md:pb-24">
        <div className="rounded-2xl border border-primary/15 bg-gradient-to-b from-card to-secondary/20 p-6 md:p-8">
          <div className="mb-8 max-w-3xl">
            <h2 className="font-heading text-3xl font-bold tracking-tight md:text-4xl">{t.process.title}</h2>
            <p className="mt-2 text-sm leading-6 text-muted-foreground md:text-base">
              {t.process.subtitle}
            </p>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {t.process.steps.map((step, index) => {
              const StepIcon = processIcons[index] ?? ClipboardCheck;
              return (
                <Card key={step.title} className="border-primary/10 shadow-sm">
                  <CardContent className="space-y-3 p-5">
                    <div className="flex items-center gap-3">
                      <div className="rounded-lg bg-primary/10 p-2">
                        <StepIcon className="h-5 w-5 text-primary" />
                      </div>
                      <p className="font-heading text-lg font-semibold">{step.title}</p>
                    </div>
                    <p className="text-sm leading-6 text-muted-foreground">{step.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      <section ref={whyUsRef} className="border-y bg-secondary/50">
        <div className="mx-auto grid max-w-6xl gap-6 px-6 py-16 md:grid-cols-3 md:py-20">
          <Card
            className={`transition-all duration-700 ${
              whyUsVisible
                ? "translate-y-0 opacity-100"
                : "translate-y-2 opacity-0"
            }`}
            style={{ transitionDelay: "0ms" }}
          >
            <CardHeader>
              <Leaf className="mb-3 h-8 w-8 text-primary" />
              <CardTitle className="font-heading">{t.whyUs.eco.title}</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground">
              {t.whyUs.eco.description}
            </CardContent>
          </Card>

          <Card
            className={`transition-all duration-700 ${
              whyUsVisible
                ? "translate-y-0 opacity-100"
                : "translate-y-2 opacity-0"
            }`}
            style={{ transitionDelay: "120ms" }}
          >
            <CardHeader>
              <ShieldCheck className="mb-3 h-8 w-8 text-primary" />
              <CardTitle className="font-heading">{t.whyUs.vetted.title}</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground">
              {t.whyUs.vetted.description}
            </CardContent>
          </Card>

          <Card
            className={`transition-all duration-700 ${
              whyUsVisible
                ? "translate-y-0 opacity-100"
                : "translate-y-2 opacity-0"
            }`}
            style={{ transitionDelay: "240ms" }}
          >
            <CardHeader>
              <BadgeCheck className="mb-3 h-8 w-8 text-primary" />
              <CardTitle className="font-heading">{t.whyUs.guarantee.title}</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground">
              {t.whyUs.guarantee.description}
            </CardContent>
          </Card>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16 md:py-24">
        <div className="grid gap-6 md:grid-cols-2">
          <Card className="border-primary/15 bg-gradient-to-b from-card to-secondary/25 shadow-sm">
            <CardHeader>
              <CardTitle className="font-heading text-2xl">{t.certifications.title}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {t.certifications.items.map((item, index) => {
                const CertificationIcon = certificationIcons[index] ?? CheckCircle2;
                return (
                  <div key={item.title} className="flex items-start gap-3">
                    <div className="rounded-lg bg-primary/10 p-2">
                      <CertificationIcon className="h-4 w-4 text-primary" />
                    </div>
                    <div>
                      <p className="font-medium text-foreground">{item.title}</p>
                      <p className="text-sm text-muted-foreground">{item.description}</p>
                    </div>
                  </div>
                );
              })}
            </CardContent>
          </Card>

          <Card className="border-primary/15 bg-gradient-to-b from-card to-accent/20 shadow-sm">
            <CardHeader>
              <CardTitle className="font-heading text-2xl">{t.commitments.title}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {t.commitments.items.map((item, index) => {
                const CommitmentIcon = commitmentIcons[index] ?? CheckCircle2;
                return (
                  <div key={item.title} className="flex items-start gap-3">
                    <div className="rounded-lg bg-primary/10 p-2">
                      <CommitmentIcon className="h-4 w-4 text-primary" />
                    </div>
                    <div>
                      <p className="font-medium text-foreground">{item.title}</p>
                      <p className="text-sm text-muted-foreground">{item.description}</p>
                    </div>
                  </div>
                );
              })}
            </CardContent>
          </Card>
        </div>
      </section>

      <section id="contact" className="mx-auto max-w-6xl scroll-mt-28 px-6 py-16 md:py-24">
        <div className="grid gap-8 lg:grid-cols-2">
          <div className="space-y-4">
            <h2 className="font-heading text-3xl font-bold tracking-tight md:text-4xl">
              {t.contact.title}
            </h2>
            <p className="text-muted-foreground">
              {t.contact.subtitle}
            </p>
          </div>

          <Card>
            <CardContent className="pt-6">
              <form className="grid gap-4" onSubmit={handleContactSubmit} autoComplete="off">
                <input
                  type="text"
                  name="company_name"
                  tabIndex={-1}
                  autoComplete="off"
                  className="hidden"
                  aria-hidden="true"
                />
                <div className="grid gap-2">
                  <Label htmlFor="name">{t.contact.fields.name}</Label>
                  <Input
                    id="name"
                    name="name"
                    placeholder={t.contact.placeholders.name}
                    minLength={2}
                    required
                  />
                </div>

                <div className="grid gap-2">
                  <Label htmlFor="email">{t.contact.fields.email}</Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    placeholder={t.contact.placeholders.email}
                    inputMode="email"
                    required
                  />
                </div>

                <div className="grid gap-2">
                  <Label htmlFor="service-type">{t.contact.fields.serviceType}</Label>
                  <Select name="service-type">
                    <SelectTrigger id="service-type">
                      <SelectValue placeholder={t.contact.placeholders.serviceType} />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="routine">{t.contact.options.routine}</SelectItem>
                      <SelectItem value="specialized">{t.contact.options.specialized}</SelectItem>
                      <SelectItem value="periodic">{t.contact.options.periodic}</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="grid gap-2">
                  <Label htmlFor="date">{t.contact.fields.date}</Label>
                  <Input id="date" name="date" type="date" required />
                </div>

                <Button type="submit" className="mt-2 h-12 text-base">
                  {t.contact.submit}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </section>

      <section className="border-t bg-secondary/40">
        <div className="mx-auto max-w-6xl px-6 py-16 md:py-20">
          <div className="mx-auto mb-10 max-w-3xl text-center">
            <h2 className="font-heading text-3xl font-bold tracking-tight md:text-4xl">
              {t.values.title}
            </h2>
            <p className="mt-3 text-sm text-muted-foreground md:text-base">
              {t.values.subtitle}
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {t.values.items.map((value, index) => {
              const ValueIcon = valueIcons[index] ?? ShieldCheck;
              return (
              <Card
                key={value.title}
                className="animate-in fade-in-0 slide-in-from-bottom-2 border-primary/15 bg-gradient-to-b from-card via-card to-secondary/20 shadow-sm ring-1 ring-primary/10 duration-500 transition-all hover:-translate-y-0.5 hover:shadow-lg hover:ring-primary/20"
                style={{ animationDelay: `${index * 120}ms` }}
              >
                <CardContent className="space-y-4 p-6">
                  <div className="flex items-center gap-3">
                    <div className="rounded-xl border border-primary/20 bg-primary/10 p-2">
                      <ValueIcon className="h-5 w-5 text-primary" />
                    </div>
                    <p className="text-lg font-semibold tracking-tight">{value.title}</p>
                  </div>
                  <p className="text-sm leading-7 text-muted-foreground">{value.body}</p>
                </CardContent>
              </Card>
              );
            })}
          </div>
        </div>
      </section>

      <a
        href={`https://wa.me/32470111222?text=${encodeURIComponent(t.quickContact.whatsappMessage)}`}
        target="_blank"
        rel="noreferrer"
        aria-label={t.quickContact.whatsappLabel}
        className="fixed bottom-5 right-5 z-50 inline-flex items-center gap-2 rounded-full bg-primary px-4 py-3 text-sm font-semibold text-primary-foreground shadow-lg transition-all hover:scale-105 hover:shadow-xl"
      >
        <MessageCircle className="h-5 w-5" />
        <span className="hidden sm:inline">WhatsApp</span>
      </a>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
      />
    </main>
  );
}
