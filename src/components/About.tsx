import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { about } from "../data/content";
import "./About.css";

gsap.registerPlugin(ScrollTrigger);

export default function About() {
  const rootRef = useRef<HTMLDivElement>(null);
  const statValueRefs = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    if (!rootRef.current) return;

    gsap.set([".about__para", ".about__stat"], { clearProps: "all" });

    const tweens = [
      gsap.from(".about__para", {
        opacity: 0,
        y: 24,
        duration: 0.7,
        stagger: 0.12,
        ease: "power2.out",
        scrollTrigger: { trigger: rootRef.current, start: "top 75%" },
      }),
      gsap.from(".about__stat", {
        opacity: 0,
        y: 16,
        duration: 0.6,
        stagger: 0.1,
        ease: "power2.out",
        scrollTrigger: { trigger: ".about__stats", start: "top 85%" },
      }),
    ];

    // Odometer-style count-up: every digit run inside a stat's value
    // ("18/18", "10/10", "3") ticks up from 0 to its real number once the
    // stats row scrolls into view, like a terminal readout locking in.
    about.stats.forEach((stat, i) => {
      const el = statValueRefs.current[i];
      if (!el) return;
      const original = stat.value;
      const targets = original.match(/\d+/g)?.map(Number);
      if (!targets || targets.length === 0) return;

      const proxy = { p: 0 };
      const tween = gsap.to(proxy, {
        p: 1,
        duration: 1.3,
        ease: "power2.out",
        scrollTrigger: { trigger: ".about__stats", start: "top 85%" },
        onUpdate: () => {
          let n = 0;
          el.textContent = original.replace(/\d+/g, () => String(Math.round(targets[n++] * proxy.p)));
        },
      });
      tweens.push(tween);
    });

    return () => {
      tweens.forEach((t) => t.scrollTrigger?.kill());
      tweens.forEach((t) => t.kill());
    };
  }, []);

  return (
    <section id="about" className="about" ref={rootRef}>
      <div className="about__inner">
        <p className="section-label">01 — About</p>
        <div className="about__body">
          {about.paragraphs.map((p, i) => (
            <p className="about__para" key={i}>
              {p}
            </p>
          ))}
        </div>
        <div className="about__stats">
          {about.stats.map((s, i) => (
            <div className="about__stat" key={s.label}>
              <span
                className="about__stat-value"
                ref={(el) => {
                  statValueRefs.current[i] = el;
                }}
              >
                {s.value}
              </span>
              <span className="about__stat-label">{s.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
