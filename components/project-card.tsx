import Link from "next/link";
import { Project } from "@/data/projects";
import { ProjectVisual } from "@/components/project-visual";

export function ProjectCard({ project, index = 0 }: { project: Project; index?: number }) {
  return (
    <article className={`project-card project-card--${project.tone} ${index === 0 ? "project-card--lead" : ""}`}>
      <Link className="project-card-link" href={`/projects/${project.slug}`} aria-label={`Read the ${project.name} case study`}>
        <ProjectVisual project={project} compact />
        <div className="project-card-content">
          <div className="project-meta"><span>{project.eyebrow}</span><span>{project.status}</span></div>
          <h3>{project.name}</h3>
          <p>{project.summary}</p>
          <div className="project-card-bottom">
            <div className="tag-list">{project.stack.slice(0, 3).map((item) => <span key={item}>{item}</span>)}</div>
            <span className="arrow-circle" aria-hidden="true">↗</span>
          </div>
        </div>
      </Link>
    </article>
  );
}
