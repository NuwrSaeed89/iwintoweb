"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { Icon } from "@/components/ui/Icon";
import { Logo } from "@/components/ui/Logo";
import { SmoothLink } from "@/components/ui/SmoothLink";
import { LanguageSwitcher } from "@/components/layout/LanguageSwitcher";
import { getHashFromHref } from "@/lib/scrollToHash";
import { icons } from "@/lib/icons";
import type { Locale } from "@/i18n/config";
import { isHomePath, pathFor, stripLocalePath } from "@/i18n/config";
import type { Messages } from "@/i18n/dictionaries";

const SECTION_HASHES = ["features", "marketplace", "wallet", "winicoins", "invest"];

export function Navbar({ locale, t }: { locale: Locale; t: Messages }) {
  const pathname = usePathname() || "/";
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeHash, setActiveHash] = useState("");

  const navLinks = [
    { label: t.nav.features, href: "/#features" },
    { label: t.nav.marketplace, href: "/#marketplace" },
    { label: t.nav.wallet, href: "/#wallet" },
    { label: t.nav.winicoins, href: "/#winicoins" },
    { label: t.nav.invest, href: "/#invest" },
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onScroll = () => {
      let current = "";
      for (const hash of SECTION_HASHES) {
        const el = document.getElementById(hash);
        if (!el) continue;
        if (el.getBoundingClientRect().top <= 120) current = hash;
      }
      setActiveHash(current);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const pagePath = stripLocalePath(pathname);

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
      style={{
        background: scrolled || mobileOpen ? "rgba(5, 12, 26, 0.92)" : "transparent",
        backdropFilter: scrolled || mobileOpen ? "blur(24px)" : "none",
        borderBottom: scrolled || mobileOpen ? "1px solid rgba(255,255,255,0.06)" : "none",
        paddingTop: "env(safe-area-inset-top, 0px)",
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        <Logo locale={locale} />

        <div className="hidden lg:flex items-center gap-6 xl:gap-8">
          {navLinks.map((link) => {
            const hash = getHashFromHref(link.href);
            const href = pathFor(locale, link.href);
            const isActive = hash
              ? isHomePath(pathname) && activeHash === hash
              : pagePath === link.href;
            return (
              <SmoothLink
                key={link.href}
                href={href}
                className={`nav-link${isActive ? " is-active" : ""}`}
                style={{
                  fontSize: 14,
                  fontWeight: 500,
                  fontFamily: "var(--font-body)",
                }}
              >
                {link.label}
              </SmoothLink>
            );
          })}
        </div>

        <div className="hidden lg:flex items-center gap-3">
          <LanguageSwitcher locale={locale} label={t.nav.language} />
          <SmoothLink
            href={pathFor(locale, "/contact")}
            style={{
              color: "rgba(255,255,255,0.8)",
              fontSize: 14,
              fontWeight: 500,
              fontFamily: "var(--font-body)",
            }}
          >
            {t.nav.signIn}
          </SmoothLink>
          <SmoothLink
            href={pathFor(locale, "/contact")}
            className="btn-primary"
            style={{
              color: "#fff",
              fontSize: 14,
              fontWeight: 600,
              padding: "8px 20px",
              borderRadius: 10,
              fontFamily: "var(--font-body)",
            }}
          >
            {t.nav.getStarted}
          </SmoothLink>
        </div>

        <button
          className="lg:hidden flex items-center justify-center min-w-11 min-h-11 -me-1"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label={mobileOpen ? t.nav.closeMenu : t.nav.openMenu}
          aria-expanded={mobileOpen}
          style={{ color: "#fff", background: "none", border: "none", cursor: "pointer" }}
        >
          <Icon d={mobileOpen ? icons.close : icons.menu} size={22} />
        </button>
      </div>

      <div className={`lg:hidden glass px-4 sm:px-6 py-4 flex flex-col gap-4 mobile-menu${mobileOpen ? " is-open" : ""}`}>
        {navLinks.map((link) => {
          const hash = getHashFromHref(link.href);
          const href = pathFor(locale, link.href);
          const isActive = hash
            ? isHomePath(pathname) && activeHash === hash
            : pagePath === link.href;
          return (
            <SmoothLink
              key={link.href}
              href={href}
              onClick={() => setMobileOpen(false)}
              className={isActive ? "is-active" : undefined}
              style={{
                color: isActive ? "#fff" : "rgba(255,255,255,0.8)",
                fontSize: 15,
                fontFamily: "var(--font-body)",
              }}
            >
              {link.label}
            </SmoothLink>
          );
        })}
        <LanguageSwitcher locale={locale} label={t.nav.language} />
        <SmoothLink
          href={pathFor(locale, "/contact")}
          onClick={() => setMobileOpen(false)}
          style={{
            color: "rgba(255,255,255,0.8)",
            fontSize: 15,
            fontFamily: "var(--font-body)",
          }}
        >
          {t.nav.signIn}
        </SmoothLink>
        <SmoothLink
          href={pathFor(locale, "/contact")}
          className="btn-primary"
          onClick={() => setMobileOpen(false)}
          style={{
            color: "#fff",
            fontSize: 14,
            fontWeight: 600,
            padding: "12px 20px",
            borderRadius: 10,
            fontFamily: "var(--font-body)",
            textAlign: "center",
          }}
        >
          {t.nav.getStartedFree}
        </SmoothLink>
      </div>
    </nav>
  );
}
