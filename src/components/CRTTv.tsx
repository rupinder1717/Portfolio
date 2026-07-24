import { useEffect, useRef } from "react";
import gsap from "gsap";
import { TextPlugin } from "gsap/TextPlugin";
import { profile } from "../data/content";
import "./CRTTv.css";

gsap.registerPlugin(TextPlugin);

export default function CRTTv() {
  const tvRef = useRef<HTMLDivElement>(null);
  const bootRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const barFillRef = useRef<HTMLDivElement>(null);
  const line1Ref = useRef<HTMLParagraphElement>(null);
  const line2Ref = useRef<HTMLParagraphElement>(null);
  const line3Ref = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const tv = tvRef.current;
    const boot = bootRef.current;
    const content = contentRef.current;
    if (!tv || !boot || !content) return;

    gsap.set([boot, content, ...gsap.utils.toArray<HTMLElement>(".tv__reveal")], {
      clearProps: "all",
    });

    if (reduceMotion) {
      gsap.set(boot, { display: "none" });
      gsap.set(content, { opacity: 1 });
      return;
    }

    gsap.set(content, { opacity: 0 });
    gsap.set([line1Ref.current, line2Ref.current, line3Ref.current], { text: "" });
    if (barFillRef.current) gsap.set(barFillRef.current, { scaleX: 0 });

    const tl = gsap.timeline({ delay: 0.15 });

    // Power on: degauss wobble + brightness ramp
    tl.fromTo(
      tv,
      { filter: "brightness(0) saturate(0)", scale: 0.985 },
      { filter: "brightness(1) saturate(1)", scale: 1, duration: 0.5, ease: "power1.out" }
    )
      // Boot text typewriter
      .to(line1Ref.current, { text: "Rupinder Kaur — Portfolio", duration: 0.55, ease: "none" }, "+=0.1")
      .to(line2Ref.current, { text: "Software Engineer, Full-Stack Developer", duration: 0.6, ease: "none" }, "+=0.05")
      .to(line3Ref.current, { text: "Version 1.0", duration: 0.25, ease: "none" }, "+=0.05")
      // Progress bar fill
      .to(barFillRef.current, { scaleX: 1, duration: 0.9, ease: "steps(14)" }, "+=0.1")
      // Flicker glitch, then swap boot -> hero content
      .to(tv, { opacity: 0.4, duration: 0.05, repeat: 3, yoyo: true }, "+=0.2")
      .to(boot, { opacity: 0, duration: 0.25, ease: "power1.in" }, "-=0.1")
      .set(boot, { display: "none" })
      .to(content, { opacity: 1, duration: 0.5, ease: "power2.out" }, "-=0.05")
      .from(
        ".tv__reveal",
        { opacity: 0, y: 14, duration: 0.5, stagger: 0.07, ease: "power2.out" },
        "-=0.3"
      );

    // Idle flicker: rare, subtle brightness dip
    const idleFlicker = () => {
      gsap.to(tv, {
        opacity: 0.85,
        duration: 0.06,
        yoyo: true,
        repeat: 1,
        onComplete: () => {
          idleTimeout = window.setTimeout(idleFlicker, 4000 + Math.random() * 6000);
        },
      });
    };
    let idleTimeout = window.setTimeout(idleFlicker, 5000 + Math.random() * 4000);

    return () => {
      tl.kill();
      window.clearTimeout(idleTimeout);
    };
  }, []);

  // Subtle mouse-driven 3D tilt, desktop pointer only
  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const tv = tvRef.current;
    if (!tv) return;

    const onMove = (e: MouseEvent) => {
      const rx = ((e.clientY / window.innerHeight) - 0.5) * -6;
      const ry = ((e.clientX / window.innerWidth) - 0.5) * 8;
      tv.style.setProperty("--rx", `${rx}deg`);
      tv.style.setProperty("--ry", `${ry}deg`);
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  const goToProjects = (e: React.MouseEvent) => {
    e.preventDefault();
    document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
  };

  const [firstName, ...restName] = profile.name.split(" ");
  const surname = restName.join(" ");
  const year = new Date().getFullYear();

  return (
    <div className="tv" ref={tvRef}>
      <div className="tv__bezel">
        <div className="tv__screen">
          <div className="tv__boot" ref={bootRef}>
            <div className="tv__boot-logo" aria-hidden="true">
              RK
            </div>
            <p className="tv__boot-line" ref={line1Ref} />
            <p className="tv__boot-line tv__boot-line--sub" ref={line2Ref} />
            <p className="tv__boot-line tv__boot-line--sub" ref={line3Ref} />
            <div className="tv__boot-bar">
              <div className="tv__boot-bar-fill" ref={barFillRef} />
            </div>
            <p className="tv__boot-copyright">
              Copyright (c) Rupinder Kaur, {year}. All rights reserved.
            </p>
          </div>

          <div className="tv__content" ref={contentRef}>
            <h2 className="tv__greeting tv__reveal">Hello! I'm</h2>
            <h1 className="tv__name">
              <span className="tv__name-line tv__reveal" data-text={firstName}>
                {firstName}
              </span>
              {surname && (
                <span
                  className="tv__name-line tv__name-line--accent tv__reveal"
                  data-text={surname}
                >
                  {surname}
                </span>
              )}
            </h1>
            <div className="tv__info tv__reveal">
              <span className="tv__role tv__role--primary">Software Engineer</span>
              <span className="tv__role-sep">/</span>
              <span className="tv__role tv__role--ghost">Full-Stack Developer</span>
            </div>
            <p className="tv__sub tv__reveal">{profile.tagline}</p>
            <div className="tv__cta-row tv__reveal">
              <a className="tv__cta" href="#projects" onClick={goToProjects}>
                View projects
              </a>
              <a className="tv__cta tv__cta--ghost" href={`mailto:${profile.email}`}>
                Get in touch
              </a>
            </div>
          </div>

          <div className="tv__crt-effects" aria-hidden="true">
            <div className="tv__curvature" />
            <div className="tv__phosphor-glow" />
            <div className="tv__scanlines" />
            <div className="tv__grain" />
            <div className="tv__vignette" />
          </div>
        </div>
        <div className="tv__label">
          <span className="tv__label-dot" />
          RK—TV, 14&Prime;
        </div>
      </div>
      <div className="tv__stand" aria-hidden="true" />
    </div>
  );
}
