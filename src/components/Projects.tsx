import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { projects } from "../data/content";
import "./Projects.css";

gsap.registerPlugin(ScrollTrigger);

export default function Projects() {
  const rootRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const hintRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const dragState = useRef({ dragging: false, startX: 0, scrollLeft: 0, moved: false });
  const hintQuick = useRef<{ x: gsap.QuickToFunc; y: gsap.QuickToFunc } | null>(null);

  // Reveal the header + track as whole blocks on scroll-in. Per-card
  // opacity is owned entirely by CSS (.project-card / .is-active) so it
  // isn't fought over by two systems writing the same property.
  useEffect(() => {
    if (!rootRef.current) return;

    const targets = [headerRef.current, trackRef.current];
    gsap.set(targets, { clearProps: "all" });

    const tween = gsap.from(targets, {
      opacity: 0,
      y: 30,
      duration: 0.7,
      stagger: 0.1,
      ease: "power2.out",
      scrollTrigger: { trigger: rootRef.current, start: "top 70%" },
    });

    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && entry.intersectionRatio > 0.6) {
            const idx = cardRefs.current.findIndex((c) => c === entry.target);
            if (idx !== -1) setActiveIndex(idx);
          }
        });
      },
      { root: track, threshold: [0.6] }
    );

    cardRefs.current.forEach((c) => c && observer.observe(c));
    return () => observer.disconnect();
  }, []);

  // Channel-tune flicker: whichever card becomes active gets a brief
  // glitchy brightness/RGB-split flash, like switching to it on a CRT.
  useEffect(() => {
    const card = cardRefs.current[activeIndex];
    if (!card) return;
    card.classList.add("is-tuning");
    const t = window.setTimeout(() => card.classList.remove("is-tuning"), 380);
    return () => window.clearTimeout(t);
  }, [activeIndex]);

  // "Drag" pill that follows the pointer over the carousel — the native
  // cursor is hidden there so this reads as the cursor itself, not a
  // tooltip next to it. Mouse-only; touch devices already drag natively.
  useEffect(() => {
    if (!hintRef.current) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;
    gsap.set(hintRef.current, { xPercent: -50, yPercent: -50, x: -9999, y: -9999, scale: 0.7 });
    hintQuick.current = {
      x: gsap.quickTo(hintRef.current, "x", { duration: 0.35, ease: "power3" }),
      y: gsap.quickTo(hintRef.current, "y", { duration: 0.35, ease: "power3" }),
    };
  }, []);

  const scrollToIndex = (idx: number) => {
    const clamped = Math.max(0, Math.min(projects.length - 1, idx));
    cardRefs.current[clamped]?.scrollIntoView({
      behavior: "smooth",
      inline: "start",
      block: "nearest",
    });
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      scrollToIndex(activeIndex + 1);
    }
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      scrollToIndex(activeIndex - 1);
    }
  };

  const onPointerDown = (e: React.PointerEvent) => {
    const track = trackRef.current;
    if (!track) return;
    dragState.current = {
      dragging: true,
      startX: e.clientX,
      scrollLeft: track.scrollLeft,
      moved: false,
    };
    track.setPointerCapture(e.pointerId);
  };

  const onPointerMove = (e: React.PointerEvent) => {
    const track = trackRef.current;
    const state = dragState.current;
    if (!track || !state.dragging) return;
    const dx = e.clientX - state.startX;
    if (Math.abs(dx) > 4) state.moved = true;
    track.scrollLeft = state.scrollLeft - dx;
  };

  const endDrag = (e: React.PointerEvent) => {
    dragState.current.dragging = false;
    trackRef.current?.releasePointerCapture(e.pointerId);
  };

  const onCardClickCapture = (e: React.MouseEvent) => {
    if (dragState.current.moved) {
      e.preventDefault();
      dragState.current.moved = false;
    }
  };

  const onTrackMouseMove = (e: React.MouseEvent) => {
    hintQuick.current?.x(e.clientX);
    hintQuick.current?.y(e.clientY);
  };

  const onTrackMouseEnter = (e: React.MouseEvent) => {
    if (!hintRef.current || !hintQuick.current) return;
    hintQuick.current.x(e.clientX);
    hintQuick.current.y(e.clientY);
    gsap.to(hintRef.current, { opacity: 1, scale: 1, duration: 0.2, ease: "power2.out" });
  };

  const onTrackMouseLeave = () => {
    if (!hintRef.current) return;
    gsap.to(hintRef.current, { opacity: 0, scale: 0.7, duration: 0.2, ease: "power2.in" });
  };

  return (
    <section id="projects" className="projects" ref={rootRef}>
      <div className="projects__inner">
        <div className="projects__header" ref={headerRef}>
          <p className="section-label">02 — Selected Work</p>
          <div className="projects__nav">
            <span className="projects__count">
              {String(activeIndex + 1).padStart(2, "0")} /{" "}
              {String(projects.length).padStart(2, "0")}
            </span>
            <button
              type="button"
              className="projects__arrow"
              aria-label="Previous project"
              onClick={() => scrollToIndex(activeIndex - 1)}
              disabled={activeIndex === 0}
            >
              ←
            </button>
            <button
              type="button"
              className="projects__arrow"
              aria-label="Next project"
              onClick={() => scrollToIndex(activeIndex + 1)}
              disabled={activeIndex === projects.length - 1}
            >
              →
            </button>
          </div>
        </div>

        <div
          className="projects__track"
          ref={trackRef}
          tabIndex={0}
          role="region"
          aria-label="Project carousel"
          onKeyDown={onKeyDown}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={endDrag}
          onPointerLeave={endDrag}
          onMouseMove={onTrackMouseMove}
          onMouseEnter={onTrackMouseEnter}
          onMouseLeave={onTrackMouseLeave}
        >
          {projects.map((p, i) => (
            <a
              className={`project-card${i === activeIndex ? " is-active" : ""}`}
              key={p.id}
              ref={(el) => {
                cardRefs.current[i] = el;
              }}
              href={p.href ?? "#"}
              target={p.href && p.href !== "#" ? "_blank" : undefined}
              rel="noreferrer"
              onClickCapture={onCardClickCapture}
            >
              <div className="project-card__top">
                <span className="project-card__id">{p.id}</span>
                <span className="project-card__year">{p.year}</span>
              </div>
              <h3 className="project-card__title">{p.title}</h3>
              <p className="project-card__desc">{p.description}</p>
              <ul className="project-card__stack">
                {p.stack.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </a>
          ))}
        </div>
        <div className="projects__drag-hint" ref={hintRef} aria-hidden="true">
          <span className="projects__drag-hint-arrow">←</span>
          Drag
          <span className="projects__drag-hint-arrow">→</span>
        </div>
      </div>
    </section>
  );
}
