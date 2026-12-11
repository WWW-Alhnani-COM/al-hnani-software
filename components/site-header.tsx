"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";

const links = [
  { href: "#services", label: "خدماتنا" },
  { href: "#method", label: "منهجيتنا" },
  { href: "#contact", label: "ابدأ مشروعك" }
];

export default function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link href="#home" className="brand" aria-label="الحناني للبرمجيات - الرئيسية">
          <span className="brand-mark">هـ<span>.</span></span>
          <span className="brand-copy"><strong>الحناني</strong><small>للبرمجيات</small></span>
        </Link>
        <nav className={open ? "main-nav is-open" : "main-nav"} aria-label="التنقل الرئيسي">
          {links.map((link) => (
            <Link key={link.href} href={link.href} onClick={() => setOpen(false)}>{link.label}</Link>
          ))}
        </nav>
        <Link href="#contact" className="header-cta">ناقش مشروعك <span>↗</span></Link>
        <button className="menu-toggle" type="button" aria-label={open ? "إغلاق القائمة" : "فتح القائمة"} aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? <X size={21} /> : <Menu size={21} />}
        </button>
      </div>
    </header>
  );
}