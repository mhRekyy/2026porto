/**
 * Scroll animations — CSS transitions triggered by IntersectionObserver.
 *
 * Safety rules (see the "Reveal" block in global.css):
 * - Content is only hidden when <html> has the `js` class (set inline in <head>)
 *   AND the visitor has not asked for reduced motion.
 * - If this module never runs, a CSS fail-safe shows everything after 2s.
 * - With prefers-reduced-motion everything is shown immediately, no count-up.
 */
const root = document.documentElement;
root.classList.add("reveal-ready"); // cancels the CSS fail-safe

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const revealEls = Array.from(document.querySelectorAll<HTMLElement>(".reveal"));
const counters = Array.from(document.querySelectorAll<HTMLElement>("[data-count]"));

function showAll() {
  revealEls.forEach((el) => el.classList.add("is-visible"));
}

function countUp(el: HTMLElement) {
  const target = Number(el.dataset.count);
  if (!Number.isFinite(target)) return;
  const duration = 1400;
  const start = performance.now();
  const tick = (now: number) => {
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 4); // easeOutQuart
    el.textContent = String(Math.round(target * eased));
    if (progress < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}

if (reduceMotion || !("IntersectionObserver" in window)) {
  showAll();
} else {
  // Stagger siblings that share a parent (cards in a grid, list items…).
  const groups = new Map<Element, HTMLElement[]>();
  revealEls.forEach((el) => {
    const parent = el.parentElement ?? root;
    groups.set(parent, [...(groups.get(parent) ?? []), el]);
  });
  groups.forEach((items) =>
    items.forEach((el, i) => el.style.setProperty("--reveal-delay", `${Math.min(i, 5) * 80}ms`)),
  );

  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      });
    },
    { rootMargin: "0px 0px -8% 0px", threshold: 0.1 },
  );
  revealEls.forEach((el) => revealObserver.observe(el));

  // Numbers: the real value is in the HTML; reset to 0 only once we know we can animate it.
  const counterObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        countUp(entry.target as HTMLElement);
        counterObserver.unobserve(entry.target);
      });
    },
    { threshold: 0.6 },
  );
  counters.forEach((el) => {
    const rect = el.getBoundingClientRect();
    const alreadyInView = rect.top < window.innerHeight && rect.bottom > 0;
    if (!alreadyInView) el.textContent = "0";
    counterObserver.observe(el);
  });
}
