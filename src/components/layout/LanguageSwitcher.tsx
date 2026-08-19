"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { Locale } from "@/i18n/config";
import { switchLocalePath } from "@/i18n/config";
import { applyDocumentLocale } from "@/components/layout/LocaleDirection";

export function LanguageSwitcher({ locale, label }: { locale: Locale; label: string }) {
  const pathname = usePathname() || "/";

  return (
    <div className="lang-switch" dir="ltr" role="group" aria-label={label}>
      <span className={`lang-switch-thumb ${locale === "ar" ? "is-ar" : "is-en"}`} aria-hidden="true" />
      <Link
        href={switchLocalePath(pathname, "en")}
        className={`lang-switch-btn${locale === "en" ? " is-active" : ""}`}
        aria-current={locale === "en" ? "true" : undefined}
        onClick={() => applyDocumentLocale("en")}
      >
        EN
      </Link>
      <Link
        href={switchLocalePath(pathname, "ar")}
        className={`lang-switch-btn${locale === "ar" ? " is-active" : ""}`}
        aria-current={locale === "ar" ? "true" : undefined}
        onClick={() => applyDocumentLocale("ar")}
      >
        عربي
      </Link>
    </div>
  );
}
