import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { TextPlugin } from "gsap/TextPlugin";
import { profile } from "../data/content";
import "./Contact.css";

gsap.registerPlugin(ScrollTrigger, TextPlugin);

export default function Contact() {
  const rootRef = useRef<HTMLDivElement>(null);
  const line1Ref = useRef<HTMLSpanElement>(null);
  const line2Ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!rootRef.current) return;
    const line1 = line1Ref.current;
    const line2 = line2Ref.current;
    if (!line1 || !line2) return;

    const fadeTargets = ".contact__cta, .contact__socials";
    gsap.set([fadeTargets, line1, line2], { clearProps: "all" });
    gsap.set([line1, line2], { text: "" });

    const tl = gsap.timeline({
      scrollTrigger: { trigger: rootRef.current, start: "top 75%" },
    });

    tl.to(line1, { text: "Have a project in mind?", duration: 0.7, ease: "none" })
      .to(line2, { text: "Let's talk.", duration: 0.4, ease: "none" }, "+=0.15")
      .from(fadeTargets, { opacity: 0, y: 20, duration: 0.6, stagger: 0.12, ease: "power2.out" }, "-=0.1");

    return () => {
      tl.scrollTrigger?.kill();
      tl.kill();
    };
  }, []);

  return (
    <section id="contact" className="contact" ref={rootRef}>
      <div className="contact__inner">
        <p className="section-label">04 — Contact</p>
        <h2 className="contact__title">
          <span className="contact__title-line" ref={line1Ref} />
          <span className="contact__title-line contact__title-line--cursor" ref={line2Ref} />
        </h2>
        <a className="contact__cta" href={`mailto:${profile.email}`}>
          {profile.email}
        </a>
        <div className="contact__socials">
          {profile.social.map((s) => (
            <a key={s.label} href={s.href} target="_blank" rel="noreferrer">
              {s.label}
            </a>
          ))}
        </div>
      </div>
      <footer className="footer">
        <span>
          © {new Date().getFullYear()} {profile.name}
        </span>
      </footer>
    </section>
  );
}
