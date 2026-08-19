"use client";

import { useState } from "react";
import { Reveal } from "@/components/ui/Reveal";
import type { Messages } from "@/i18n/dictionaries";

type InvestmentProps = {
  showIntro?: boolean;
  t: Messages;
};

export function Investment({ showIntro = true, t }: InvestmentProps) {
  const [active, setActive] = useState<"regular" | "partner">("regular");
  const cards = active === "regular" ? t.invest.regularCards : t.invest.partnerCards;

  return (
    <section id="invest" className="py-16 md:py-24 lg:py-32 mesh-bg relative overflow-hidden">
      <div
        className="orb animate-orb"
        style={{ width: 400, height: 400, background: "rgba(0,136,255,0.12)", top: 0, right: 0, filter: "blur(100px)" }}
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        {showIntro && (
          <Reveal className="text-center mb-16">
            <div
              className="glass-blue inline-flex items-center gap-2 rounded-full px-4 py-2 mb-6"
              style={{ fontSize: 13, fontFamily: "var(--font-body)", color: "#4895EF" }}
            >
              {t.invest.badge}
            </div>
            <h2
              style={{
                fontFamily: "var(--font-display)",
                fontWeight: 800,
                fontSize: "clamp(28px, 8vw, 54px)",
                color: "#fff",
                lineHeight: 1.12,
                letterSpacing: "-0.02em",
                marginBottom: 16,
              }}
            >
              {t.invest.title}
              <br />
              <span className="text-gradient">{t.invest.titleAccent}</span>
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
              {t.invest.description}
            </p>
          </Reveal>
        )}

        <div className="flex justify-center mb-10">
          <div className="glass flex flex-col sm:inline-flex w-full sm:w-auto max-w-md sm:max-w-none" style={{ borderRadius: 14, padding: 5 }}>
            {(["regular", "partner"] as const).map((type) => (
              <button
                key={type}
                onClick={() => setActive(type)}
                className="w-full sm:w-auto"
                style={{
                  fontFamily: "var(--font-display)",
                  fontWeight: 600,
                  fontSize: 14,
                  padding: "10px 18px",
                  borderRadius: 10,
                  border: "none",
                  cursor: "pointer",
                  background: active === type ? "linear-gradient(135deg,#0088FF,#00C6FF)" : "transparent",
                  color: active === type ? "#fff" : "rgba(255,255,255,0.5)",
                  transition: "background 0.4s cubic-bezier(0.22, 1, 0.36, 1), color 0.35s ease",
                }}
              >
                {type === "regular" ? t.invest.regular : t.invest.partner}
              </button>
            ))}
          </div>
        </div>

        <div key={active} className="grid sm:grid-cols-2 md:grid-cols-3 gap-6 fade-swap">
          {cards.map((card) => (
            <div
              key={card.tier}
              className="card-hover"
              style={{
                borderRadius: 24,
                  padding: 24,
                background: card.highlight
                  ? "linear-gradient(160deg, rgba(0,136,255,0.2), rgba(63,55,201,0.2))"
                  : "rgba(255,255,255,0.03)",
                border: card.highlight ? "1px solid rgba(0,136,255,0.35)" : "1px solid rgba(255,255,255,0.07)",
                position: "relative",
              }}
            >
              {card.highlight && (
                <div
                  style={{
                    position: "absolute",
                    top: -1,
                    left: "50%",
                    transform: "translateX(-50%)",
                    background: "linear-gradient(135deg,#0088FF,#00C6FF)",
                    borderRadius: "0 0 10px 10px",
                    padding: "3px 16px",
                    fontSize: 11,
                    color: "#fff",
                    fontFamily: "var(--font-body)",
                    fontWeight: 600,
                  }}
                >
                  {t.invest.popular}
                </div>
              )}
              <div
                style={{
                  fontFamily: "var(--font-display)",
                  fontWeight: 800,
                  fontSize: 22,
                  color: "#fff",
                  marginBottom: 8,
                }}
              >
                {card.tier}
              </div>
              <div
                className="text-gradient"
                style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: 32, marginBottom: 8 }}
              >
                {card.range}
              </div>
              <div
                style={{
                  fontFamily: "var(--font-body)",
                  fontSize: 14,
                  color: "rgba(255,255,255,0.5)",
                  marginBottom: 24,
                }}
              >
                {card.ret}
              </div>
              <a
                href="mailto:invest@iwinto.com"
                className="btn-primary"
                style={{
                  display: "block",
                  textAlign: "center",
                  color: "#fff",
                  fontSize: 14,
                  fontWeight: 600,
                  padding: "12px 24px",
                  borderRadius: 12,
                  textDecoration: "none",
                  fontFamily: "var(--font-display)",
                }}
              >
                {t.invest.cta}
              </a>
            </div>
          ))}
        </div>

        <div className="text-center mt-10">
          <p style={{ fontFamily: "var(--font-body)", fontSize: 13, color: "rgba(255,255,255,0.3)" }}>
            {t.invest.footnote}{" "}
            <a href="mailto:invest@iwinto.com" style={{ color: "#4895EF" }}>
              invest@iwinto.com
            </a>{" "}
            · {t.invest.company}
          </p>
        </div>
      </div>
    </section>
  );
}
