"use client";

import { Languages } from "lucide-react";

import { useLanguage } from "@/components/language-provider";
import { languageOptions, type SupportedLanguage } from "@/lib/i18n";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export function LanguageSelector() {
  const { language, setLanguage, t } = useLanguage();

  return (
    <div className="flex shrink-0 items-center gap-2 text-sm">
      <Languages className="h-4 w-4 text-primary" aria-hidden="true" />
      <Select
        value={language}
        onValueChange={(value) => setLanguage(value as SupportedLanguage)}
      >
        <SelectTrigger
          aria-label={t.topBar.selectLabel}
          className="h-9 w-[130px] bg-background/70 text-foreground"
        >
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {languageOptions.map((option) => (
            <SelectItem key={option.code} value={option.code}>
              {option.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}
