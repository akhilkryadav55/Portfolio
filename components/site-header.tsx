"use client";

import Link from "next/link";
import { useState } from "react";
import { BrandMark } from "@/components/brand-mark";

const navLinks = [
  { label: "About", href: "/#about" },
  { label: "Selected work", href: "/#work" },
  { label: "Experience", href: "/#experience" },
  { label: "Notes", href: "/notes" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  return (
    <header className="site-header">
      <Link className="brand-lockup" href="/" aria-label="Akhil kr. Yadav home" onClick={() => setOpen(false)}>
        <span className="brand-monogram">AK<span>.</span></span>
        <span className="brand-name">Akhil kr. Yadav</span>
      </Link>
      <nav className="desktop-nav" aria-label="Main navigation">
        {navLinks.map((item) => <Link href={item.href} key={item.label}>{item.label}</Link>)}
      </nav>
      <div className="header-actions">
        <a className="header-icon" href="mailto:akhilkumaryadav55@gmail.com" aria-label="Email Akhil">
          <BrandMark kind="mail" />
        </a>
        <a className="header-icon" href="tel:+918950431644" aria-label="Call Akhil">
          <BrandMark kind="phone" />
        </a>
        <a className="button button--small button--gold" href="/#contact">Hire me <span aria-hidden="true">↗</span></a>
        <button
          className="menu-toggle"
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
        >
          <span /><span />
        </button>
      </div>
      {open && (
        <nav className="mobile-nav" aria-label="Mobile navigation">
          {navLinks.map((item) => <Link href={item.href} key={item.label} onClick={() => setOpen(false)}>{item.label}</Link>)}
          <Link href="/#contact" className="mobile-nav-cta" onClick={() => setOpen(false)}>Hire me <span aria-hidden="true">↗</span></Link>
        </nav>
      )}
    </header>
  );
}
