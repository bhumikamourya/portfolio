import React from "react";
import { Code2, Server, BrainCircuit, ShieldCheck, Database, Workflow, ArrowUpRight } from "lucide-react";
const features = [
  {
    icon: Code2,
    no: "01",
    title: "Full-stack development",
    desc: "Building complete web experiences, connecting responsive interfaces with backend services and data."
  },
  {
    icon: Server,
    no: "02",
    title: "Backend & APIs",
    desc: "Creating RESTful endpoints, structuring application logic, and connecting client and server workflows."
  },
  {
    icon: BrainCircuit,
    no: "03",
    title: "AI integration",
    desc: "Exploring practical AI-powered features such as resume insights, career guidance, and interview practice."
  },
  {
    icon: ShieldCheck,
    no: "04",
    title: "Auth & access control",
    desc: "Implementing authentication, authorization, protected routes, and user-specific experiences."
  },
  {
    icon: Database,
    no: "05",
    title: "Data modelling",
    desc: "Working with databases, schemas, relationships, and persistence for application workflows."
  },
  {
    icon: Workflow,
    no: "06",
    title: "Product problem-solving",
    desc: "Breaking requirements into manageable features and iterating toward useful, reliable solutions."
  },
];
export default function FeaturesServices() {
  return <section id="expertise" 
  className="section-shell content-section expertise-section">
    <div className="section-heading reveal">
      <span className="section-number">HOW I BUILD
      </span>
      <span className="eyebrow">AREAS OF FOCUS</span>
    </div>
    <div className="expertise-intro reveal">
      <h2>From first idea<br />
        <span>to working product.</span>
      </h2>
      <p>I enjoy the full development journey: understanding the need, shaping the experience, implementing the system, and refining the details.
      </p>
    </div>
    <div className="expertise-grid">
      {features.map(({ icon: Icon, no, title, desc }) =>
        <article className="expertise-card reveal" key={no}>
          <div className="expertise-card-top">
            <span>{no}</span>
            <Icon size={22} strokeWidth={1.6} />
          </div>
          <h3>{title}</h3>
          <p>{desc}</p>
          <ArrowUpRight className="expertise-arrow" size={18} />
        </article>)}
    </div>
  </section>;
}
