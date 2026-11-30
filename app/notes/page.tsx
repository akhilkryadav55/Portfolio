import type { Metadata } from "next";
import Link from "next/link";
import { ScrollReveal } from "@/components/scroll-reveal";
import { notes } from "@/data/notes";

export const metadata: Metadata = { title: "Field Notes", description: "Short reflections on AI safety, legacy modernization, and AI product economics." };

export default function NotesPage() {
  return (
    <main className="subpage section-shell">
      <section className="subpage-hero">
        <Link className="back-link" href="/#notes">← Back to home</Link>
        <p className="section-kicker"><span>FIELD NOTES</span> / IDEAS FROM THE WORK</p>
        <h1>Learn in public.<br /><em>Build with intent.</em></h1>
        <p className="subpage-lede">A journal for the questions, trade-offs, and lessons that show up while building applied AI and software prototypes.</p>
      </section>
      <div className="journal-list">
        {notes.map((note, index) => <ScrollReveal key={note.slug} delay={index * 80}><Link className="journal-row glass-panel" href={`/notes/${note.slug}`}><span className="journal-index">0{index + 1}</span><div><span className="tiny-label">{note.category} · {note.readTime}</span><h2>{note.title}</h2><p>{note.excerpt}</p></div><b>↗</b></Link></ScrollReveal>)}
      </div>
    </main>
  );
}
