"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import type { ComponentProps, MouseEvent } from "react";
import { isHomePath } from "@/i18n/config";
import { getHashFromHref, queueHash, scrollToHash, scrollToY } from "@/lib/scrollToHash";

type SmoothLinkProps = ComponentProps<typeof Link>;

function hrefToString(href: SmoothLinkProps["href"]) {
  if (typeof href === "string") return href;
  const path = href.pathname ?? "";
  const hash = href.hash ? (href.hash.startsWith("#") ? href.hash : `#${href.hash}`) : "";
  return `${path}${hash}`;
}

export function SmoothLink({ href, onClick, ...props }: SmoothLinkProps) {
  const pathname = usePathname() || "/";
  const router = useRouter();
  const hrefStr = hrefToString(href);
  const hash = getHashFromHref(hrefStr);
  const hrefPath = hrefStr.split("#")[0] || "/";
  const onHome = isHomePath(pathname);
  const toHome = isHomePath(hrefPath);

  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(event);
    if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) {
      return;
    }

    if (onHome && toHome && !hash) {
      event.preventDefault();
      scrollToY(0);
      window.history.pushState(null, "", hrefPath);
      return;
    }

    if (!hash || !toHome) return;

    event.preventDefault();
    const next = `${hrefPath}#${hash}`;

    if (onHome) {
      scrollToHash(hash);
      window.history.pushState(null, "", next);
      return;
    }

    queueHash(hash);
    router.push(hrefPath);
  };

  return <Link href={href} onClick={handleClick} {...props} />;
}
