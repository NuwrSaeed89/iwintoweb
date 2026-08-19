import type { ReactNode } from "react";

type PageHeroProps = {
  badge: string;
  title: ReactNode;
  description: string;
};

export function PageHero({ badge, title, description }: PageHeroProps) {
  return (
    <section
      className="relative overflow-hidden pt-24 pb-12 md:pt-32 md:pb-20"
      style={{
        background: "linear-gradient(160deg, #050c1a 0%, #0B1220 40%, #0f1d35 70%, #050c1a 100%)",
      }}
    >
      <div
        className="orb animate-orb"
        style={{ width: 500, height: 500, background: "rgba(0,136,255,0.12)", top: "-120px", left: "-80px" }}
      />
      <div
        className="orb animate-orb-alt"
        style={{
          width: 360,
          height: 360,
          background: "rgba(63,55,201,0.12)",
          bottom: "-80px",
          right: "-60px",
          filter: "blur(100px)",
        }}
      />
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center">
        <div
          className="glass-blue inline-flex items-center gap-2 rounded-full px-4 py-2 mb-6 hero-enter delay-1"
          style={{ fontSize: 13, fontFamily: "var(--font-body)", color: "#4895EF" }}
        >
          {badge}
        </div>
        <h1
          className="hero-enter delay-2"
          style={{
            fontFamily: "var(--font-display)",
            fontWeight: 800,
            fontSize: "clamp(28px, 8vw, 60px)",
            color: "#fff",
            lineHeight: 1.1,
            letterSpacing: "-0.02em",
            marginBottom: 18,
          }}
        >
          {title}
        </h1>
        <p
          className="hero-enter delay-3"
          style={{
            color: "rgba(255,255,255,0.5)",
            fontSize: "clamp(15px, 2.4vw, 18px)",
            lineHeight: 1.7,
            maxWidth: 640,
            margin: "0 auto",
            fontFamily: "var(--font-body)",
          }}
        >
          {description}
        </p>
      </div>
    </section>
  );
}
