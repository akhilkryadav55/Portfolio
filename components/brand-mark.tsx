export type BrandKind = "github" | "linkedin" | "unstop" | "aws" | "upwork" | "instagram" | "mail" | "phone";

export function BrandMark({ kind, className = "" }: { kind: BrandKind; className?: string }) {
  const common = { className, viewBox: "0 0 24 24", fill: "none", "aria-hidden": true as const };

  if (kind === "github") {
    return <svg {...common} fill="currentColor"><path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.55.1.76-.24.76-.53v-2.02c-3.1.68-3.75-1.31-3.75-1.31-.5-1.29-1.23-1.63-1.23-1.63-1.01-.69.08-.68.08-.68 1.12.08 1.71 1.15 1.71 1.15 1 1.7 2.62 1.21 3.26.92.1-.72.39-1.21.71-1.49-2.47-.28-5.07-1.24-5.07-5.52 0-1.22.44-2.22 1.15-3-.12-.28-.5-1.42.11-2.96 0 0 .94-.3 3.05 1.14a10.6 10.6 0 0 1 5.55 0c2.11-1.43 3.05-1.14 3.05-1.14.61 1.54.23 2.68.11 2.96.72.78 1.15 1.78 1.15 3 0 4.29-2.6 5.23-5.08 5.51.4.35.76 1.02.76 2.06V22c0 .29.2.63.77.52A11.1 11.1 0 0 0 12 .9Z"/></svg>;
  }
  if (kind === "linkedin") {
    return <svg {...common}><path fill="currentColor" d="M4.6 3.2a1.75 1.75 0 1 1 0 3.5 1.75 1.75 0 0 1 0-3.5ZM3.1 8.4h3v12.3h-3V8.4Zm4.9 0h2.9v1.7h.04c.4-.77 1.38-1.93 3.24-1.93 3.46 0 4.1 2.27 4.1 5.22v7.3h-3v-6.47c0-1.54-.03-3.52-2.15-3.52-2.16 0-2.49 1.68-2.49 3.41v6.58H8V8.4Z"/></svg>;
  }
  if (kind === "instagram") {
    return <svg {...common} stroke="currentColor" strokeWidth="1.7"><rect x="3.2" y="3.2" width="17.6" height="17.6" rx="5"/><circle cx="12" cy="12" r="4.1"/><circle cx="17.7" cy="6.5" r=".8" fill="currentColor" stroke="none"/></svg>;
  }
  if (kind === "mail") {
    return <svg {...common} stroke="currentColor" strokeWidth="1.7"><rect x="2.8" y="4.8" width="18.4" height="14.4" rx="3"/><path d="m4 6 8 6.6L20 6"/></svg>;
  }
  if (kind === "phone") {
    return <svg {...common} stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d="M7.1 3.2h2.7l1.3 4.1-1.7 1.6a15.6 15.6 0 0 0 5.7 5.7l1.6-1.7 4.1 1.3v2.7c0 1.2-1 2.1-2.1 2.1A16.4 16.4 0 0 1 5 5.3c0-1.2.9-2.1 2.1-2.1Z"/></svg>;
  }
  if (kind === "aws") {
    return <svg {...common}><text x="2.8" y="14.7" fill="currentColor" fontSize="9" fontWeight="800" letterSpacing="-.6">aws</text><path d="M4.8 18.2c3.5 2.2 8.6 2.5 13.2.2" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/><path d="m17.3 17.5 1.5.8-1.1 1.2" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/></svg>;
  }
  if (kind === "upwork") {
    return <svg {...common}><path d="M3.2 13.6c2.7 0 3.9-2.1 4.4-4.8.8 2.2 1.1 4.4 2.3 5.7.7.8 1.6 1.1 2.7 1.1 2.5 0 4.2-1.8 4.2-4.2 0-2.3-1.5-3.9-3.7-3.9-2 0-3.5 1.2-4.5 3.2M5.8 8.8l-2.6 8.6M13.1 7.5v2.1c0 1.3.1 2.4.4 3.4.4 1.4 1.2 2.6 2.7 2.6 1.8 0 2.8-1.5 2.8-3.6 0-1.9-1.1-3.3-2.9-3.3-1.2 0-2.2.6-3 1.6" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinecap="round" strokeLinejoin="round"/></svg>;
  }
  return <svg {...common} stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M5 5.3h8.6a4.2 4.2 0 1 1 0 8.4H9.1"/><path d="m9.2 10.5 4.1 9.2M5 5.3v13.9M18 18.8v-1.4"/></svg>;
}
