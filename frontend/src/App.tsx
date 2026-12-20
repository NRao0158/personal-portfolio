import { useState } from "react";
import type { MouseEvent } from "react";
import { ArrowRight, ExternalLink, FileText, Github, Linkedin, Mail } from "./components/Icons";
import { profile, research, advising, featured, stackGroups, certifications, activities } from "./portfolio";
import type { Project } from "./portfolio";
import { withBase } from "./lib/paths";

function Tags({ items }: { items: string[] }) {
  return <div className="tags">{items.map((item) => <span className="tag" key={item}>{item}</span>)}</div>;
}

function CopyEmail() {
  const [copied, setCopied] = useState(false);
  async function copy(event: MouseEvent<HTMLAnchorElement>) {
    if (!navigator.clipboard?.writeText) return;
    event.preventDefault();
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = "mailto:" + profile.email;
    }
  }
  return <a className="button button-primary" href={"mailto:" + profile.email} onClick={copy}>
    <Mail /> <span aria-live="polite">{copied ? "Copied!" : "Copy Email"}</span>
  </a>;
}

function SocialLinks() {
  return <>
    <a className="button" href={profile.github} target="_blank" rel="noreferrer"><Github /> GitHub <ExternalLink className="external" /></a>
    <a className="button" href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin /> LinkedIn <ExternalLink className="external" /></a>
  </>;
}

function ResumeMenu() {
  return <details className="resume-menu">
    <summary className="resume-trigger"><FileText /> Resume <span className="chevron" /></summary>
    <div className="resume-options">
      <a href={withBase("/Nihal_Rao_Robotics_CV.pdf")} target="_blank" rel="noreferrer"><span>Robotics & CV</span><ExternalLink /></a>
      <a href={withBase("/Nihal_Rao_General_SWE.pdf")} target="_blank" rel="noreferrer"><span>General SWE</span><ExternalLink /></a>
    </div>
  </details>;
}

function Navigation() {
  return <header className="site-header">
    <div className="container nav-inner">
      <a className="wordmark" href="#top" aria-label="Nihal Rao, home"><span className="monogram" aria-hidden="true">NR</span>Nihal Rao</a>
      <nav aria-label="Main navigation">
        <a href="#research">Research</a>
        <a href="#projects">Projects</a>
        <a href="#experience">Experience</a>
        <a href="#contact">Contact</a>
      </nav>
      <ResumeMenu />
    </div>
  </header>;
}

function Snapshot() {
  return <aside className="snapshot" aria-labelledby="snapshot-heading">
    <div className="snapshot-heading">
      <h2 id="snapshot-heading">Engineering snapshot</h2><span className="snapshot-dot" aria-hidden="true" />
    </div>
    <div className="snapshot-education">
      <div>
        <span className="muted-label">GPA</span>
        <strong className="gpa">4.0<span>/4.0</span></strong>
      </div>
      <div className="edu-copy">
        <strong>University of Maryland</strong>
        <span>B.S. Computer Science</span>
        <span>Minor in Robotics & Autonomous Systems</span>
        <span className="mono muted">May 2028 · College Park, MD</span>
      </div>
    </div>
    <a className="snapshot-research" href="#research">
      <div><span className="muted-label">Current research</span><strong>Perception & Robotics Group</strong><span>Dr. Cornelia Fermüller</span></div>
      <ArrowRight />
    </a>
    <div className="snapshot-stack">
      <span className="muted-label">Core stack</span>
      <Tags items={["Python", "PyTorch", "OpenCV", "FastAPI", "PostgreSQL", "React"]} />
    </div>
    {/* This region can be replaced with a captioned, self-hosted 3DGS / SE(3) demo when available. */}
    <div className="snapshot-links">
      <span className="muted-label">Explore shipped systems</span>
      <div className="quick-links">{featured.map((p) => <a href={"#" + p.id} key={p.id}>{p.name}<ArrowRight /></a>)}</div>
    </div>
  </aside>;
}

function Hero() {
  return <section className="hero" aria-labelledby="hero-title" id="top">
    <div className="container hero-grid">
      <div className="hero-copy">
        <div className="availability"><span className="status-dot" aria-hidden="true" />{profile.availability}</div>
        <h1 id="hero-title">Nihal Rao</h1>
        <p className="hero-subtitle">{profile.subtitle}</p>
        <div className="actions"><CopyEmail /><SocialLinks /></div>
        <a className="email-text" href={"mailto:" + profile.email}>{profile.email}</a>
      </div>
      <Snapshot />
    </div>
  </section>;
}

