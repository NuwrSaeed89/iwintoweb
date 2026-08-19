"use client";

import { useState } from "react";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { icons } from "@/lib/icons";
import type { Messages } from "@/i18n/dictionaries";

export function FaqAccordion({ t }: { t: Messages }) {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="flex flex-col gap-3">
      {t.faq.items.map((item, index) => {
        const isOpen = open === index;
        return (
          <Reveal key={item.q} delay={index * 50}>
            <div className="glass" style={{ borderRadius: 16, overflow: "hidden" }}>
              <button
                onClick={() => setOpen(isOpen ? null : index)}
                style={{
                  width: "100%",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  gap: 16,
                  padding: "16px 16px",
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  textAlign: "start",
                }}
              >
                <span style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 16, color: "#fff", overflowWrap: "anywhere" }}>
                  {item.q}
                </span>
                <Icon
                  d={icons.chevron}
                  size={18}
                  style={{
                    color: "#4895EF",
                    transform: isOpen ? "rotate(180deg)" : "rotate(0deg)",
                    transition: "transform 0.35s cubic-bezier(0.22, 1, 0.36, 1)",
                    flexShrink: 0,
                  }}
                />
              </button>
              <div className={`faq-panel${isOpen ? " is-open" : ""}`}>
                <div className="faq-panel-inner">
                  <p
                    style={{
                      padding: "0 20px 18px",
                      fontFamily: "var(--font-body)",
                      fontSize: 15,
                      color: "rgba(255,255,255,0.5)",
                      lineHeight: 1.7,
                    }}
                  >
                    {item.a}
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        );
      })}
    </div>
  );
}
