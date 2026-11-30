import React from "react";
const skillCategories = [
  { title: "Frontend", note: "Interfaces & interaction", skills: [{ name: "HTML", icon: "html.png" }, { name: "CSS", icon: "css.png" }, { name: "JavaScript", icon: "js.webp" }, { name: "React", icon: "react.png" }, { name: "Redux", icon: "redux.png" }, { name: "Tailwind CSS", icon: "TailwindCSS.webp" }, { name: "Bootstrap", icon: "bootstrap.png" }] },
  { title: "Backend & data", note: "APIs, logic & persistence", skills: [{ name: "Node.js", icon: "nodejs.png" }, { name: "Express", icon: "express.png" }, { name: "MongoDB", icon: "mongoDB.png" }, { name: "Mongoose", icon: "mongoose.png" }, { name: "SQL", icon: "SQL.webp" }, { name: "REST APIs", icon: "restful-api.png" }] },
  { title: "Tools & workflow", note: "Build, test & ship", skills: [{ name: "Git", icon: "git.png" }, { name: "GitHub", icon: "github.png" }, { name: "Postman", icon: "postman.png" }, { name: "VS Code", icon: "VS-Code.png" }, { name: "Netlify", icon: "netlify.webp" }, { name: "Render", icon: "render.png" }, { name: "Chrome DevTools", icon: "chrome-dev-tool.png" }] },
];
export default function Skills() {
  return <section id="skills" className="section-shell content-section skills-section">
    <div className="section-heading reveal">
      <span className="section-number">TOOLKIT</span>
      <span className="eyebrow">TECHNOLOGIES I WORK WITH</span>
      </div>
    <div className="skills-intro reveal">
      <h2>A toolkit built<br />
        <span>for making things.</span>
      </h2>
      <p>I choose tools based on the problem at hand. These are the technologies I've used while building and learning through practical projects.</p>
    </div>
    <div className="skill-groups">{skillCategories.map((category, index) =>
      <div className="skill-group reveal" key={category.title}>
        <div className="skill-group-heading">
          <span className="skill-group-index">0{index + 1}</span>
          <div><h3>{category.title}</h3>
            <p>{category.note}</p>
          </div>
        </div>
        <div className="skill-items">{category.skills.map((skill) =>
          <div className="skill-item" key={skill.name}>
            <span className="skill-icon-wrap">
              <img src={`/assets/${skill.icon}`} alt="" loading="lazy" />
            </span><span>{skill.name}</span>
          </div>)}
        </div>
      </div>)}
    </div>
  </section>;
}
