import { SmoothLink } from "@/components/ui/SmoothLink";
import type { Locale } from "@/i18n/config";
import { pathFor } from "@/i18n/config";
import type { Messages } from "@/i18n/dictionaries";

export function Hero({ locale, t }: { locale: Locale; t: Messages }) {
  return (
    <section
      className="relative min-h-0 lg:min-h-screen flex items-center overflow-hidden"
      id="hero"
      style={{
        background: "linear-gradient(160deg, #050c1a 0%, #0B1220 40%, #0f1d35 70%, #050c1a 100%)",
      }}
    >
      <div
        className="orb animate-pulse-glow animate-orb"
        style={{ width: 600, height: 600, background: "rgba(0,136,255,0.12)", top: "-100px", left: "-150px" }}
      />
      <div
        className="orb animate-orb-alt"
        style={{
          width: 400,
          height: 400,
          background: "rgba(63,55,201,0.1)",
          bottom: "0px",
          right: "-100px",
          filter: "blur(100px)",
        }}
      />
      <div
        className="orb animate-orb"
        style={{
          width: 300,
          height: 300,
          background: "rgba(0,198,255,0.08)",
          top: "40%",
          right: "20%",
          filter: "blur(80px)",
        }}
      />

      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(rgba(0,136,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(0,136,255,0.04) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 pt-24 pb-16 lg:pb-16 w-full">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          <div>
            <div
              className="inline-flex items-center gap-2 glass-blue rounded-full px-4 py-2 mb-8 hero-enter delay-1"
              style={{ fontSize: 13, fontFamily: "var(--font-body)" }}
            >
              <span className="w-2 h-2 rounded-full animate-pulse" style={{ background: "#10B981" }} />
              <span style={{ color: "rgba(255,255,255,0.75)" }}>{t.hero.badge}</span>
            </div>

            <h1
              className="hero-enter delay-2"
              style={{
                fontFamily: "var(--font-display)",
                fontWeight: 800,
                fontSize: "clamp(32px, 8vw, 72px)",
                lineHeight: 1.08,
                letterSpacing: "-0.02em",
                marginBottom: 24,
              }}
            >
              <span style={{ color: "#fff" }}>{t.hero.title1}</span>
              <br />
              <span className="text-gradient">{t.hero.title2}</span>
              <br />
              <span style={{ color: "#fff" }}>{t.hero.title3}</span>
            </h1>

            <p
              className="hero-enter delay-3"
              style={{
                color: "rgba(255,255,255,0.55)",
                fontSize: "clamp(15px, 2.4vw, 18px)",
                lineHeight: 1.7,
                maxWidth: 480,
                marginBottom: 40,
                fontFamily: "var(--font-body)",
              }}
            >
              {t.hero.description}
            </p>

            <div className="flex flex-col sm:flex-row flex-wrap gap-3 sm:gap-4 mb-10 sm:mb-12 hero-enter delay-4">
              <SmoothLink
                href={pathFor(locale, "/contact")}
                className="btn-primary text-center"
                style={{
                  color: "#fff",
                  fontSize: 16,
                  fontWeight: 700,
                  padding: "14px 32px",
                  borderRadius: 12,
                  fontFamily: "var(--font-display)",
                }}
              >
                {t.hero.start}
              </SmoothLink>
              <SmoothLink
                href={pathFor(locale, "/#features")}
                className="btn-ghost text-center"
                style={{
                  color: "#fff",
                  fontSize: 16,
                  fontWeight: 600,
                  padding: "14px 32px",
                  borderRadius: 12,
                  fontFamily: "var(--font-display)",
                }}
              >
                {t.hero.demo}
              </SmoothLink>
            </div>

            <div className="flex flex-wrap gap-x-6 gap-y-4 mb-10 lg:mb-0 hero-enter delay-5">
              {t.hero.stats.map((stat) => (
                <div key={stat.label}>
                  <div style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: 22, color: "#fff" }}>
                    {stat.value}
                  </div>
                  <div
                    style={{
                      fontFamily: "var(--font-body)",
                      fontSize: 12,
                      color: "rgba(255,255,255,0.4)",
                      marginTop: 2,
                    }}
                  >
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative flex justify-center items-center mt-2 lg:mt-0 hero-enter-scale delay-4">
            <div className="hero-phone-scale">
            <div className="animate-float hero-phone-stage">
              <div
                dir={locale === "ar" ? "rtl" : "ltr"}
                style={{
                  width: 280,
                  height: 560,
                  background: "linear-gradient(160deg, #0f1d35, #0B1220)",
                  borderRadius: 40,
                  border: "1px solid rgba(255,255,255,0.12)",
                  boxShadow: "0 0 80px rgba(0,136,255,0.2), inset 0 0 0 1px rgba(255,255,255,0.05)",
                  overflow: "hidden",
                  position: "relative",
                }}
              >
                <div style={{ height: 44, display: "flex", alignItems: "center", justifyContent: "center", paddingTop: 8 }}>
                  <div style={{ width: 80, height: 22, background: "#000", borderRadius: 12 }} />
                </div>

                <div style={{ padding: "12px 20px", borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <span style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 16, color: "#fff" }}>
                      i<span style={{ color: "#0088FF" }}>Winto</span>
                    </span>
                    <div
                      className="glass-blue"
                      style={{
                        borderRadius: 8,
                        padding: "4px 10px",
                        fontSize: 11,
                        color: "#4895EF",
                        fontFamily: "var(--font-body)",
                      }}
                    >
                      {t.hero.coins}
                    </div>
                  </div>
                </div>

                <div style={{ padding: "16px 16px 0", display: "flex", flexDirection: "column", gap: 12 }}>
                  {t.hero.feed.map((item) => (
                    <div
                      key={item.name}
                      className="glass"
                      style={{ borderRadius: 12, padding: "10px 12px", display: "flex", gap: 10, alignItems: "center" }}
                    >
                      <div
                        style={{
                          width: 32,
                          height: 32,
                          borderRadius: 10,
                          background: `${item.color}22`,
                          border: `1px solid ${item.color}44`,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          fontSize: 13,
                          fontWeight: 700,
                          color: item.color,
                          fontFamily: "var(--font-display)",
                          flexShrink: 0,
                        }}
                      >
                        {item.avatar}
                      </div>
                      <div>
                        <div style={{ fontSize: 12, fontWeight: 600, color: "#fff", fontFamily: "var(--font-body)" }}>
                          {item.name}
                        </div>
                        <div style={{ fontSize: 11, color: "rgba(255,255,255,0.45)", fontFamily: "var(--font-body)" }}>
                          {item.action}
                        </div>
                      </div>
                      <div
                        style={{
                          marginInlineStart: "auto",
                          fontSize: 10,
                          color: "rgba(255,255,255,0.3)",
                          fontFamily: "var(--font-body)",
                        }}
                      >
                        {item.time}
                      </div>
                    </div>
                  ))}
                </div>

                <div
                  style={{
                    margin: "16px",
                    borderRadius: 16,
                    padding: "16px",
                    background: "linear-gradient(135deg, #0088FF, #00C6FF)",
                  }}
                >
                  <div
                    style={{
                      fontSize: 11,
                      color: "rgba(255,255,255,0.75)",
                      fontFamily: "var(--font-body)",
                      marginBottom: 4,
                    }}
                  >
                    {t.hero.walletBalance}
                  </div>
                  <div style={{ fontSize: 26, fontWeight: 800, color: "#fff", fontFamily: "var(--font-display)" }}>
                    AED 4,820.50
                  </div>
                  <div style={{ marginTop: 10, display: "flex", gap: 8 }}>
                    {t.hero.actions.map((action) => (
                      <div
                        key={action}
                        style={{
                          flex: 1,
                          background: "rgba(255,255,255,0.2)",
                          borderRadius: 8,
                          padding: "6px 4px",
                          textAlign: "center",
                          fontSize: 10,
                          color: "#fff",
                          fontFamily: "var(--font-body)",
                          fontWeight: 600,
                        }}
                      >
                        {action}
                      </div>
                    ))}
                  </div>
                </div>

                <div
                  style={{
                    position: "absolute",
                    bottom: 0,
                    left: 0,
                    right: 0,
                    borderTop: "1px solid rgba(255,255,255,0.06)",
                    background: "rgba(5,12,26,0.9)",
                    padding: "8px 0 16px",
                    display: "flex",
                    justifyContent: "space-around",
                  }}
                >
                  {["🏠", "🛍️", "💼", "⭐", "👤"].map((icon, i) => (
                    <div key={icon} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 2 }}>
                      <span style={{ fontSize: 18 }}>{icon}</span>
                      {i === 0 && <div style={{ width: 4, height: 4, borderRadius: "50%", background: "#0088FF" }} />}
                    </div>
                  ))}
                </div>
              </div>

              <div
                className="animate-float hero-float-sales"
                dir={locale === "ar" ? "rtl" : "ltr"}
                style={{
                  borderRadius: 16,
                  padding: "12px 16px",
                  animationDelay: "0.8s",
                  minWidth: 150,
                }}
              >
                <div style={{ fontSize: 11, color: "rgba(255,255,255,0.5)", fontFamily: "var(--font-body)" }}>
                  {t.hero.salesLabel}
                </div>
                <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 20, color: "#fff", marginTop: 2 }}>
                  AED 12,450
                </div>
                <div style={{ fontSize: 11, color: "#10B981", fontFamily: "var(--font-body)", marginTop: 2 }}>
                  {t.hero.salesChange}
                </div>
              </div>

              <div
                className="animate-float hero-float-coins"
                dir={locale === "ar" ? "rtl" : "ltr"}
                style={{
                  borderRadius: 16,
                  padding: "12px 16px",
                  animationDelay: "1.4s",
                  minWidth: 140,
                }}
              >
                <div style={{ fontSize: 11, color: "rgba(255,255,255,0.5)", fontFamily: "var(--font-body)" }}>
                  {t.hero.coinsEarned}
                </div>
                <div
                  className="text-gradient-gold"
                  style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 22, marginTop: 2 }}
                >
                  ✦ 8,240
                </div>
                <div style={{ fontSize: 11, color: "rgba(205,170,99,0.7)", fontFamily: "var(--font-body)", marginTop: 2 }}>
                  {t.hero.coinsRedeem}
                </div>
              </div>
            </div>
            </div>
          </div>
        </div>

        <div className="hidden lg:flex absolute bottom-8 left-1/2 -translate-x-1/2 flex-col items-center gap-2 animate-scroll-hint">
          <span style={{ fontSize: 12, fontFamily: "var(--font-body)", color: "#fff" }}>{t.hero.scroll}</span>
          <div style={{ width: 1, height: 40, background: "linear-gradient(to bottom, rgba(255,255,255,0.4), transparent)" }} />
        </div>
      </div>
    </section>
  );
}
