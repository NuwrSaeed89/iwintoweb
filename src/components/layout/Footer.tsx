import { Icon } from "@/components/ui/Icon";
import { Logo } from "@/components/ui/Logo";
import { SmoothLink } from "@/components/ui/SmoothLink";
import { icons } from "@/lib/icons";
import type { Locale } from "@/i18n/config";
import { pathFor } from "@/i18n/config";
import type { Messages } from "@/i18n/dictionaries";

export function Footer({ locale, t }: { locale: Locale; t: Messages }) {
  return (
    <footer style={{ background: "#050c1a", borderTop: "1px solid rgba(255,255,255,0.06)" }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 md:py-16">
        <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-5 gap-8 md:gap-12 mb-12 md:mb-16">
          <div className="col-span-2 lg:col-span-1">
            <div className="mb-5">
              <Logo size="md" locale={locale} />
            </div>
            <p
              style={{
                fontFamily: "var(--font-body)",
                fontSize: 13,
                color: "rgba(255,255,255,0.35)",
                lineHeight: 1.7,
                marginBottom: 16,
              }}
            >
              {t.footer.blurb}
            </p>
            <div className="flex flex-col gap-2">
              <a
                href="mailto:support@iwinto.com"
                className="contact-link"
                style={{
                  fontFamily: "var(--font-body)",
                  fontSize: 12,
                  display: "flex",
                  gap: 6,
                  alignItems: "center",
                  textDecoration: "none",
                }}
              >
                <Icon d={icons.mail} size={13} /> support@iwinto.com
              </a>
              <a
                href="tel:+971503780135"
                className="contact-link"
                style={{
                  fontFamily: "var(--font-body)",
                  fontSize: 12,
                  display: "flex",
                  gap: 6,
                  alignItems: "center",
                  textDecoration: "none",
                }}
              >
                <Icon d={icons.phone} size={13} /> +971 50 378 0135
              </a>
            </div>
          </div>

          {t.footer.groups.map((group) => (
            <div key={group.title}>
              <div
                style={{
                  fontFamily: "var(--font-display)",
                  fontWeight: 700,
                  fontSize: 13,
                  color: "#fff",
                  marginBottom: 16,
                  letterSpacing: "0.03em",
                }}
              >
                {group.title}
              </div>
              <div className="flex flex-col gap-3">
                {group.items.map((item) => (
                  <SmoothLink
                    key={item.label}
                    href={pathFor(locale, item.href)}
                    className="footer-link"
                    style={{ fontFamily: "var(--font-body)", fontSize: 13 }}
                  >
                    {item.label}
                  </SmoothLink>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div
          style={{
            borderTop: "1px solid rgba(255,255,255,0.05)",
            paddingTop: 24,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: 12,
          }}
        >
          <p style={{ fontFamily: "var(--font-body)", fontSize: 12, color: "rgba(255,255,255,0.25)" }}>
            {t.footer.copyright}
          </p>
          <p style={{ fontFamily: "var(--font-body)", fontSize: 12, color: "rgba(255,255,255,0.25)" }}>
            {t.footer.legalNote}
          </p>
        </div>
      </div>
    </footer>
  );
}
