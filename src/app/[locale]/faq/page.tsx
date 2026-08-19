import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { PageHero } from "@/components/pages/PageHero";
import { FaqAccordion } from "@/components/pages/FaqAccordion";
import { getDictionary } from "@/i18n/dictionaries";
import { isLocale, pathFor } from "@/i18n/config";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const t = getDictionary(locale);
  return { title: t.faq.metaTitle, description: t.faq.metaDescription };
}

export default async function FaqPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = getDictionary(locale);

  return (
    <>
      <PageHero
        badge={t.faq.badge}
        title={
          <>
            {t.faq.title}
            <br />
            <span className="text-gradient">{t.faq.titleAccent}</span>
          </>
        }
        description={t.faq.description}
      />

      <section className="py-16 md:py-24 mesh-bg">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <FaqAccordion t={t} />
          <div className="glass text-center mt-10" style={{ borderRadius: 20, padding: 20 }}>
            <p style={{ fontFamily: "var(--font-body)", fontSize: 15, color: "rgba(255,255,255,0.5)", marginBottom: 16 }}>
              {t.faq.stillHelp}
            </p>
            <Link
              href={pathFor(locale, "/contact")}
              className="btn-primary"
              style={{
                display: "inline-block",
                color: "#fff",
                fontSize: 14,
                fontWeight: 700,
                padding: "12px 24px",
                borderRadius: 12,
                fontFamily: "var(--font-display)",
              }}
            >
              {t.faq.contactSupport}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