function ResearchSection() {
  return <section className="section container" id="research" aria-labelledby="research-title">
    <div className="section-header"><h2 id="research-title">Research</h2><span className="section-aside">University of Maryland</span></div>
    <article className="experience-card">
      <div className="experience-meta">
        <span className="role-status"><span className="status-dot" /> Ongoing</span>
        <h3>{research.organization}</h3>
        <p className="mentor">{research.mentor}</p>
        <p className="role">{research.role}</p>
        <p className="date">{research.dates}</p>
        <Tags items={research.stack} />
      </div>
      <div className="experience-content">
        <div className="research-evidence"><span className="metric-value">12+</span><span>Autonomous drone flight sequences<br /><small>SE(3), blur & calibration diagnostics</small></span></div>
        <ul className="bullet-list">{research.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul>
      </div>
    </article>
  </section>;
}

function ExperienceSection() {
  return <section className="section container" id="experience" aria-labelledby="experience-title">
    <div className="section-header"><h2 id="experience-title">Experience</h2><span className="section-aside">College engineering</span></div>
    <article className="experience-card">
      <div className="experience-meta">
        <h3>{advising.organization}</h3>
        <p className="role">{advising.role}</p>
        <p className="date">{advising.dates}</p>
        <Tags items={advising.stack} />
      </div>
      <div className="experience-content">
        <div className="advising-evidence">
          <div><strong>128</strong><span>JSON rules</span></div>
          <div><strong>5</strong><span>CS specializations</span></div>
          <div><strong>355</strong><span>Course catalog</span></div>
        </div>
        <ul className="bullet-list">{advising.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul>
      </div>
    </article>
  </section>;
}

function ProjectCard({ project }: { project: Project }) {
  return <article className="project-card" id={project.id}>
    <div className="project-top">
      <span className="project-category">{project.category}</span>
      <time className="date">{project.date}</time>
    </div>
    <h3>{project.name}</h3>
    <p className="project-description">{project.description}</p>
    <div className="evidence-grid">
      {project.metrics.map((metric) => <div className="evidence" key={metric.value}><strong>{metric.value}</strong><span>{metric.label}</span></div>)}
    </div>
    <div className="architecture" aria-label="Core architecture">
      {project.architecture.map((node, index) => <span className="architecture-item" key={node}>{index > 0 && <ArrowRight />}<code>{node}</code></span>)}
    </div>
    <Tags items={project.stack} />
    {project.note && <p className="project-note">{project.note}</p>}
    <div className="project-bottom">
      <div className="project-actions">{project.links.map((link) => <a className={"mini-button" + (link.primary ? " mini-primary" : "")} target="_blank" rel="noreferrer" href={link.url} key={link.label}>{link.label}<ExternalLink /></a>)}</div>
      <details className="case-study">
        <summary>Case-study details <span className="chevron" /></summary>
        <ul className="bullet-list">{project.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul>
      </details>
    </div>
  </article>;
}

function Projects() {
  return <section className="section projects-section" id="projects" aria-labelledby="projects-title">
    <div className="container">
      <div className="section-header"><h2 id="projects-title">Featured systems</h2><span className="section-aside">Public code & demos</span></div>
      <div className="project-grid">{featured.map((p) => <ProjectCard project={p} key={p.id} />)}</div>
    </div>
  </section>;
}

function Stack() {
  return <section className="section container" aria-labelledby="stack-title">
    <div className="section-header"><h2 id="stack-title">Technical stack</h2></div>
    <div className="stack-panel">
      {stackGroups.map((group) => <div className="stack-row" key={group.label}><h3>{group.label}</h3><Tags items={group.items} /></div>)}
      <div className="stack-row"><h3>Certification</h3><Tags items={certifications} /></div>
      <div className="stack-row"><h3>Campus activities</h3><Tags items={activities} /></div>
    </div>
  </section>;
}

function Contact() {
  return <footer className="contact-section" id="contact">
    <div className="container">
      <div className="contact-panel">
        <div><span className="muted-label">Contact</span><h2>Let’s build something.</h2><a className="contact-email" href={"mailto:" + profile.email}>{profile.email}</a><p>Open to engineering internships in Summer/Fall 2027 & Winter 2028.</p></div>
        <div className="actions contact-actions"><CopyEmail /><a className="button" href={"mailto:" + profile.email}>Email Me <ArrowRight /></a><SocialLinks /></div>
      </div>
      <div className="footer-bottom"><span>© 2026 Nihal Rao</span><a href="#top">Back to top ↑</a></div>
    </div>
  </footer>;
}

export default function App() {
  return <>
    <a className="skip-link" href="#main-content">Skip to content</a>
    <Navigation />
    <main id="main-content">
      <Hero />
      <ResearchSection />
      <ExperienceSection />
      <Projects />
      <Stack />
    </main>
    <Contact />
  </>;
}


