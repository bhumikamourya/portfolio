import React from "react";
import ProjectCard from "./ProjectCard";
const projects = [
  { number: "01", type: "AI · CAREER TECHNOLOGY", title: "AI Career Coach", description: "An AI-powered career guidance and interview preparation platform with resume analysis, skill-gap insights, learning roadmaps, progress tracking, and interview practice.", tech: ["React", "Redux", "Node.js", "Express", "MongoDB", "Gemini AI"], github: "https://github.com/bhumikamourya/AI-Career-Coach", demo: "https://arynexa.netlify.app/", image: "/assets/aicareercoach.png", featured: true },
  { number: "02", type: "FULL-STACK · PROPERTY", title: "Wanderlust", description: "A property rental platform with user authentication, listing management, reviews, image uploads, and location-based discovery.", tech: ["Node.js", "Express", "MongoDB", "Passport.js", "Cloudinary", "Mapbox"], github: "https://github.com/bhumikamourya/WanderLust", demo: "https://wanderlust-project-3uh0.onrender.com/", image: "/assets/wanderLust.png" },
  { number: "03", type: "FULL-STACK · FOOD", title: "Food Ordering App", description: "A food ordering application built around user authentication, order management, and REST API integration.", tech: ["Node.js", "Express", "MongoDB", "JWT", "REST APIs", "MVC"], github: "https://github.com/bhumikamourya/Food-Ordering-application", demo: "", image: "/assets/foodweb.png" },
  { number: "04", type: "FRONTEND · FINTECH UI", title: "Zerodha Clone", description: "A trading-platform interface replica featuring a dashboard and core trading UI components, built to explore frontend structure and full-stack integration.", tech: ["React", "JavaScript", "Node.js", "Express", "MongoDB", "CSS"], github: "https://github.com/bhumikamourya/Zerodha_Clone", demo: "", image: "/assets/zerodha.png" },
  { number: "05", type: "FULL-STACK · TRACKING", title: "Health Monitoring App", description: "A dashboard-based application for recording daily wellness metrics, with authentication and visual summaries for personal tracking.", tech: ["React", "Node.js", "Express", "MongoDB", "JWT", "Recharts"], github: "https://github.com/bhumikamourya/health-monitoring-application", demo: "", image: "/assets/Htracker.png" },
];
export default function Projects() {
  return <section id="projects" className="section-shell content-section projects-section">
    <div className="section-heading reveal">
      <span className="section-number">
        SELECTED WORK</span>
      <span className="eyebrow">A FEW THINGS I'VE BUILT</span>
    </div>
    <div className="projects-intro reveal">
      <h2>Ideas, meet<br />
        <span>implementation.</span>
      </h2>
      <p>A selection of projects where I've explored product thinking, frontend experiences, backend workflows, and integrations.</p>
    </div>
    <div className="projects-list">{projects.map((project, index) =>
      <ProjectCard key={project.number} {...project} reverse={index % 2 === 1} />)}
    </div>
  </section>;
}
