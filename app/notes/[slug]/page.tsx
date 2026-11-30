import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getNote, notes } from "@/data/notes";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return notes.map((note) => ({ slug: note.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const note = getNote(slug);
  return note ? { title: note.title, description: note.excerpt } : { title: "Note not found" };
}

export default async function NotePage({ params }: Props) {
  const { slug } = await params;
  const note = getNote(slug);
  if (!note) notFound();

  return (
    <main className="article-page section-shell">
      <Link className="back-link" href="/notes">← All field notes</Link>
      <article>
        <header className="article-header"><p className="section-kicker"><span>{note.category}</span> / {note.readTime}</p><h1>{note.title}</h1><p className="article-deck">{note.excerpt}</p><div className="article-author"><span className="brand-monogram">AK<span>.</span></span><span>Written by Akhil kr. Yadav<br /><small>AI · DATA · SOFTWARE</small></span></div></header>
        <div className="article-body">{note.paragraphs.map((paragraph, index) => <p key={index}>{paragraph}</p>)}<div className="article-endmark">✳</div></div>
      </article>
      <div className="article-foot"><span>KEEP THE CONVERSATION GOING</span><Link href="/#contact">Discuss a project <b>↗</b></Link></div>
    </main>
  );
}
