import Image from "next/image";
import Link from "next/link";
import { AppointmentForm } from "@/components/appointment-form";
import { BrandMark } from "@/components/brand-mark";
import { ProjectCard } from "@/components/project-card";
import { ScrollReveal } from "@/components/scroll-reveal";
import { SocialLinks, socialLinks } from "@/components/social-links";
import { featuredProjects } from "@/data/projects";
import { notes } from "@/data/notes";

const skillGroups = [
  { label: "AI & intelligent systems", items: ["Agentic AI", "LLMs", "Machine Learning", "Multi-agent systems", "AI safety"] },
  { label: "Data & research", items: ["Python", "Data analysis", "Data science", "Anomaly detection", "Pandas"] },
  { label: "Software engineering", items: ["TypeScript", "JavaScript", "C++", "Java", "Node.js", "React"] },
  { label: "Product & delivery", items: ["Full-stack prototyping", "Git & GitHub", "Technical research", "Team leadership", "Communication"] },
];

const learning = [
  "Introduction to AI Concepts — Microsoft Learn",
  "Introduction to Generative AI and Agents — Microsoft Learn",
  "Analyze Climate Data with Azure Notebooks — Microsoft Learn",
  "Introduction to Natural Language Processing Concepts — Microsoft Learn",
  "Strategic Planning in the AI Age — HP LIFE / HP Foundation",
  "Python 101 for Data Science — IBM Developer Skills Network",
  "AI Tools & ChatGPT Workshop — be10X",
];

