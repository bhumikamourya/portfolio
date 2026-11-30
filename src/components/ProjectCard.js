import React from "react";
import { ArrowUpRight, Github } from "lucide-react";
export default function ProjectCard({ number, type, title, description, tech, github, demo, image, featured, reverse }) {
  return <article className={`project-row reveal ${reverse ? "project-row-reverse" : ""}`}>
    <a className="project-image-link" href={demo || github} target="_blank" rel="noreferrer" aria-label={`Open ${title}`}>
      <div className="project-image-wrap">
        <img src={image} alt={`${title} project preview`} loading="lazy" />
        <span className="project-image-arrow">
          <ArrowUpRight size={23} />
        </span>
      </div>
    </a>
    <div className="project-copy">
      <div className="project-meta">
        <span>{number} / {type}
        </span>{featured &&
          <span className="featured-label">FEATURED PROJECT
          </span>}</div>
      <h3>{title}</h3>
      <p>{description}</p>
      <div className="project-tags">{tech.map((item) =>
        <span key={item}>{item}</span>)}
      </div>
      <div className="project-links">
        <a href={github} target="_blank" rel="noreferrer">
          <Github size={16} /> Source code
          <ArrowUpRight size={14} />
        </a>
        {demo &&
          <a href={demo} target="_blank" rel="noreferrer">Live website
            <ArrowUpRight size={14} />
          </a>}
      </div>
    </div>
  </article>;
}
