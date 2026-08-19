"use client";

import { useLayoutEffect } from "react";
import { useParams } from "next/navigation";
import { defaultLocale, isLocale } from "@/i18n/config";

export function applyDocumentLocale(locale: string) {
  const next = isLocale(locale) ? locale : defaultLocale;
  const html = document.documentElement;
  html.lang = next;
  html.dir = next === "ar" ? "rtl" : "ltr";
}

export function LocaleDirection() {
  const params = useParams();
  const locale = typeof params.locale === "string" ? params.locale : defaultLocale;

  useLayoutEffect(() => {
    applyDocumentLocale(locale);
  }, [locale]);

  return null;
}