export default function HomePage() {
  return (
    <main>
      <section className="hero-section section-shell" id="top">
        <div className="hero-backdrop hero-backdrop--one" />
        <div className="hero-backdrop hero-backdrop--two" />
        <div className="hero-grid">
          <div className="hero-copy">
            <div className="availability-pill"><span className="pulse-dot" /> OPEN TO REMOTE WORK · INTERNSHIPS · COLLABORATION</div>
            <p className="hero-overline">AI ENGINEERING <i>·</i> DATA SCIENCE <i>·</i> SOFTWARE</p>
            <h1>Akhil kr.<br /><em>Yadav</em></h1>
            <h2>Building practical systems for a more intelligent world.</h2>
            <p className="hero-summary">
              I lead projects and build applied AI, data, and full-stack prototypes — from safer voice-driven decisions to tools that make complex systems easier to understand.
            </p>
            <div className="hero-actions">
              <a className="button button--gold" href="#work">Explore my work <span aria-hidden="true">↓</span></a>
              <a className="button button--glass" href="#contact">Start a conversation <span aria-hidden="true">↗</span></a>
              <a className="resume-link" href="/akhil-kr-yadav-resume.pdf" download>Download résumé <span aria-hidden="true">↓</span></a>
            </div>
            <div className="hero-signature">
              <span>Exploring the frontier of AI through Machine Learning, LLMs, and Agentic AI.</span>
              <span className="signature-line" />
              <span className="signature-label">AI · DATA · SOFTWARE</span>
            </div>
          </div>

          <div className="hero-visual" aria-label="Portrait of Akhil kr. Yadav">
            <div className="portrait-orbit portrait-orbit--outer" />
            <div className="portrait-orbit portrait-orbit--inner" />
            <div className="portrait-star portrait-star--one">✳</div>
            <div className="portrait-star portrait-star--two">✳</div>
            <div className="portrait-card">
              <Image src="/images/akhil-profile.jpg" alt="Akhil kr. Yadav in a navy blazer" fill priority sizes="(max-width: 850px) 84vw, 40vw" />
              <div className="portrait-shade" />
              <div className="portrait-caption"><span>AKHIL KR. YADAV</span><span>AI · DATA · BUILDER</span></div>
              <div className="portrait-index">01 <i>/</i> 07</div>
            </div>
            <div className="float-card float-card--top"><span className="float-icon">✳</span><span><small>FOCUS</small><b>Applied AI</b></span><span className="float-dot" /></div>
            <div className="float-card float-card--bottom"><span className="float-icon float-icon--gold">↗</span><span><small>BUILDING</small><b>Useful systems</b></span></div>
            <div className="visual-side-label">ENGINEERING WITH INTENT — 2026</div>
          </div>
        </div>
        <div className="hero-bottom-row">
          <span className="hero-bottom-note">India <i>·</i> Working remotely</span>
          <a href="#about" className="scroll-cue"><span className="scroll-cue-line" /> SCROLL TO EXPLORE</a>
          <span className="hero-bottom-note">01 / PORTFOLIO</span>
        </div>
      </section>

      <section className="social-ribbon section-shell" aria-label="Profile links">
        <span className="ribbon-label">FIND ME ON</span>
        <SocialLinks />
        <a className="ribbon-email" href="mailto:akhilkumaryadav55@gmail.com"><BrandMark kind="mail" /> <span>Let’s connect</span></a>
      </section>

      <section className="intro-section section-shell section-pad" id="about">
        <ScrollReveal className="section-heading section-heading--split">
          <div><p className="section-kicker"><span>01</span> / THE PERSON BEHIND THE BUILDS</p><h2>Curious by nature.<br /><em>Built to lead.</em></h2></div>
          <p className="section-aside">I am an AI and Data Science undergraduate at Engineering College Bikaner, interested in the latest technology and the practical problems it can help solve.</p>
        </ScrollReveal>
        <div className="intro-grid">
          <ScrollReveal className="about-copy glass-panel">
            <p className="large-copy">I enjoy taking an idea from <em>“what if?”</em> to a prototype people can explore, question, and improve.</p>
            <p>Across my projects, I bring together research, data analysis, product thinking, and implementation. I lead project work while staying close to the details — understanding the problem, mapping the system, and making the result clear to its users.</p>
            <p>My current interests include agentic AI, machine learning, data science, AI safety, and full-stack product development. I’m open to remote freelance work, internships, and collaborations.</p>
            <div className="about-footer"><span>BASED IN INDIA</span><span>OPEN TO REMOTE WORK</span><span>ALWAYS LEARNING</span></div>
          </ScrollReveal>
          <ScrollReveal className="about-side" delay={100}>
            <div className="about-note glass-panel"><span className="note-index">01 / APPROACH</span><div className="note-glyph">✳</div><h3>Lead with the problem.</h3><p>Build the smallest useful system. Make the limits clear. Improve with evidence.</p></div>
            <div className="about-quickfacts">
              <div><strong>06</strong><span>Public project repositories</span></div>
              <div><strong>02</strong><span>Internship experiences</span></div>
              <div><strong>01</strong><span>Curiosity that keeps expanding</span></div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <section className="work-section section-shell section-pad" id="work">
        <ScrollReveal className="section-heading section-heading--split">
          <div><p className="section-kicker"><span>02</span> / SELECTED WORK</p><h2>Ideas made <em>visible.</em></h2></div>
          <div className="section-aside"><p>Project case studies explain the problem, approach, my role, and what the prototype can — and cannot — do.</p><Link href="/projects" className="text-link">Browse all case studies <span aria-hidden="true">↗</span></Link></div>
        </ScrollReveal>
        <div className="project-grid">
          {featuredProjects.map((project, index) => <ScrollReveal key={project.slug} delay={index % 3 * 70}><ProjectCard project={project} index={index} /></ScrollReveal>)}
        </div>
        <div className="work-footnote"><span>01 — 07</span><span>AI / DATA / SOFTWARE / SECURITY</span><span>SCROLL FOR EXPERIENCE ↓</span></div>
      </section>

      <section className="experience-section section-shell section-pad" id="experience">
        <ScrollReveal className="section-heading section-heading--split">
          <div><p className="section-kicker"><span>03</span> / EXPERIENCE & LEADERSHIP</p><h2>Learning through<br /><em>real work.</em></h2></div>
          <p className="section-aside">Internships and team projects have given me a place to apply technical ideas, coordinate work, and communicate what a prototype is ready to do.</p>
        </ScrollReveal>
        <div className="timeline">
          <ScrollReveal className="timeline-item">
            <div className="timeline-date">JUN 2026 <span>· 30 DAYS</span></div>
            <div className="timeline-marker"><i /></div>
            <div className="timeline-card glass-panel">
              <div className="timeline-top"><div><span className="tiny-label">INTERNSHIP · ONSITE</span><h3>Web Development Intern</h3><p className="timeline-org">NRH Telecom Pvt. Ltd. <span>·</span> Rewari, Haryana</p></div><span className="timeline-chip">VOXSHIELD</span></div>
              <p>Completed a 30-day internship training program and presented the VoxShield AI voice-detection prototype. The certificate records work on voice security, speech-analysis concepts, authentication and threat-assessment flows, system documentation, and a live-call integration roadmap.</p>
              <div className="timeline-tags"><span>TypeScript</span><span>Node.js</span><span>Vite</span><span>AI prototype</span></div>
            </div>
          </ScrollReveal>
          <ScrollReveal className="timeline-item" delay={80}>
            <div className="timeline-date">MAY 2026 <span>· 1 MONTH</span></div>
            <div className="timeline-marker"><i /></div>
            <div className="timeline-card glass-panel">
              <div className="timeline-top"><div><span className="tiny-label">INTERNSHIP · VIRTUAL</span><h3>Data Science Intern</h3><p className="timeline-org">ShadowFox <span>·</span> Remote</p></div><span className="timeline-chip timeline-chip--muted">PYTHON</span></div>
              <p>Completed a month of Python-focused internship tasks and published the related work on GitHub. The repository covers exploratory analysis, charting, and scoring-based comparison exercises.</p>
              <div className="timeline-tags"><span>Python</span><span>Pandas</span><span>Matplotlib</span><span>Seaborn</span></div>
            </div>
          </ScrollReveal>
          <ScrollReveal className="timeline-item" delay={140}>
            <div className="timeline-date">2026 <span>· TEAM PROJECTS</span></div>
            <div className="timeline-marker"><i /></div>
            <div className="timeline-card timeline-card--leadership glass-panel">
              <div className="timeline-top"><div><span className="tiny-label">PROJECT LEADERSHIP</span><h3>Research, coordination, and delivery</h3><p className="timeline-org">Engineering College Bikaner</p></div><span className="timeline-chip timeline-chip--gold">TEAM LEAD</span></div>
              <p>Led project work across hackathon prototypes in voice-security, legacy modernization, traffic optimization, and ML security. On VoxShield, LinkedIn reports a fifth-place finish in the college internal hackathon.</p>
              <div className="timeline-tags"><span>Team leadership</span><span>Research</span><span>Hackathons</span><span>Communication</span></div>
            </div>
          </ScrollReveal>
        </div>
        <div className="education-card glass-panel">
          <div><span className="tiny-label">EDUCATION</span><h3>B.Tech · Artificial Intelligence & Data Science</h3><p>Engineering College Bikaner · Bikaner Technical University</p></div>
          <div className="education-meta"><span>2025 — 2029</span><span>CGPA 6.7</span></div>
        </div>
      </section>

      <section className="skills-section section-shell section-pad" id="skills">
        <ScrollReveal className="section-heading section-heading--split">
          <div><p className="section-kicker"><span>04</span> / TOOLKIT</p><h2>Tools to think.<br /><em>Skills to ship.</em></h2></div>
          <p className="section-aside">A working toolkit shaped by coursework, internship tasks, hackathons, and project prototypes. I keep learning as the work changes.</p>
        </ScrollReveal>
        <div className="skill-grid">
          {skillGroups.map((group, index) => (
            <ScrollReveal className="skill-card glass-panel" key={group.label} delay={index * 70}>
              <span className="skill-count">0{index + 1}</span><h3>{group.label}</h3>
              <div className="skill-tags">{group.items.map((item) => <span key={item}>{item}</span>)}</div>
            </ScrollReveal>
          ))}
        </div>
      </section>

      <section className="learning-section section-shell section-pad" id="learning">
        <ScrollReveal className="section-heading section-heading--split">
          <div><p className="section-kicker"><span>05</span> / LEARNING IN PUBLIC</p><h2>Still becoming.<br /><em>Always building.</em></h2></div>
          <p className="section-aside">Courses and workshops that support my ongoing learning across AI, data science, natural language processing, and planning.</p>
        </ScrollReveal>
        <div className="learning-layout">
          <div className="learning-list glass-panel">
            {learning.map((item, index) => <div className="learning-row" key={item}><span className="learning-index">0{index + 1}</span><span>{item}</span><span className="learning-check">↗</span></div>)}
          </div>
          <div className="learning-callout">
            <span className="callout-mark">✳</span><p>Learning is most useful when it makes its way into something people can try.</p><a href="https://www.linkedin.com/in/akhil-kr-yadav-532062386" target="_blank" rel="noreferrer noopener" className="text-link">Follow my learning journey <span>↗</span></a>
          </div>
        </div>
      </section>

      <section className="notes-section section-shell section-pad" id="notes">
        <ScrollReveal className="section-heading section-heading--split">
          <div><p className="section-kicker"><span>06</span> / FIELD NOTES</p><h2>Ideas worth<br /><em>writing down.</em></h2></div>
          <div className="section-aside"><p>Short reflections from the problems behind the projects — and the decisions they raise.</p><Link href="/notes" className="text-link">Visit the journal <span>↗</span></Link></div>
        </ScrollReveal>
        <div className="notes-grid">
          {notes.map((note, index) => <ScrollReveal key={note.slug} delay={index * 90}>
            <Link href={`/notes/${note.slug}`} className="note-card glass-panel">
              <div className={`note-art note-art--${index + 1}`}><span>{String(index + 1).padStart(2, "0")}</span><i>{index === 0 ? "◉" : index === 1 ? "⌘" : "∿"}</i><small>{note.category}</small></div>
              <div className="note-card-copy"><span className="tiny-label">{note.category} <i>·</i> {note.readTime}</span><h3>{note.title}</h3><p>{note.excerpt}</p><span className="note-read">Read note <b>↗</b></span></div>
            </Link>
          </ScrollReveal>)}
        </div>
      </section>

      <section className="contact-section section-shell section-pad" id="contact">
        <ScrollReveal className="contact-heading">
          <p className="section-kicker"><span>07</span> / YOUR NEXT MOVE</p>
          <h2>Have a good problem<br />for us to <em>solve?</em></h2>
          <p className="contact-lede">For freelance work, internships, technical collaboration, or a thoughtful conversation — tell me what you’re working on.</p>
          <div className="contact-direct glass-panel">
            <a href="mailto:akhilkumaryadav55@gmail.com"><BrandMark kind="mail" /><span><small>EMAIL</small><b>akhilkumaryadav55@gmail.com</b></span><i>↗</i></a>
            <a href="tel:+918950431644"><BrandMark kind="phone" /><span><small>PHONE / WHATSAPP</small><b>+91 89504 31644</b></span><i>↗</i></a>
          </div>
          <div className="contact-social"><span className="tiny-label">DM ME ON</span><SocialLinks compact /></div>
        </ScrollReveal>
        <ScrollReveal className="contact-form-wrap" delay={120}>
          <AppointmentForm />
        </ScrollReveal>
      </section>

      <footer className="site-footer section-shell">
        <div className="footer-top"><Link href="/" className="footer-brand"><span className="brand-monogram">AK<span>.</span></span><span>Akhil kr. Yadav<br /><small>AI · DATA · SOFTWARE</small></span></Link><p>Good questions build better systems.<br />Let’s find the next one.</p><a className="back-to-top" href="#top">BACK TO TOP <span>↑</span></a></div>
        <div className="footer-bottom"><span>© {new Date().getFullYear()} AKHIL KR. YADAV</span><span>BUILT WITH CURIOSITY · INDIA</span><div>{socialLinks.slice(0, 3).map((link) => <a key={link.label} href={link.href} target="_blank" rel="noreferrer noopener">{link.label}</a>)}</div></div>
      </footer>
    </main>
  );
}
