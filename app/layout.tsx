import type { Metadata } from "next";
import { SiteHeader } from "@/components/site-header";
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://www.akhilkumaryadav.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Akhil kr. Yadav | AI, Data Science & Software",
    template: "%s | Akhil kr. Yadav",
  },
  description:
    "Akhil kr. Yadav is an AI and Data Science undergraduate, project lead, and software builder exploring applied AI, agentic systems, data analytics, and full-stack development.",
  keywords: [
    "Akhil kr. Yadav",
    "AI Engineer",
    "Data Scientist",
    "Data Analyst",
    "Python Developer",
    "Full Stack Developer",
    "Agentic AI",
    "Machine Learning",
    "Portfolio",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    title: "Akhil kr. Yadav | AI, Data Science & Software",
    description: "Projects, experience, and ideas from Akhil kr. Yadav.",
    url: siteUrl,
    siteName: "Akhil kr. Yadav",
    images: [{ url: "/images/akhil-profile.jpg", width: 1024, height: 1536, alt: "Portrait of Akhil kr. Yadav" }],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Akhil kr. Yadav | AI, Data Science & Software",
    description: "Projects, experience, and ideas from Akhil kr. Yadav.",
    images: ["/images/akhil-profile.jpg"],
  },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Akhil kr. Yadav",
  url: siteUrl,
  image: `${siteUrl}/images/akhil-profile.jpg`,
  email: "akhilkumaryadav55@gmail.com",
  telephone: "+91 8950431644",
  jobTitle: "AI and Data Science Builder",
  description: "AI and Data Science undergraduate building software and applied AI prototypes.",
  sameAs: [
    "https://github.com/akhilkryadav55",
    "https://www.linkedin.com/in/akhil-kr-yadav-532062386",
    "https://unstop.com/u/akhilyad34963",
    "https://builder.aws.com/profile?tab=badges",
    "https://www.upwork.com/nx/find-work/best-matches",
    "https://www.instagram.com/akhilkryadav_55/",
  ],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c") }} />
        <SiteHeader />
        {children}
      </body>
    </html>
  );
}
