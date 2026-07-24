import { useEffect, useRef } from "react";
import gsap from "gsap";
import "./ScreenBackground.css";

/**
 * The "room" behind every section: a deep CRT-blue gradient instead of flat
 * black, with slow interference bands drifting through it. Every so often
 * it shivers — a brief burst of jitter, like an old set losing signal sync
 * for a second — before settling back down. Purely a background layer
 * (z-index 0, behind .page), so the jitter never touches readable content.
 */
export default function ScreenBackground() {
  const bgRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const bg = bgRef.current;
    if (!bg) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    gsap.set(bg, { clearProps: "all" });

    let timeoutId: number;

    const shiver = () => {
      const tl = gsap.timeline({
        onComplete: () => {
          timeoutId = window.setTimeout(shiver, 6000 + Math.random() * 8000);
        },
      });
      tl.to(bg, {
        x: () => gsap.utils.random(-5, 5),
        y: () => gsap.utils.random(-3, 3),
        duration: 0.045,
        repeat: 7,
        yoyo: true,
        ease: "none",
      }).to(bg, { x: 0, y: 0, duration: 0.08, ease: "power1.out" });
    };

    timeoutId = window.setTimeout(shiver, 2500 + Math.random() * 2000);

    return () => {
      window.clearTimeout(timeoutId);
      gsap.killTweensOf(bg);
    };
  }, []);

  return (
    <div className="screen-bg" aria-hidden="true">
      <div className="screen-bg__glow" />
      <div className="screen-bg__field" ref={bgRef}>
        <div className="screen-bg__roll" />
      </div>
    </div>
  );
}
