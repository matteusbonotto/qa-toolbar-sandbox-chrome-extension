import { useEffect } from "react";

// One rAF loop drives every scroll effect on the page. Elements opt in by attribute:
//  [data-parallax]         --qts-px in [-1, 1]: -1 entering at the bottom, 0 centred, 1 leaving at the top.
//  [data-scroll-progress]  --qts-p in [0, 1] across its sticky track (height minus the pinned
//                          [data-sticky-stage]); when nothing is pinned (phone), across its own height.
//  [data-steps]            data-step = how many [data-step-item] children passed 60% of the viewport.
//  [data-velocity]         marquee: --qts-x (offset, px) and --qts-skew (deg) from scroll velocity.
//  [data-tone="ice"]       sections that fade the fixed .qts-backdrop ice layer in by how much of the
//                          viewport centre they cover. Navy stays a solid band (marquee, footer): a
//                          page-wide navy fade would put the neighbours' dark text on navy (AA).
//  [data-stagger]          revealed once like <Reveal>, so its children can enter one by one.
// An IntersectionObserver keeps the set of visible elements, so a frame only measures those. Every
// rect is read before anything is written (no layout thrash) and only transform/opacity and custom
// properties change. Native scroll only. Reduced motion: transforms cleared, tones and steps stay
// (a colour crossfade is not movement), the marquee stops.
const SELECTOR = "[data-parallax],[data-scroll-progress],[data-steps],[data-velocity],[data-tone]";

const clamp = (value: number, min = 0, max = 1) => Math.min(max, Math.max(min, value));

export function useScrollEffects() {
  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const visible = new Set<HTMLElement>();
    let frame = 0;
    let lastY = window.scrollY;
    let velocity = 0;
    let direction = 1;
    let offset = 0;

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const element = entry.target as HTMLElement;
          if (entry.isIntersecting) visible.add(element);
          else visible.delete(element);
        });
        schedule();
      },
      { rootMargin: "200px 0px" },
    );
    const elements = document.querySelectorAll<HTMLElement>(SELECTOR);
    elements.forEach((element) => io.observe(element));

    // Stagger groups: hidden by script only when off screen at load, like Reveal.
    const staggerIo = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          (entry.target as HTMLElement).dataset.reveal = "in";
          staggerIo.unobserve(entry.target);
        });
      },
      { rootMargin: "0px 0px -10% 0px" },
    );
    if (!reduceMotion.matches) {
      document.querySelectorAll<HTMLElement>("[data-stagger]").forEach((element) => {
        if (element.getBoundingClientRect().top < window.innerHeight) return;
        element.dataset.reveal = "pending";
        staggerIo.observe(element);
      });
    }

    function update() {
      frame = 0;
      const viewport = window.innerHeight;
      const reduce = reduceMotion.matches;
      const y = window.scrollY;
      velocity = velocity * 0.85 + (y - lastY) * 0.15;
      lastY = y;
      if (Math.abs(velocity) > 0.5) direction = Math.sign(velocity);

      // Read phase.
      const reads: Array<() => void> = [];
      let ice = 0;
      const band = viewport * 0.25;
      const centre = viewport / 2;
      let marqueeAlive = false;

      visible.forEach((element) => {
        const rect = element.getBoundingClientRect();
        const data = element.dataset;

        if (data.tone === "ice") {
          const overlap = Math.max(0, Math.min(rect.bottom, centre + band) - Math.max(rect.top, centre - band));
          ice += overlap / (2 * band);
        }

        if (reduce) return;

        if (data.parallax !== undefined) {
          const progress = (centre - (rect.top + rect.height / 2)) / (centre + rect.height / 2);
          const value = clamp(progress, -1, 1).toFixed(3);
          reads.push(() => element.style.setProperty("--qts-px", value));
        }

        if (data.scrollProgress !== undefined) {
          const stage = element.querySelector<HTMLElement>("[data-sticky-stage]");
          const pinnedTrack = rect.height - (stage?.offsetHeight ?? rect.height);
          const track = pinnedTrack > viewport * 0.3 ? pinnedTrack : rect.height;
          const value = clamp(-rect.top / Math.max(1, track)).toFixed(3);
          reads.push(() => element.style.setProperty("--qts-p", value));
        }

        if (data.steps !== undefined) {
          let count = 0;
          element.querySelectorAll<HTMLElement>("[data-step-item]").forEach((item) => {
            if (item.getBoundingClientRect().top < viewport * 0.6) count += 1;
          });
          const value = String(count);
          if (data.step !== value) reads.push(() => (element.dataset.step = value));
        }

        if (data.velocity !== undefined) {
          marqueeAlive = true;
          offset += direction * (1 + Math.abs(velocity) * 0.6);
          const skew = clamp(velocity * -0.4, -12, 12).toFixed(2);
          element.querySelectorAll<HTMLElement>(".qts-marquee-track").forEach((track) => {
            // Each track holds the phrase twice, so wrapping at half its width is seamless.
            const half = track.scrollWidth / 2 || 1;
            const shifted = (((offset * Number(track.dataset.dir ?? 1)) % half) + half) % half;
            const x = (shifted - half).toFixed(1);
            reads.push(() => {
              track.style.setProperty("--qts-x", `${x}px`);
              track.style.setProperty("--qts-skew", `${skew}deg`);
            });
          });
        }
      });

      // Write phase.
      reads.forEach((write) => write());
      const iceLayer = document.querySelector<HTMLElement>(".qts-backdrop [data-tone-layer]");
      if (iceLayer) iceLayer.style.opacity = clamp(ice).toFixed(3);

      // The marquee keeps drifting while on screen; everything else waits for the next scroll.
      if (marqueeAlive && !reduce) schedule();
    }

    function schedule() {
      if (!frame) frame = requestAnimationFrame(update);
    }

    function onMotionChange() {
      if (reduceMotion.matches) {
        elements.forEach((element) => {
          element.style.removeProperty("--qts-px");
          element.style.removeProperty("--qts-p");
        });
      }
      schedule();
    }

    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    reduceMotion.addEventListener("change", onMotionChange);
    return () => {
      if (frame) cancelAnimationFrame(frame);
      io.disconnect();
      staggerIo.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      reduceMotion.removeEventListener("change", onMotionChange);
    };
  }, []);

  // 3D tilt for plan cards (tool rows are full-width list rows, where a tilt reads as a glitch).
  // Fine pointers only, never with reduced motion. Delegated, so cards rendered later need no wiring.
  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)");
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let current: HTMLElement | null = null;

    function reset() {
      current?.style.removeProperty("--rx");
      current?.style.removeProperty("--ry");
      current = null;
    }

    function onMove(event: PointerEvent) {
      if (!fine.matches || reduceMotion.matches || event.pointerType !== "mouse") return;
      const card = (event.target as Element | null)?.closest<HTMLElement>(".qts-plan-card");
      if (card !== current) reset();
      if (!card) return;
      current = card;
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--rx", (((event.clientY - rect.top) / rect.height) * -2 + 1).toFixed(3));
      card.style.setProperty("--ry", (((event.clientX - rect.left) / rect.width) * 2 - 1).toFixed(3));
    }

    document.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", reset);
    return () => {
      document.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", reset);
    };
  }, []);
}
