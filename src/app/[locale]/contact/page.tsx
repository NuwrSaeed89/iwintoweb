import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/pages/PageHero";
import { ContactForm } from "@/components/pages/ContactForm";
import { Icon } from "@/components/ui/Icon";
import { icons } from "@/lib/icons";
import { getDictionary } from "@/i18n/dictionaries";
import { isLocale } from "@/i18n/config";

const contactIcons = {
  mail: icons.mail,
  invest: icons.invest,
  phone: icons.phone,
  map: icons.map,
} as const;

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const t = getDictionary(locale);
  return { title: t.contact.metaTitle, description: t.contact.metaDescription };
}

export default async function ContactPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = getDictionary(locale);

  return (
    <>
      <PageHero
        badge={t.contact.badge}
        title={
          <>
            {t.contact.title}
            <br />
            <span className="text-gradient">{t.contact.titleAccent}</span>
          </>
        }
        description={t.contact.description}
      />

      <section className="py-16 md:py-24 mesh-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid lg:grid-cols-2 gap-10 lg:gap-16 items-start">
          <div>
            <h2
              style={{
                fontFamily: "var(--font-display)",
                fontWeight: 800,
                fontSize: "clamp(24px, 6vw, 32px)",
                color: "#fff",
                marginBottom: 12,
              }}
            >
              {t.contact.formTitle}
            </h2>
            <p
              style={{
                fontFamily: "var(--font-body)",
                fontSize: 15,
                color: "rgba(255,255,255,0.5)",
                lineHeight: 1.7,
                marginBottom: 28,
              }}
            >
              {t.contact.formDesc}
            </p>
            <ContactForm t={t} />
          </div>

          <div className="flex flex-col gap-4">
            {t.contact.cards.map((item) => (
              <a
                key={item.title}
                href={item.href}
                className="glass card-hover"
                style={{
                  borderRadius: 20,
                  padding: 18,
                  display: "flex",
                  gap: 16,
                  alignItems: "center",
                  textDecoration: "none",
                }}
              >
                <div
                  style={{
                    width: 46,
                    height: 46,
                    borderRadius: 14,
                    background: "rgba(0,136,255,0.12)",
                    border: "1px solid rgba(0,136,255,0.25)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "#4895EF",
                    flexShrink: 0,
                  }}
                >
                  <Icon d={contactIcons[item.key as keyof typeof contactIcons]} size={20} />
                </div>
                <div>
                  <div
                    style={{
                      fontFamily: "var(--font-body)",
                      fontSize: 12,
                      color: "rgba(255,255,255,0.4)",
                      marginBottom: 4,
                    }}
                  >
                    {item.title}
                  </div>
                  <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 16, color: "#fff", overflowWrap: "anywhere" }}>
                    {item.value}
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
