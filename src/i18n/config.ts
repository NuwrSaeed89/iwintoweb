export const locales = ["en", "ar"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";

export function isLocale(value: string): value is Locale {
  return locales.includes(value as Locale);
}

export function stripLocalePath(pathname: string) {
  return pathname.replace(/^\/(en|ar)(?=\/|$)/, "") || "/";
}

export function isHomePath(pathname: string) {
  return stripLocalePath((pathname.split("#")[0] || pathname).replace(/\/$/, "") || "/") === "/";
}

export function pathFor(locale: Locale, href: string) {
  if (
    href.startsWith("mailto:") ||
    href.startsWith("tel:") ||
    href.startsWith("http://") ||
    href.startsWith("https://") ||
    href.startsWith("#")
  ) {
    return href;
  }

  if (href.startsWith("/#")) {
    return `/${locale}${href.slice(1)}`;
  }

  if (href === "/") {
    return `/${locale}`;
  }

  return `/${locale}${href}`;
}

export function switchLocalePath(pathname: string, nextLocale: Locale) {
  const stripped = stripLocalePath(pathname);
  return pathFor(nextLocale, stripped);
}
