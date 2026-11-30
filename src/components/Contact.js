import React from "react";
import { ArrowDownRight, ArrowUpRight, Github, Linkedin, Mail, MapPin } from "lucide-react";
export default function Contact() {
  return <section id="contact" className="contact-section">
    <div className="section-shell contact-inner">
      <div className="section-heading reveal">
        <span className="section-number">CONTACT</span>
        <span className="eyebrow">HAVE A PROJECT OR OPPORTUNITY?</span>
      </div>
      <div className="contact-main reveal">
        <p className="contact-kicker">GOOD THINGS START WITH A CONVERSATION.</p>
        <h2>Let's make<br />
          <span>something matter.</span>
        </h2>
        <a className="contact-email" href="mailto:bhumikamourya275@gmail.com">bhumikamourya275@gmail.com
          <ArrowUpRight size={22} />
        </a>
      </div>
      <div className="contact-bottom reveal">
        <div className="contact-info">
          <span>
            <MapPin size={16} />
            Indore, Madhya Pradesh, India</span><span><Mail size={16} />
            Open to full-time opportunities</span>
        </div>
        <div className="contact-socials">
          <a href="https://github.com/bhumikamourya" target="_blank" rel="noreferrer">
            <Github size={17} /> GitHub
            <ArrowUpRight size={14} />
          </a>
          <a href="https://www.linkedin.com/in/bhumika-mourya-bb94672a4/" target="_blank" rel="noreferrer">
            <Linkedin size={17} />
            LinkedIn <ArrowUpRight size={14} />
          </a>
          <a href="/assets/Bhumika_Mourya.pdf" target="_blank" rel="noreferrer">Résumé
            <ArrowDownRight size={15} />
          </a>
        </div>
      </div>
    </div>
  </section>;
}
