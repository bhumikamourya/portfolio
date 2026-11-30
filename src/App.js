import React, { useEffect } from "react";
import Navigation from "./components/Navigation";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import FeaturesServices from "./components/FeaturesServices";
import Contact from "./components/Contact";
import { initScrollReveal } from "./utils/scrollReveal";

export default function App() {
  useEffect(() => {
    const cleanup = initScrollReveal();
    return cleanup;
  }, []);

  return (
    <div className="app-shell">
      <div className="ambient ambient-one" aria-hidden="true" />
      <div className="ambient ambient-two" aria-hidden="true" />
      <Navigation/>
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <FeaturesServices />
        <Contact />
      </main>
      <footer className="site-footer">
        <span>© {new Date().getFullYear()} Bhumika Mourya</span>
        <span>Designed with intention · Built with React</span>
        <a href="#top" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: "smooth" }); }}>Back to top ↑</a>
      </footer>
    </div>
  );
}
