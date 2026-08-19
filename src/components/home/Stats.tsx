import { Reveal } from "@/components/ui/Reveal";
import type { Messages } from "@/i18n/dictionaries";

export function Stats({ t }: { t: Messages }) {
  return (
    <section
      className="py-16 md:py-24 relative overflow-hidden"
      style={{ background: "linear-gradient(135deg, #0088FF 0%, #2563EB 40%, #3F37C9 100%)" }}
    >
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.06) 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {t.stats.map((stat, index) => (
            <Reveal key={stat.label} delay={index * 90} className="text-center">
              <div
                style={{
                  fontFamily: "var(--font-display)",
                  fontWeight: 800,
                  fontSize: "clamp(28px, 4vw, 48px)",
                  color: "#fff",
                  letterSpacing: "-0.02em",
                }}
              >
                {stat.value}
              </div>
              <div
                style={{
                  fontFamily: "var(--font-display)",
                  fontWeight: 600,
                  fontSize: 15,
                  color: "rgba(255,255,255,0.85)",
                  marginTop: 6,
                }}
              >
                {stat.label}
              </div>
              <div
                style={{
                  fontFamily: "var(--font-body)",
                  fontSize: 12,
                  color: "rgba(255,255,255,0.55)",
                  marginTop: 3,
                }}
              >
                {stat.sub}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
