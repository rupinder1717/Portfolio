import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import CRTTv from "./CRTTv";
import "./Hero.css";

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const tv = section.querySelector<HTMLElement>(".tv");
    const content = section.querySelector<HTMLElement>(".tv__content");
    const stand = section.querySelector<HTMLElement>(".tv__stand");
    const label = section.querySelector<HTMLElement>(".tv__label");
    const hint = section.querySelector<HTMLElement>(".hero__scroll-hint");
    const veil = section.querySelector<HTMLElement>(".hero__veil");
    if (!tv || !content) return;

    const targets = [tv, content, stand, label, hint, veil].filter(Boolean) as HTMLElement[];
    gsap.set(targets, { clearProps: "all" });

    // Pin the hero and use the scroll to push the camera into the screen.
    // The name/tagline defocus (blur + shrink, not opacity — the boot
    // sequence already owns .tv__content's opacity) and drop out of the
    // frame early, then the empty screen grows to fill the viewport. From
    // there the jump below hands off into ContentScreen — a second screen
    // panel that every later section actually renders inside.
    //
    // Pinning always reserves the hero's own natural height in the
    // document on top of the extra scroll range, so there'd otherwise be
    // roughly a viewport's worth of "nothing happening" scroll between the
    // zoom finishing and About appearing. Rather than live with that gap,
    // a brief flash masks an instant jump straight to the next section
    // (and, in reverse, straight back to where the zoom should resume) —
    // so About comes right after the zoom, with no extra scrolling needed.
    const flash = () => {
      if (!veil) return;
      gsap.fromTo(
        veil,
        { opacity: 0 },
        { opacity: 0.85, duration: 0.12, yoyo: true, repeat: 1, ease: "power1.inOut" }
      );
    };

    const jumpToAbout = () => {
      const about = document.getElementById("about");
      if (!about) return;
      const targetY = about.getBoundingClientRect().top + window.scrollY;
      if (window.scrollY < targetY) window.scrollTo({ top: targetY, behavior: "auto" });
    };

    const jumpToPinEnd = () => {
      const st = tl.scrollTrigger;
      if (!st) return;
      if (window.scrollY > st.end) window.scrollTo({ top: st.end, behavior: "auto" });
    };

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: "top top",
        end: "+=70%",
        scrub: 0.8,
        pin: true,
        onLeave: () => {
          flash();
          window.setTimeout(jumpToAbout, 90);
        },
        onEnterBack: () => {
          flash();
          window.setTimeout(jumpToPinEnd, 90);
        },
      },
    });

    tl.to(content, { filter: "blur(18px)", scale: 0.82, duration: 0.22, ease: "power1.in" }, 0)
      .set(content, { visibility: "hidden" }, 0.24)
      .to([stand, label], { opacity: 0, duration: 0.14 }, 0)
      .to(hint, { opacity: 0, duration: 0.1 }, 0)
      .to(tv, { scale: 2.6, duration: 1, ease: "power2.inOut" }, 0.05);

    // Scrolling up from deep inside About would otherwise walk back through
    // that same dead stretch before the hero's own boundary ever fires —
    // catch it as soon as About's top passes the viewport top going up.
    const aboutTrigger = document.getElementById("about");
    const aboutST = aboutTrigger
      ? ScrollTrigger.create({
          trigger: aboutTrigger,
          start: "top top",
          onLeaveBack: () => {
            flash();
            window.setTimeout(jumpToPinEnd, 90);
          },
        })
      : null;

    return () => {
      tl.scrollTrigger?.kill();
      tl.kill();
      aboutST?.kill();
      if (veil) gsap.killTweensOf(veil);
    };
  }, []);

  return (
    <section id="home" className="hero" ref={sectionRef}>
      <CRTTv />
      <div className="hero__veil" aria-hidden="true" />
      <div className="hero__scroll-hint">
        <span /> scroll
      </div>
    </section>
  );
}
