import { BrandKind, BrandMark } from "@/components/brand-mark";

export type SocialLink = {
  label: string;
  kind: BrandKind;
  href: string;
  hint: string;
};

export const socialLinks: SocialLink[] = [
  { label: "GitHub", kind: "github", href: "https://github.com/akhilkryadav55", hint: "Code and projects" },
  { label: "LinkedIn", kind: "linkedin", href: "https://www.linkedin.com/in/akhil-kr-yadav-532062386", hint: "Connect professionally" },
  { label: "Unstop", kind: "unstop", href: "https://unstop.com/u/akhilyad34963", hint: "Competitions and profile" },
  { label: "AWS Builder Center", kind: "aws", href: "https://builder.aws.com/profile?tab=badges", hint: "Builder profile and badges" },
  { label: "Upwork", kind: "upwork", href: "https://www.upwork.com/nx/find-work/best-matches", hint: "Freelance platform" },
  { label: "Instagram", kind: "instagram", href: "https://www.instagram.com/akhilkryadav_55/", hint: "Instagram profile" },
];

export function SocialLinks({ compact = false }: { compact?: boolean }) {
  return (
    <div className={compact ? "social-links social-links--compact" : "social-links"}>
      {socialLinks.map((item) => (
        <a
          className="social-link"
          href={item.href}
          key={item.label}
          target="_blank"
          rel="noreferrer noopener"
          aria-label={`${item.label}: ${item.hint}`}
        >
          <span className="social-icon"><BrandMark kind={item.kind} /></span>
          {!compact && <span>{item.label}</span>}
        </a>
      ))}
    </div>
  );
}
