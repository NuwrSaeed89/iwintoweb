import { Reveal } from "@/components/ui/Reveal";
import type { Messages } from "@/i18n/dictionaries";

export function WiniCoins({ t }: { t: Messages }) {
  return (
    <section id="winicoins" className="py-16 md:py-24 lg:py-32 relative overflow-hidden" style={{ background: "#050c1a" }}>
      <div
        className="orb animate-orb"
        style={{
          width: 500,
          height: 500,
          background: "rgba(205,170,99,0.08)",
          top: "50%",
          left: "50%",
          transform: "translate(-50%,-50%)",
          filter: "blur(120px)",
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        <Reveal className="text-center mb-16">
          <div
            className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 mb-6"
            style={{
              fontSize: 13,
              fontFamily: "var(--font-body)",
              background: "rgba(205,170,99,0.1)",
              border: "1px solid rgba(205,170,99,0.2)",
              color: "#CDAA63",
            }}
          >
            {t.winicoins.badge}
          </div>
          <h2
            style={{
              fontFamily: "var(--font-display)",
              fontWeight: 800,
              fontSize: "clamp(28px, 8vw, 54px)",
              lineHeight: 1.12,
              letterSpacing: "-0.02em",
              marginBottom: 16,
            }}
          >
            <span style={{ color: "#fff" }}>{t.winicoins.title}</span>
            <span className="text-gradient-gold">{t.winicoins.titleAccent}</span>
          </h2>
          <p
            style={{
              color: "rgba(255,255,255,0.45)",
              fontSize: 17,
              maxWidth: 500,
              margin: "0 auto",
              fontFamily: "var(--font-body)",
              lineHeight: 1.7,
            }}
          >
            {t.winicoins.description}
          </p>
        </Reveal>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5 mb-16">
          {t.winicoins.methods.map((item, index) => (
            <Reveal key={item.action} delay={index * 90}>
              <div className="gold-card" style={{ borderRadius: 20, padding: 24, height: "100%" }}>
                <div style={{ fontSize: 36, marginBottom: 14 }}>{item.emoji}</div>
                <div
                  style={{
                    fontFamily: "var(--font-display)",
                    fontWeight: 700,
                    fontSize: 16,
                    color: "#fff",
                    marginBottom: 6,
                  }}
                >
                  {item.action}
                </div>
                <div
                  className="text-gradient-gold"
                  style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: 22, marginBottom: 8 }}
                >
                  {item.coins}
                </div>
                <div
                  style={{ fontFamily: "var(--font-body)", fontSize: 13, color: "rgba(255,255,255,0.4)", lineHeight: 1.6 }}
                >
                  {item.desc}
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal variant="fade">
          <div
            className="glass text-center"
            style={{ borderRadius: 16, padding: "16px 24px", maxWidth: 600, margin: "0 auto" }}
          >
            <p style={{ fontFamily: "var(--font-body)", fontSize: 13, color: "rgba(255,255,255,0.4)", lineHeight: 1.6 }}>
              {t.winicoins.disclaimer}
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
