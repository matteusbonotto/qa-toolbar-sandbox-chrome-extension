import { useEffect, useRef } from "react";

interface Grain {
  x: number;
  y: number;
  size: number;
  depth: number;
  drift: number;
  phase: number;
  alpha: number;
}

// Sparse sand grains behind the hero (the product is a sandbox; the logo is a sand castle).
// Replaces the old full-page "particles.js" network. Rules it follows on purpose:
// - hero only, never on legal or utility pages;
// - grains fall slowly and shift with scroll by depth (near grains move more = parallax);
// - one rAF loop, paused while the hero is off screen or the tab is hidden;
// - prefers-reduced-motion: drawn once, no loop, no scroll coupling;
// - DPR handled with setTransform (reset each resize) so scaling never accumulates;
// - colours come from CSS tokens (canvas `color` and zero-width `border-color`, which the browser
//   resolves to rgb even through light-dark()), re-read on theme change.
export function SandField() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const darkScheme = window.matchMedia("(prefers-color-scheme: dark)");
    let grains: Grain[] = [];
    let width = 0;
    let height = 0;
    let colorA = "";
    let colorB = "";
    let frame = 0;
    let visible = true;
    let last = performance.now();

    function readColors() {
      const style = getComputedStyle(canvas!);
      colorA = style.color;
      colorB = style.borderTopColor || colorA;
    }

    function seed() {
      // Roughly one grain per 11k px², capped: sparse on purpose, it is texture, not a show.
      const count = Math.min(90, Math.round((width * height) / 11000));
      grains = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        size: 1 + Math.random() * 2.2,
        depth: 0.2 + Math.random() * 0.8,
        drift: 4 + Math.random() * 10,
        phase: Math.random() * Math.PI * 2,
        alpha: 0.25 + Math.random() * 0.55,
      }));
    }

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas!.clientWidth;
      height = canvas!.clientHeight;
      canvas!.width = Math.round(width * dpr);
      canvas!.height = Math.round(height * dpr);
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
      seed();
      draw(0);
    }

    function draw(time: number) {
      ctx!.clearRect(0, 0, width, height);
      const scroll = reduceMotion.matches ? 0 : window.scrollY;
      for (const [index, grain] of grains.entries()) {
        const sway = reduceMotion.matches ? 0 : Math.sin(time / 1600 + grain.phase) * 3 * grain.depth;
        const y = (((grain.y - scroll * grain.depth * 0.35) % height) + height) % height;
        ctx!.globalAlpha = grain.alpha;
        ctx!.fillStyle = index % 3 === 0 ? colorB : colorA;
        ctx!.fillRect(grain.x + sway, y, grain.size, grain.size);
      }
      ctx!.globalAlpha = 1;
    }

    function tick(now: number) {
      frame = 0;
      if (!visible || document.hidden || reduceMotion.matches) return;
      const elapsed = Math.min(now - last, 64) / 1000;
      last = now;
      for (const grain of grains) {
        grain.y += grain.drift * grain.depth * elapsed;
        if (grain.y > height) grain.y -= height;
      }
      draw(now);
      frame = requestAnimationFrame(tick);
    }

    function start() {
      if (frame || reduceMotion.matches) return;
      last = performance.now();
      frame = requestAnimationFrame(tick);
    }

    function stop() {
      if (frame) cancelAnimationFrame(frame);
      frame = 0;
    }

    function onThemeChange() {
      readColors();
      draw(performance.now());
    }

    function onMotionChange() {
      if (reduceMotion.matches) {
        stop();
        draw(0);
      } else start();
    }

    function onVisibility() {
      if (document.hidden) stop();
      else start();
    }

    readColors();
    resize();

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(canvas);
    const visibilityObserver = new IntersectionObserver(([entry]) => {
      visible = Boolean(entry?.isIntersecting);
      if (visible) start();
      else stop();
    });
    visibilityObserver.observe(canvas);
    // Watches only the theme attribute; this effect never writes to <html>, so it cannot loop.
    const themeObserver = new MutationObserver(onThemeChange);
    themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    darkScheme.addEventListener("change", onThemeChange);
    reduceMotion.addEventListener("change", onMotionChange);
    document.addEventListener("visibilitychange", onVisibility);
    start();

    return () => {
      stop();
      resizeObserver.disconnect();
      visibilityObserver.disconnect();
      themeObserver.disconnect();
      darkScheme.removeEventListener("change", onThemeChange);
      reduceMotion.removeEventListener("change", onMotionChange);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return <canvas ref={canvasRef} className="qts-sand-field" aria-hidden="true" />;
}
