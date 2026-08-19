import { getDictionary } from "@/i18n/dictionaries";
import { isLocale } from "@/i18n/config";
import { notFound } from "next/navigation";
import { Hero } from "@/components/home/Hero";
import { Features } from "@/components/home/Features";
import { Marketplace } from "@/components/home/Marketplace";
import { Wallet } from "@/components/home/Wallet";
import { WiniCoins } from "@/components/home/WiniCoins";
import { Stats } from "@/components/home/Stats";
import { Investment } from "@/components/home/Investment";
import { DownloadCTA } from "@/components/home/DownloadCTA";

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = getDictionary(locale);

  return (
    <>
      <Hero locale={locale} t={t} />
      <Features t={t} />
      <Marketplace t={t} />
      <Wallet t={t} />
      <WiniCoins t={t} />
      <Stats t={t} />
      <Investment t={t} />
      <DownloadCTA t={t} />
    </>
  );
}
