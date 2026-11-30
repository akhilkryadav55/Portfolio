import type { Metadata } from "next";
import Link from "next/link";
import { ProjectCard } from "@/components/project-card";
import { ScrollReveal } from "@/components/scroll-reveal";
import { projects } from "@/data/projects";

export const metadata: Metadata = { title: "Projects", description: "Case studies from Akhil kr. Yadav across AI, data science, software, and security." };

export default function ProjectsPage() {
  return (
    <main className="subpage section-shell">
      <section className="subpage-hero">
        <Link className="back-link" href="/#work">← Back to home</Link>
        <p className="section-kicker"><span>WORK INDEX</span> / AI · DATA · SOFTWARE</p>
        <h1>Projects with<br /><em>a point of view.</em></h1>
        <p className="subpage-lede">Each case study lays out the problem, the approach, my role, and the prototype’s boundaries.</p>
      </section>
      <section className="project-grid project-grid--archive">
        {projects.map((project, index) => <ScrollReveal key={project.slug} delay={index % 3 * 60}><ProjectCard project={project} index={index} /></ScrollReveal>)}
      </section>
    </main>
  );
}
