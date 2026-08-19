import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { icons } from "@/lib/icons";
import type { Messages } from "@/i18n/dictionaries";

const walletIcons = {
  qr: icons.qr,
  phone: icons.phone,
  security: icons.security,
  globe: icons.globe,
} as const;

const walletColors = ["#0088FF", "#10B981", "#4895EF", "#CDAA63"];

export function Wallet({ t }: { t: Messages }) {
  return (
    <section id="wallet" className="py-16 md:py-24 lg:py-32 relative overflow-hidden mesh-bg">
      <div
        className="orb animate-orb"
        style={{
          width: 600,
          height: 600,
          background: "rgba(0,136,255,0.1)",
          bottom: "-150px",
          left: "-150px",
          filter: "blur(120px)",
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-20 items-center">
          <Reveal variant="left" className="relative order-2 lg:order-1">
            <div className="relative mx-auto" style={{ maxWidth: 400 }}>
              <div
                style={{
                  position: "absolute",
                  top: 24,
                  left: 8,
                  right: 8,
                  height: 220,
                  borderRadius: 24,
                  background: "linear-gradient(135deg, #3F37C9, #2563EB)",
                  opacity: 0.5,
                }}
              />

              <div
                style={{
                  borderRadius: 24,
                  height: 220,
                  padding: 28,
                  background: "linear-gradient(135deg, #0088FF, #00C6FF)",
                  boxShadow: "0 20px 60px rgba(0,136,255,0.35)",
                  position: "relative",
                  overflow: "hidden",
                }}
              >
                <div
                  style={{
                    position: "absolute",
                    top: -40,
                    right: -40,
                    width: 180,
                    height: 180,
                    borderRadius: "50%",
                    background: "rgba(255,255,255,0.08)",
                  }}
                />
                <div
                  style={{
                    position: "absolute",
                    bottom: -60,
                    left: -30,
                    width: 200,
                    height: 200,
                    borderRadius: "50%",
                    background: "rgba(255,255,255,0.05)",
                  }}
                />
                <div style={{ position: "relative", zIndex: 1 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 40 }}>
                    <span style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 18, color: "#fff" }}>
                      {t.wallet.cardBrand}
                    </span>
                    <div
                      style={{
                        width: 36,
                        height: 36,
                        borderRadius: 10,
                        background: "rgba(255,255,255,0.2)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      <Icon d={icons.wallet} size={18} style={{ color: "#fff" }} />
                    </div>
                  </div>
                  <div
                    style={{
                      fontFamily: "var(--font-body)",
                      fontSize: 20,
                      color: "rgba(255,255,255,0.9)",
                      letterSpacing: "0.08em",
                      marginBottom: 20,
                    }}
                  >
                    •••• •••• •••• 4821
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between" }}>
                    <div>
                      <div style={{ fontSize: 10, color: "rgba(255,255,255,0.6)", fontFamily: "var(--font-body)" }}>
                        {t.wallet.cardHolderLabel}
                      </div>
                      <div
                        style={{
                          fontSize: 13,
                          color: "#fff",
                          fontFamily: "var(--font-body)",
                          fontWeight: 600,
                          marginTop: 2,
                        }}
                      >
                        Ahmed Al-Rashid
                      </div>
                    </div>
                    <div style={{ textAlign: "right" }}>
                      <div style={{ fontSize: 10, color: "rgba(255,255,255,0.6)", fontFamily: "var(--font-body)" }}>
                        {t.wallet.expires}
                      </div>
                      <div
                        style={{
                          fontSize: 13,
                          color: "#fff",
                          fontFamily: "var(--font-body)",
                          fontWeight: 600,
                          marginTop: 2,
                        }}
                      >
                        08/29
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="glass" style={{ borderRadius: 20, padding: "16px 20px", marginTop: 20 }}>
                <div style={{ fontSize: 12, color: "rgba(255,255,255,0.4)", fontFamily: "var(--font-body)", marginBottom: 12 }}>
                  {t.wallet.payments}
                </div>
                <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
                  {t.wallet.methods.map((method) => (
                    <span
                      key={method}
                      style={{
                        fontSize: 12,
                        color: "rgba(255,255,255,0.65)",
                        fontFamily: "var(--font-body)",
                        background: "rgba(255,255,255,0.06)",
                        borderRadius: 8,
                        padding: "5px 10px",
                      }}
                    >
                      {method}
                    </span>
                  ))}
                </div>
              </div>

              <div className="glass" style={{ borderRadius: 20, padding: 20, marginTop: 12 }}>
                <div style={{ fontSize: 12, color: "rgba(255,255,255,0.4)", fontFamily: "var(--font-body)", marginBottom: 14 }}>
                  {t.wallet.recent}
                </div>
                {t.wallet.transactions.map((tx) => (
                  <div
                    key={tx.label}
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      padding: "8px 0",
                      borderBottom: "1px solid rgba(255,255,255,0.04)",
                    }}
                  >
                    <div>
                      <div style={{ fontSize: 13, color: "#fff", fontFamily: "var(--font-body)", fontWeight: 500 }}>
                        {tx.label}
                      </div>
                      <div style={{ fontSize: 11, color: "rgba(255,255,255,0.3)", fontFamily: "var(--font-body)" }}>
                        {tx.time}
                      </div>
                    </div>
                    <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 14, color: tx.color }}>
                      {tx.amount}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal variant="right" delay={120} className="order-1 lg:order-2">
            <div
              className="glass-blue inline-flex items-center gap-2 rounded-full px-4 py-2 mb-6"
              style={{ fontSize: 13, fontFamily: "var(--font-body)", color: "#4895EF" }}
            >
              {t.wallet.badge}
            </div>
            <h2
              style={{
                fontFamily: "var(--font-display)",
                fontWeight: 800,
                fontSize: "clamp(30px, 3.5vw, 48px)",
                color: "#fff",
                lineHeight: 1.12,
                letterSpacing: "-0.02em",
                marginBottom: 20,
              }}
            >
              {t.wallet.title}
              <br />
              <span className="text-gradient">{t.wallet.titleAccent}</span>
            </h2>
            <p
              style={{
                color: "rgba(255,255,255,0.5)",
                fontSize: 16,
                lineHeight: 1.75,
                marginBottom: 32,
                fontFamily: "var(--font-body)",
              }}
            >
              {t.wallet.description}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {t.wallet.items.map((feature, index) => {
                const color = walletColors[index];
                return (
                <div key={feature.title} className="glass card-hover" style={{ borderRadius: 16, padding: 18 }}>
                  <div
                    style={{
                      width: 38,
                      height: 38,
                      borderRadius: 10,
                      background: `${color}18`,
                      border: `1px solid ${color}30`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      marginBottom: 12,
                      color,
                    }}
                  >
                    <Icon d={walletIcons[feature.key as keyof typeof walletIcons]} size={18} />
                  </div>
                  <div
                    style={{
                      fontFamily: "var(--font-display)",
                      fontWeight: 600,
                      fontSize: 14,
                      color: "#fff",
                      marginBottom: 4,
                    }}
                  >
                    {feature.title}
                  </div>
                  <div style={{ fontFamily: "var(--font-body)", fontSize: 12, color: "rgba(255,255,255,0.4)", lineHeight: 1.5 }}>
                    {feature.desc}
                  </div>
                </div>
                );
              })}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
