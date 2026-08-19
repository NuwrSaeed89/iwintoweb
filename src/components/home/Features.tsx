"use client";

import { useEffect, useRef, useState } from "react";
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

const STEP_MS = 4200;

export function Features({ t }: { t: Messages }) {
  const items = t.features.items;
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const remainingRef = useRef(STEP_MS);
  const startedRef = useRef(0);

  useEffect(() => {
    remainingRef.current = STEP_MS;
    startedRef.current = Date.now();
  }, [active]);

  useEffect(() => {
    if (paused) {
      remainingRef.current -= Date.now() - startedRef.current;
      return;
    }

    startedRef.current = Date.now();
    const timer = window.setTimeout(() => {
      setActive((current) => (current + 1) % items.length);
    }, Math.max(remainingRef.current, 80));
    return () => window.clearTimeout(timer);
  }, [active, paused, items.length]);

  return (
    <section id="features" className="relative py-16 md:py-24 lg:py-32 mesh-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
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
              fontSize: "clamp(28px, 8vw, 54px)",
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

        <div
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-5"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          {items.map((feature, index) => {
            const color = featureColors[index];
            const isActive = active === index;
            return (
              <button
                key={feature.key}
                type="button"
                className={`feature-card glass${isActive ? " is-active" : ""}`}
                onClick={() => setActive(index)}
                aria-pressed={isActive}
                style={{
                  ["--feature-color" as string]: color,
                  textAlign: "start",
                }}
              >
                <div className="feature-card-progress" aria-hidden="true">
                  {isActive && (
                    <span
                      key={active}
                      className={`feature-card-progress-bar${paused ? " is-paused" : ""}`}
                    />
                  )}
                </div>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "flex-start",
                    marginBottom: 18,
                  }}
                >
                  <div className="feature-card-icon">
                    <Icon d={featureIcons[feature.key as keyof typeof featureIcons]} size={22} />
                  </div>
                  <span className="feature-card-tag">{feature.tag}</span>
                </div>
                <div className="feature-card-step">{String(index + 1).padStart(2, "0")}</div>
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
              </button>
            );
          })}
        </div>

        <div
          className="feature-stepper"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          {items.map((feature, index) => {
            const color = featureColors[index];
            const isActive = active === index;
            const isDone = index < active;
            return (
              <div key={feature.key} className="feature-step-wrap">
                {index > 0 && (
                  <div className={`feature-step-line${isDone || isActive ? " is-on" : ""}`} />
                )}
                <button
                  type="button"
                  className={`feature-step${isActive ? " is-active" : ""}${isDone ? " is-done" : ""}`}
                  onClick={() => setActive(index)}
                  aria-current={isActive ? "step" : undefined}
                  style={{ ["--feature-color" as string]: color }}
                >
                  <span className="feature-step-index">{String(index + 1).padStart(2, "0")}</span>
                  <span className="feature-step-label">{feature.tag}</span>
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
