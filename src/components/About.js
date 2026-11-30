import React from "react";
import { ArrowUpRight } from "lucide-react";

const highlights = ["Full-stack product development", "REST API design & integration", "Authentication and authorization", "AI-powered application features"];
export default function About() {
  return (
    <section id="about" className="section-shell content-section about-section">
      <div className="section-heading reveal">
        <span className="eyebrow">A LITTLE INTRODUCTION</span></div>
      <div className="about-layout">
        <div className="about-statement reveal"><h2>I enjoy turning<br /><span>complex ideas</span><br />into useful products.</h2><a className="text-link" href="mailto:bhumikamourya275@gmail.com">Start a conversation <ArrowUpRight size={16} /></a></div>
        <div className="about-details reveal"><p className="about-lead">I'm Bhumika, a Computer Science graduate and full-stack developer who enjoys working across the product—from shaping a clear user experience to building the systems behind it.</p><p>I work primarily with the MERN stack and have built applications involving dashboards, authentication, database-backed workflows, and AI integrations. I value clean implementation, practical problem-solving, and learning by building.</p><div className="about-list-title">WHAT I BRING TO A TEAM</div><ul className="about-list">{highlights.map((item, i) => <li key={item}><span>0{i + 1}</span>{item}</li>)}</ul></div>
      </div>
    </section>
  );
}
