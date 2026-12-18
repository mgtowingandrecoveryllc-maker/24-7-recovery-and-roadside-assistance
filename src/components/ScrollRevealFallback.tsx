"use client";

import { useEffect } from "react";

const SEL = [
  "main section:not(:first-of-type) h2",
  "main section:not(:first-of-type) .grid > *",
  "main section:not(:first-of-type) .space-y-4 > *",
  "main section:not(:first-of-type) .space-y-5 > *",
  "main section:not(:first-of-type) .space-y-6 > *",
  "main section:not(:first-of-type) [class*='grid-cols-2'] > *",
  "main section:not(:first-of-type) img:not([class*='absolute'])",
  "main article h2",
  "main article h3",
  "main article img",
  "main article blockquote",
  "footer",
].join(",");

export default function ScrollRevealFallback() {
  useEffect(() => {
    if (CSS.supports("animation-timeline", "view()")) return;
    document.body.classList.add("js-scroll-fallback");
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add("scroll-visible");
            io.unobserve(e.target);
          }
        }
      },
      { rootMargin: "0px 0px -10% 0px" },
    );
    document.querySelectorAll(SEL).forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return null;
}
