const NAV_OFFSET = 88;
const HASH_QUEUE_KEY = "iwinto-nav-hash";

let rafId = 0;

function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function easeOutCubic(t: number) {
  return 1 - (1 - t) ** 3;
}

export function queueHash(hash: string) {
  try {
    sessionStorage.setItem(HASH_QUEUE_KEY, hash);
  } catch {
    /* ignore */
  }
}

export function takeQueuedHash() {
  try {
    const hash = sessionStorage.getItem(HASH_QUEUE_KEY) ?? "";
    if (hash) sessionStorage.removeItem(HASH_QUEUE_KEY);
    return hash;
  } catch {
    return "";
  }
}

export function getHashFromHref(href: string) {
  const index = href.indexOf("#");
  return index >= 0 ? href.slice(index + 1) : "";
}

function markDestination(el: HTMLElement) {
  el.classList.remove("nav-destination");
  void el.offsetWidth;
  el.classList.add("nav-destination");
  window.setTimeout(() => el.classList.remove("nav-destination"), 1200);
}

export function scrollToY(targetY: number, onDone?: () => void) {
  const start = window.scrollY;
  const maxY = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
  const target = Math.max(0, Math.min(targetY, maxY));
  const distance = target - start;

  if (rafId) cancelAnimationFrame(rafId);

  if (prefersReducedMotion() || Math.abs(distance) < 2) {
    window.scrollTo(0, target);
    onDone?.();
    return;
  }

  const duration = Math.min(1100, Math.max(480, Math.abs(distance) * 0.55));
  const startTime = performance.now();
  const html = document.documentElement;
  const previousBehavior = html.style.scrollBehavior;
  html.style.scrollBehavior = "auto";

  const tick = (now: number) => {
    const t = Math.min(1, (now - startTime) / duration);
    window.scrollTo(0, start + distance * easeOutCubic(t));
    if (t < 1) {
      rafId = requestAnimationFrame(tick);
      return;
    }
    rafId = 0;
    html.style.scrollBehavior = previousBehavior;
    onDone?.();
  };

  rafId = requestAnimationFrame(tick);
}

export function scrollToHash(hash: string) {
  const id = hash.replace(/^#/, "");
  if (!id) {
    scrollToY(0);
    return true;
  }

  const el = document.getElementById(id);
  if (!el) return false;

  const target = el.getBoundingClientRect().top + window.scrollY - NAV_OFFSET;
  scrollToY(target, () => markDestination(el));
  return true;
}

export function scrollToHashWhenReady(hash: string, attempts = 24) {
  if (scrollToHash(hash) || attempts <= 0) return;
  requestAnimationFrame(() => scrollToHashWhenReady(hash, attempts - 1));
}
