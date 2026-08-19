"use client";

import { useEffect, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { isHomePath } from "@/i18n/config";
import { scrollToHashWhenReady, scrollToY, takeQueuedHash } from "@/lib/scrollToHash";

export function PageTransition({ children }: { children: ReactNode }) {
  const pathname = usePathname() || "/";

  useEffect(() => {
    if (!isHomePath(pathname)) return;
    const hash = takeQueuedHash() || window.location.hash.slice(1);
    if (!hash) return;
    const frame = requestAnimationFrame(() => {
      scrollToHashWhenReady(hash);
      const base = pathname.replace(/\/$/, "") || pathname;
      window.history.replaceState(null, "", `${base}#${hash}`);
    });
    return () => cancelAnimationFrame(frame);
  }, [pathname]);

  useEffect(() => {
    const onPop = () => {
      if (!isHomePath(window.location.pathname)) return;
      const hash = window.location.hash.slice(1);
      if (hash) scrollToHashWhenReady(hash);
      else scrollToY(0);
    };

    window.addEventListener("hashchange", onPop);
    window.addEventListener("popstate", onPop);
    return () => {
      window.removeEventListener("hashchange", onPop);
      window.removeEventListener("popstate", onPop);
    };
  }, []);

  return (
    <div key={pathname} className="page-fade">
      {children}
    </div>
  );
}
