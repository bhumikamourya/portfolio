import React from "react";
import { ArrowUpRight, Github, Linkedin, Sparkles } from "lucide-react";

export default function Hero() {
  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  return (
    <section id="hero" className="hero-section section-shell">
      <div className="hero-topline reveal"><span className="eyebrow"><span className="eyebrow-dot" /> SOFTWARE DEVELOPER · INDIA</span><span className="hero-index">PORTFOLIO / 2026</span></div>
      <div className="hero-grid">
        <div className="hero-copy">
          <p className="hero-kicker reveal">Hello, I'm Bhumika
            <Sparkles size={15} />
          </p>
          <h1 className="hero-title reveal">I build digital<br /><span>experiences</span><i> that work.</i></h1>
          <p className="hero-description reveal">A full-stack developer focused on thoughtful interfaces, dependable backend systems, and useful products that solve real problems.</p>
          <div className="hero-actions reveal">
            <button className="button button-dark" onClick={() => scrollTo("projects")}>Explore my work <ArrowUpRight size={17} /></button>
            <a className="text-link" href="/assets/Bhumika_Mourya.pdf" target="_blank" rel="noreferrer">View resume <ArrowUpRight size={16} /></a>
          </div>
          <div className="hero-socials reveal">
            <span>FIND ME ELSEWHERE</span>
            <a href="https://github.com/bhumikamourya" target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={18} /></a>
            <a href="https://www.linkedin.com/in/bhumika-mourya-bb94672a4/" target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={18} /></a>
          </div>
        </div>
        <div className="hero-visual reveal">
          <div className="hero-photo-frame"><img src="/assets/profile.jpeg" alt="Portrait of Bhumika Mourya" className="hero-photo" />
            <div className="photo-caption">
              <span>BHUMIKA MOURYA</span>
              <span>FULL-STACK DEVELOPER</span>
            </div>
          </div>
          <div className="orbit orbit-one" aria-hidden="true" /><div className="orbit orbit-two" aria-hidden="true" />
          <div className="vertical-label">DESIGN · DEVELOP · ITERATE</div>
        </div>
      </div>
    </section>
  );
}
