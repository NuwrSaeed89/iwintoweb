import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { icons } from "@/lib/icons";
import type { Messages } from "@/i18n/dictionaries";

const highlightColors = ["#0088FF", "#10B981", "#4895EF", "#CDAA63"];

export function Marketplace({ t }: { t: Messages }) {
  return (
    <section id="marketplace" className="py-16 md:py-24 lg:py-32 relative overflow-hidden" style={{ background: "#050c1a" }}>
      <div
        className="orb animate-orb"
        style={{
          width: 500,
          height: 500,
          background: "rgba(63,55,201,0.1)",
          top: "10%",
          right: "-100px",
          filter: "blur(100px)",
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-20 items-center">
          <Reveal variant="left">
            <div
              className="glass-blue inline-flex items-center gap-2 rounded-full px-4 py-2 mb-6"
              style={{ fontSize: 13, fontFamily: "var(--font-body)", color: "#4895EF" }}
            >
              {t.marketplace.badge}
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
              {t.marketplace.title}
              <br />
              <span className="text-gradient">{t.marketplace.titleAccent}</span>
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
              {t.marketplace.description}
            </p>

            <div className="flex flex-col gap-4 mb-10">
              {t.marketplace.highlights.map((item, index) => {
                const color = highlightColors[index];
                return (
                <div key={item} style={{ display: "flex", gap: 12, alignItems: "center" }}>
                  <div
                    style={{
                      width: 22,
                      height: 22,
                      borderRadius: "50%",
                      background: `${color}22`,
                      border: `1px solid ${color}44`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                    }}
                  >
                    <Icon d={icons.check} size={12} style={{ color }} />
                  </div>
                  <span style={{ fontFamily: "var(--font-body)", fontSize: 15, color: "rgba(255,255,255,0.7)" }}>
                    {item}
                  </span>
                </div>
                );
              })}
            </div>

            <div className="flex flex-wrap gap-2">
              {t.marketplace.sectors.map((sector) => (
                <span
                  key={sector}
                  className="glass chip"
                  style={{
                    borderRadius: 8,
                    padding: "6px 14px",
                    fontSize: 12,
                    color: "rgba(255,255,255,0.55)",
                    fontFamily: "var(--font-body)",
                    fontWeight: 500,
                  }}
                >
                  {sector}
                </span>
              ))}
            </div>
          </Reveal>

          <Reveal variant="right" delay={120}>
            <div className="relative">
            <div className="glass p-4 sm:p-6" style={{ borderRadius: 24, border: "1px solid rgba(0,136,255,0.15)" }}>
              <div style={{ display: "flex", gap: 12, alignItems: "center", marginBottom: 20, flexWrap: "wrap" }}>
                <div
                  style={{
                    width: 48,
                    height: 48,
                    borderRadius: 14,
                    background: "linear-gradient(135deg,#0088FF,#3F37C9)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <span style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: 18, color: "#fff" }}>T</span>
                </div>
                <div className="min-w-0 flex-1">
                  <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 16, color: "#fff" }}>
                    {t.marketplace.storeName}
                  </div>
                  <div style={{ fontSize: 12, color: "rgba(255,255,255,0.4)", fontFamily: "var(--font-body)" }}>
                    {t.marketplace.storeMeta}
                  </div>
                </div>
                <span
                  style={{
                    marginInlineStart: "auto",
                    fontSize: 11,
                    background: "#10B98122",
                    color: "#10B981",
                    border: "1px solid #10B98133",
                    borderRadius: 6,
                    padding: "3px 8px",
                    fontFamily: "var(--font-body)",
                  }}
                >
                  {t.marketplace.verified}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3">
                {t.marketplace.products.map((product) => (
                  <div key={product.name} className="glass card-hover" style={{ borderRadius: 14, padding: 14 }}>
                    {product.sale && (
                      <span
                        style={{
                          fontSize: 10,
                          background: "#F7258522",
                          color: "#F72585",
                          border: "1px solid #F7258533",
                          borderRadius: 5,
                          padding: "2px 6px",
                          fontFamily: "var(--font-body)",
                          fontWeight: 600,
                        }}
                      >
                        {product.sale}
                      </span>
                    )}
                    <div style={{ fontSize: 32, margin: "8px 0" }}>{product.img}</div>
                    <div
                      style={{
                        fontFamily: "var(--font-body)",
                        fontSize: 12,
                        color: "rgba(255,255,255,0.7)",
                        marginBottom: 4,
                        lineHeight: 1.4,
                      }}
                    >
                      {product.name}
                    </div>
                    <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 15, color: "#0088FF" }}>
                      {product.price}
                    </div>
                    <div
                      style={{
                        fontSize: 11,
                        color: "rgba(255,255,255,0.3)",
                        fontFamily: "var(--font-body)",
                        marginTop: 2,
                      }}
                    >
                      {product.sold}
                    </div>
                  </div>
                ))}
              </div>

              <div
                className="glass-blue"
                style={{
                  borderRadius: 14,
                  padding: "14px 16px",
                  marginTop: 16,
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <div>
                  <div style={{ fontSize: 11, color: "rgba(255,255,255,0.45)", fontFamily: "var(--font-body)" }}>
                    {t.marketplace.revenue}
                  </div>
                  <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 22, color: "#fff" }}>
                    AED 84,200
                  </div>
                </div>
                <div style={{ textAlign: "end" }}>
                  <div style={{ fontSize: 11, color: "rgba(255,255,255,0.45)", fontFamily: "var(--font-body)" }}>
                    {t.marketplace.growth}
                  </div>
                  <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 22, color: "#10B981" }}>
                    +38%
                  </div>
                </div>
              </div>
            </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
