import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Investment } from "@/components/home/Investment";
import { PageHero } from "@/components/pages/PageHero";
import { getDictionary } from "@/i18n/dictionaries";
import { isLocale } from "@/i18n/config";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const t = getDictionary(locale);
  return { title: t.investmentPage.metaTitle, description: t.investmentPage.metaDescription };
}

export default async function InvestmentPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = getDictionary(locale);

  return (
    <>
      <PageHero
        badge={t.investmentPage.badge}
        title={
          <>
            {t.investmentPage.title}
            <br />
            <span className="text-gradient">{t.investmentPage.titleAccent}</span>
          </>
        }
        description={t.investmentPage.description}
      />
      <Investment showIntro={false} t={t} />
    </>
  );
}
