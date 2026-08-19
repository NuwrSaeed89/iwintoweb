import { SmoothLink } from "@/components/ui/SmoothLink";
import type { Locale } from "@/i18n/config";
import { pathFor } from "@/i18n/config";

type LogoProps = {
  size?: "sm" | "md";
  locale?: Locale;
};

export function Logo({ size = "sm", locale = "en" }: LogoProps) {
  const box = size === "md" ? "w-9 h-9 rounded-xl" : "w-8 h-8 rounded-lg";
  const mark = size === "md" ? 15 : 14;
  const name = size === "md" ? 19 : 18;

  return (
    <SmoothLink href={pathFor(locale, "/")} className="logo-link flex items-center gap-2.5">
      <div
        className={`${box} logo-mark flex items-center justify-center`}
        style={{ background: "linear-gradient(135deg, #0088FF, #00C6FF)" }}
      >
        <span
          style={{
            fontFamily: "var(--font-display)",
            fontWeight: 800,
            fontSize: mark,
            color: "#fff",
          }}
        >
          iW
        </span>
      </div>
      <span
        style={{
          fontFamily: "var(--font-display)",
          fontWeight: 700,
          fontSize: name,
          color: "#fff",
        }}
      >
        i<span style={{ color: "#0088FF" }}>Winto</span>
      </span>
    </SmoothLink>
  );
}
