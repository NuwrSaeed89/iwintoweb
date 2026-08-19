import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/pages/PageHero";
import { Stats } from "@/components/home/Stats";
import { DownloadCTA } from "@/components/home/DownloadCTA";
import { Reveal } from "@/components/ui/Reveal";
import { getDictionary } from "@/i18n/dictionaries";
import { isLocale } from "@/i18n/config";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const t = getDictionary(locale);
  return { title: t.about.metaTitle, description: t.about.metaDescription };
}

export default async function AboutPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = getDictionary(locale);

  return (
    <>
      <PageHero
        badge={t.about.badge}
        title={
          <>
            {t.about.title}
            <br />
            <span className="text-gradient">{t.about.titleAccent}</span>
          </>
        }
        description={t.about.description}
      />

      <section className="py-16 md:py-24 mesh-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-start mb-12 md:mb-20">
            <Reveal variant="left">
              <div>
                <h2
                  style={{
                    fontFamily: "var(--font-display)",
                    fontWeight: 800,
                    fontSize: "clamp(28px, 3vw, 40px)",
                    color: "#fff",
                    lineHeight: 1.15,
                    marginBottom: 16,
                  }}
                >
                  {t.about.missionTitle}
                </h2>
                <p style={{ fontFamily: "var(--font-body)", fontSize: 16, color: "rgba(255,255,255,0.5)", lineHeight: 1.8 }}>
                  {t.about.mission}
                </p>
              </div>
            </Reveal>
            <Reveal variant="right" delay={100}>
              <div className="glass" style={{ borderRadius: 24, padding: 20 }}>
                <div
                  style={{
                    fontFamily: "var(--font-display)",
                    fontWeight: 700,
                    fontSize: 18,
                    color: "#fff",
                    marginBottom: 16,
                  }}
                >
                  {t.about.snapshot}
                </div>
                {t.about.snapshotRows.map(([label, value]) => (
                  <div
                    key={label}
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      gap: 16,
                      padding: "12px 0",
                      borderBottom: "1px solid rgba(255,255,255,0.06)",
                    }}
                  >
                    <span style={{ fontFamily: "var(--font-body)", fontSize: 13, color: "rgba(255,255,255,0.4)" }}>
                      {label}
                    </span>
                    <span style={{ fontFamily: "var(--font-body)", fontSize: 13, color: "#fff", textAlign: "end" }}>
                      {value}
                    </span>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
            {t.about.values.map((value, index) => (
              <Reveal key={value.title} delay={index * 80}>
                <div className="glass card-hover" style={{ borderRadius: 20, padding: 24, height: "100%" }}>
                  <h3
                    style={{
                      fontFamily: "var(--font-display)",
                      fontWeight: 700,
                      fontSize: 18,
                      color: "#fff",
                      marginBottom: 10,
                    }}
                  >
                    {value.title}
                  </h3>
                  <p
                    style={{
                      fontFamily: "var(--font-body)",
                      fontSize: 14,
                      color: "rgba(255,255,255,0.5)",
                      lineHeight: 1.7,
                    }}
                  >
                    {value.desc}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <Stats t={t} />
      <DownloadCTA t={t} />
    </>
  );
}
