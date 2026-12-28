import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";

// Scroll reveal as an enhancement only. Content renders visible; the element is put in its
// "pending" (faded, lowered) state by script and only when IntersectionObserver exists and the
// visitor has not asked for reduced motion. If scripting, IO or the callback ever fails, nothing
// stays hidden, which was the bug of the previous Framer version (opacity 0 until intersect).
//
// "div" | "figure" | "section" | "li" only: grid/flex parents here often style their direct child
// by tag/class, so Reveal must be that element itself instead of wrapping it.
type RevealTag = "div" | "figure" | "section" | "li";

interface RevealProps {
  as?: RevealTag;
  delay?: number;
  className?: string;
  id?: string;
  children: ReactNode;
}

export function Reveal({ as: Tag = "div", delay = 0, className, id, children }: RevealProps) {
  const ref = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element || typeof IntersectionObserver === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // Already on screen at mount (the hero, a deep link): show it as is, no flash.
    const rect = element.getBoundingClientRect();
    if (rect.top < window.innerHeight && rect.bottom > 0) return;
    element.dataset.reveal = "pending";
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        element.dataset.reveal = "in";
        observer.disconnect();
      },
      { rootMargin: "0px 0px -10% 0px" },
    );
    observer.observe(element);
    return () => {
      observer.disconnect();
      delete element.dataset.reveal;
    };
  }, []);

  const style = delay ? ({ "--qts-reveal-delay": `${delay}s` } as CSSProperties) : undefined;
  return (
    <Tag ref={ref as never} className={className} id={id} style={style}>
      {children}
    </Tag>
  );
}
