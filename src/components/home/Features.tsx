import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { icons } from "@/lib/icons";
import type { Messages } from "@/i18n/dictionaries";

const featureIcons = {
  social: icons.social,
  shop: icons.shop,
  wallet: icons.wallet,
  rewards: icons.rewards,
  marketing: icons.marketing,
  security: icons.security,
} as const;

const featureColors = ["#0088FF", "#3F37C9", "#10B981", "#CDAA63", "#4895EF", "#F72585"];

export function Features({ t }: { t: Messages }) {
  return (
    <section id="features" className="relative py-32 mesh-bg">
      <div className="max-w-7xl mx-auto px-6">
        <Reveal className="text-center mb-16">
          <div
            className="glass-blue inline-flex items-center gap-2 rounded-full px-4 py-2 mb-6"
            style={{ fontSize: 13, fontFamily: "var(--font-body)", color: "#4895EF" }}
          >
            {t.features.badge}
          </div>
          <h2
            style={{
              fontFamily: "var(--font-display)",
              fontWeight: 800,
              fontSize: "clamp(32px, 4vw, 54px)",
              color: "#fff",
              lineHeight: 1.12,
              letterSpacing: "-0.02em",
            }}
          >
            {t.features.title}
            <br />
            <span className="text-gradient">{t.features.titleAccent}</span>
          </h2>
          <p
            style={{
              color: "rgba(255,255,255,0.45)",
              fontSize: 17,
              maxWidth: 480,
              margin: "20px auto 0",
              fontFamily: "var(--font-body)",
              lineHeight: 1.7,
            }}
          >
            {t.features.description}
          </p>
        </Reveal>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {t.features.items.map((feature, index) => {
            const color = featureColors[index];
            return (
              <Reveal key={feature.title} delay={index * 80}>
                <div className="glass card-hover" style={{ borderRadius: 20, padding: 28, height: "100%" }}>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "flex-start",
                      marginBottom: 18,
                    }}
                  >
                    <div
                      style={{
                        width: 48,
                        height: 48,
                        borderRadius: 14,
                        background: `${color}18`,
                        border: `1px solid ${color}30`,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        color,
                      }}
                    >
                      <Icon d={featureIcons[feature.key as keyof typeof featureIcons]} size={22} />
                    </div>
                    <span
                      style={{
                        fontSize: 11,
                        fontWeight: 600,
                        color,
                        fontFamily: "var(--font-body)",
                        background: `${color}14`,
                        border: `1px solid ${color}25`,
                        borderRadius: 6,
                        padding: "3px 8px",
                        letterSpacing: "0.04em",
                      }}
                    >
                      {feature.tag}
                    </span>
                  </div>
                  <h3
                    style={{
                      fontFamily: "var(--font-display)",
                      fontWeight: 700,
                      fontSize: 19,
                      color: "#fff",
                      marginBottom: 10,
                    }}
                  >
                    {feature.title}
                  </h3>
                  <p
                    style={{
                      fontFamily: "var(--font-body)",
                      fontSize: 14,
                      color: "rgba(255,255,255,0.5)",
                      lineHeight: 1.7,
                    }}
                  >
                    {feature.desc}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
