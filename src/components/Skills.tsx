import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { skills } from "../data/content";
import "./Skills.css";

gsap.registerPlugin(ScrollTrigger);

export default function Skills() {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!rootRef.current) return;

    gsap.set([".skill-group", ".skill-group__list li"], { clearProps: "all" });

    const tweens = [
      gsap.from(".skill-group", {
        opacity: 0,
        x: -24,
        duration: 0.6,
        stagger: 0.1,
        ease: "power2.out",
        scrollTrigger: { trigger: rootRef.current, start: "top 75%" },
      }),
      // Tags pop in one by one like indicator LEDs lighting up.
      gsap.from(".skill-group__list li", {
        opacity: 0,
        scale: 0.5,
        y: 6,
        duration: 0.45,
        stagger: 0.025,
        ease: "back.out(2.4)",
        scrollTrigger: { trigger: rootRef.current, start: "top 70%" },
      }),
    ];

    return () => {
      tweens.forEach((t) => t.scrollTrigger?.kill());
      tweens.forEach((t) => t.kill());
    };
  }, []);

  return (
    <section id="skills" className="skills" ref={rootRef}>
      <div className="skills__inner">
        <p className="section-label">03 — Skills</p>
        <div className="skills__grid">
          {skills.map((g) => (
            <div className="skill-group" key={g.category}>
              <h4 className="skill-group__title">{g.category}</h4>
              <ul className="skill-group__list">
                {g.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
