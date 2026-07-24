import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import ScreenBackground from "./components/ScreenBackground";
import ScreenOverlay from "./components/ScreenOverlay";
import Nav from "./components/Nav";
import Hero from "./components/Hero";
import About from "./components/About";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import Contact from "./components/Contact";
import "./App.css";

gsap.registerPlugin(ScrollTrigger);

function App() {
  // Every section below the hero registers its own ScrollTrigger on mount,
  // but the hero's pin-spacer (and web fonts loading in) can still shift
  // the document height afterward, leaving those cached trigger positions
  // stale. Force one recalculation once everything has actually settled.
  useEffect(() => {
    const refresh = () => ScrollTrigger.refresh();
    document.fonts?.ready?.then(refresh);
    window.addEventListener("load", refresh);
    const t = window.setTimeout(refresh, 700);
    return () => {
      window.removeEventListener("load", refresh);
      window.clearTimeout(t);
    };
  }, []);

  return (
    <>
      <ScreenBackground />
      <ScreenOverlay />
      <Nav />
      <main className="page">
        <Hero />
        <About />
        <Projects />
        <Skills />
        <Contact />
      </main>
    </>
  );
}

export default App;
