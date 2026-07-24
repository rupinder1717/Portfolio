import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./ScreenOverlay.css";

gsap.registerPlugin(ScrollTrigger);

/**
 * Persistent page-wide CRT texture: faint scanlines, grain and vignette
 * sitting above every section so the whole site reads as "one screen".
 * The `screen-overlay__frame` bezel border stays invisible until the hero's
 * TV finishes its scroll-driven zoom, then crossfades in and stays fixed
 * for the rest of the site — so About/Projects/Skills/Contact all read as
 * appearing *inside* the TV rather than as a plain page below it.
 */
export default function ScreenOverlay() {
  const frameRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const frame = frameRef.current;
    if (!frame) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      gsap.set(frame, { opacity: 1 });
      return;
    }

    gsap.set(frame, { clearProps: "all" });
    gsap.set(frame, { opacity: 0 });

    const st = ScrollTrigger.create({
      trigger: ".hero",
      start: "top top",
      end: "+=70%",
      scrub: true,
      onUpdate: (self) => {
        const p = gsap.utils.clamp(0, 1, (self.progress - 0.85) / 0.15);
        gsap.set(frame, { opacity: p });
      },
    });

    return () => {
      st.kill();
    };
  }, []);

  return (
    <div className="screen-overlay" aria-hidden="true">
      <div className="screen-overlay__scanlines" />
      <div className="screen-overlay__grain" />
      <div className="screen-overlay__vignette" />
      <div className="screen-overlay__frame" ref={frameRef} />
    </div>
  );
}
