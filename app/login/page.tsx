"use client";

import { useLanguage } from "@/components/language-provider";

export default function LoginPage() {
  const { t } = useLanguage();

  return (
    <main className="mx-auto flex min-h-[60vh] max-w-4xl items-center justify-center px-6 py-16">
      <div className="rounded-2xl border border-primary/20 bg-card/95 p-8 text-center shadow-sm">
        <h1 className="font-heading text-3xl font-bold tracking-tight text-foreground">
          {t.login.title}
        </h1>
        <p className="mt-3 text-base text-muted-foreground">
          {t.login.subtitle}
        </p>
      </div>
    </main>
  );
}
