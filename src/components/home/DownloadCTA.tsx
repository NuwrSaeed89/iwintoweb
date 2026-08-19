import { Reveal } from "@/components/ui/Reveal";
import type { Messages } from "@/i18n/dictionaries";

const trustIcons = ["🔒", "🌍", "⭐"];

export function DownloadCTA({ t }: { t: Messages }) {
  return (
    <section className="py-16 md:py-24 lg:py-32 relative overflow-hidden" style={{ background: "#050c1a" }}>
      <div
        className="orb animate-orb"
        style={{
          width: 700,
          height: 700,
          background: "rgba(0,136,255,0.1)",
          top: "50%",
          left: "50%",
          transform: "translate(-50%,-50%)",
          filter: "blur(150px)",
        }}
      />

      <Reveal className="max-w-4xl mx-auto px-4 sm:px-6 text-center relative z-10">
        <h2
          style={{
            fontFamily: "var(--font-display)",
            fontWeight: 800,
            fontSize: "clamp(28px, 8vw, 66px)",
            color: "#fff",
            lineHeight: 1.08,
            letterSpacing: "-0.025em",
            marginBottom: 20,
          }}
        >
          {t.cta.title}
          <br />
          <span className="text-gradient">{t.cta.titleAccent}</span>
        </h2>
        <p
          style={{
            color: "rgba(255,255,255,0.45)",
            fontSize: "clamp(15px, 2.4vw, 18px)",
            maxWidth: 480,
            margin: "0 auto 40px",
            fontFamily: "var(--font-body)",
            lineHeight: 1.7,
          }}
        >
          {t.cta.description}
        </p>

        <div className="flex flex-col sm:flex-row flex-wrap justify-center gap-3 sm:gap-4 mb-12">
          <a
            href="#hero"
            className="btn-primary text-center"
            style={{
              color: "#fff",
              fontSize: 16,
              fontWeight: 700,
              padding: "14px 32px",
              borderRadius: 14,
              fontFamily: "var(--font-display)",
            }}
          >
            {t.cta.ios}
          </a>
          <a
            href="#hero"
            className="btn-ghost text-center"
            style={{
              color: "#fff",
              fontSize: 16,
              fontWeight: 600,
              padding: "14px 32px",
              borderRadius: 14,
              fontFamily: "var(--font-display)",
            }}
          >
            {t.cta.android}
          </a>
        </div>

        <div className="flex justify-center items-center gap-8 flex-wrap">
          {t.cta.trust.map((label, index) => (
            <div key={label} style={{ display: "flex", gap: 8, alignItems: "center" }}>
              <span style={{ fontSize: 18 }}>{trustIcons[index]}</span>
              <span style={{ fontFamily: "var(--font-body)", fontSize: 14, color: "rgba(255,255,255,0.5)" }}>
                {label}
              </span>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
