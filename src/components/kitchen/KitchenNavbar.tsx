"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { idx: "01", label: "home", href: "/", match: (p: string) => p === "/" },
  { idx: "02", label: "projects", href: "/projects", match: (p: string) => p.startsWith("/projects") },
  { idx: "03", label: "cv", href: "/cv", match: (p: string) => p.startsWith("/cv") },
  { idx: "04", label: "ttunatartare 🍣", href: "/ttunatartare", match: (p: string) => p.startsWith("/ttunatartare") },
];

export default function KitchenNavbar() {
  const pathname = usePathname() || "/";

  return (
    <div className="k-nav-wrap">
      <header className="knife-nav" aria-label="Main navigation">
        <svg className="knife-svg" viewBox="0 0 1000 100" preserveAspectRatio="none" aria-hidden="true">
          <path d="M34 27C13 28 2 37 2 50s11 22 32 23l266 1V26Z" fill="#5a3b24" stroke="#1c1a17" strokeWidth="2.6" />
          <path d="M34 33C20 34 10 40 10 50s10 16 24 17l266 1V32Z" fill="#6f4a2c" opacity=".55" />
          <rect x="296" y="20" width="22" height="60" rx="4" fill="#c8c2b6" stroke="#1c1a17" strokeWidth="2.6" />
          <path d="M318 17L848 12C918 13 974 28 1000 50C970 69 922 84 848 87L318 89Z" fill="#ede8da" stroke="#1c1a17" strokeWidth="2.6" strokeLinejoin="round" />
          <path d="M330 88L848 86C916 83 964 69 994 51" fill="none" stroke="#8a887f" strokeWidth="2.4" />
          <path d="M430 28C520 22 680 22 820 25" fill="none" stroke="#fbf7ed" strokeWidth="3" opacity=".9" />
          <circle cx="34" cy="50" r="4.6" fill="#e6c25c" stroke="#1c1a17" strokeWidth="2" />
          <circle cx="76" cy="50" r="4.6" fill="#e6c25c" stroke="#1c1a17" strokeWidth="2" />
          <circle cx="118" cy="50" r="4.6" fill="#e6c25c" stroke="#1c1a17" strokeWidth="2" />
        </svg>
        <Link className="knife-brand" href="/">
          🍣 tuna<span className="at">@</span>portfolio:~$
        </Link>
        <nav className="knife-links" aria-label="Sections">
          {links.map((l, i) => (
            <span key={l.href} className="knife-link-wrap" style={{ display: "contents" }}>
              {i > 0 && <span className="sep" aria-hidden="true">│</span>}
              <Link
                href={l.href}
                className={l.match(pathname) ? "on" : undefined}
                aria-current={l.match(pathname) ? "page" : undefined}
              >
                <span className="idx">{l.idx}</span>
                {l.label}
              </Link>
            </span>
          ))}
        </nav>
      </header>
    </div>
  );
}
