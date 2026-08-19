import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/pages/PageHero";
import { getDictionary } from "@/i18n/dictionaries";
import { isLocale } from "@/i18n/config";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const t = getDictionary(locale);
  return { title: t.privacy.metaTitle, description: t.privacy.metaDescription };
}

export default async function PrivacyPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = getDictionary(locale);

  return (
    <>
      <PageHero
        badge={t.privacy.badge}
        title={
          <>
            {t.privacy.title}
            <br />
            <span className="text-gradient">{t.privacy.titleAccent}</span>
          </>
        }
        description={t.privacy.description}
      />
      <section className="py-16 md:py-24" style={{ background: "#050c1a" }}>
        <div className="max-w-3xl mx-auto px-4 sm:px-6 flex flex-col gap-6">
          {t.privacy.sections.map((section) => (
            <article key={section.title} className="glass p-5 sm:p-7" style={{ borderRadius: 20 }}>
              <h2
                style={{
                  fontFamily: "var(--font-display)",
                  fontWeight: 700,
                  fontSize: 22,
                  color: "#fff",
                  marginBottom: 10,
                }}
              >
                {section.title}
              </h2>
              <p style={{ fontFamily: "var(--font-body)", fontSize: 15, color: "rgba(255,255,255,0.5)", lineHeight: 1.75 }}>
                {section.body}
              </p>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
