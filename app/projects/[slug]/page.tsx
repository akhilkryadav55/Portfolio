import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProjectVisual } from "@/components/project-visual";
import { projects, getProject } from "@/data/projects";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return { title: "Project not found" };
  return { title: project.name, description: project.summary };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const nextProject = projects[(projects.findIndex((item) => item.slug === slug) + 1) % projects.length];

  return (
    <main className="case-page section-shell">
      <section className="case-hero">
        <Link className="back-link" href="/#work">← Back to selected work</Link>
        <div className="case-hero-grid">
          <div>
            <p className="section-kicker"><span>{project.year}</span> / {project.eyebrow}</p>
            <h1>{project.name.split(" ").slice(0, -1).join(" ")}<br /><em>{project.name.split(" ").slice(-1)}</em></h1>
            <p className="case-summary">{project.summary}</p>
            <div className="case-role"><span className="tiny-label">MY ROLE</span><strong>{project.role}</strong></div>
            <div className="case-hero-actions">
              {project.repo && <a className="button button--gold" href={project.repo} target="_blank" rel="noreferrer noopener">Open repository <span>↗</span></a>}
              <a className="button button--glass" href="/#contact">Discuss a project <span>↗</span></a>
            </div>
          </div>
          <div className="case-visual-wrap"><ProjectVisual project={project} /></div>
        </div>
      </section>

      <section className="case-story">
        <div className="case-story-intro"><span className="section-kicker"><span>01</span> / THE CHALLENGE</span><h2>Start with<br /><em>the real problem.</em></h2></div>
        <div className="case-story-copy glass-panel"><p>{project.problem}</p><span className="tiny-label">STATUS · {project.status.toUpperCase()}</span></div>
      </section>
      <section className="case-story case-story--reverse">
        <div className="case-story-intro"><span className="section-kicker"><span>02</span> / THE APPROACH</span><h2>Make the idea<br /><em>workable.</em></h2></div>
        <div className="case-story-copy glass-panel"><p>{project.approach}</p><ul className="case-highlights">{project.highlights.map((highlight) => <li key={highlight}><span>✳</span>{highlight}</li>)}</ul></div>
      </section>
      <section className="case-details-grid">
        <div className="case-detail-card glass-panel"><span className="tiny-label">WHAT I TOOK AWAY</span><h3>From a concept to a prototype.</h3><p>{project.outcome}</p></div>
        <div className="case-detail-card case-detail-card--boundary glass-panel"><span className="tiny-label">SCOPE & LIMITS</span><h3>Clear boundaries make better work.</h3><p>{project.boundary || "This case study summarizes the prototype and public repository; it does not claim outcomes beyond the available project evidence."}</p></div>
      </section>
      <section className="case-stack glass-panel"><div><span className="tiny-label">TOOLS & TECHNOLOGIES</span><h3>What brought it to life</h3></div><div className="tag-list tag-list--large">{project.stack.map((item) => <span key={item}>{item}</span>)}</div></section>
      {project.image && <section className="case-screenshot"><span className="tiny-label">PROTOTYPE SCREEN · VOXSHIELD</span><div className="case-screenshot-frame"><Image src="/images/projects/voxshield-mobile.png" alt="Mobile preview of the VoxShield interface" fill sizes="(max-width: 720px) 90vw, 440px" /></div><p>The repository includes desktop and mobile prototype previews. These screens show the interface concept, not a claim of validated production detection.</p></section>}
      <section className="next-project"><span className="tiny-label">NEXT CASE STUDY</span><Link href={`/projects/${nextProject.slug}`}><span>{nextProject.name}</span><b>↗</b></Link></section>
    </main>
  );
}
