"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { useCart } from "./CartProvider";
import { BtnLabel } from "./BtnLabel";

const links = [
  { href: "/", label: "Home", match: (p: string) => p === "/" },
  { href: "/about", label: "About Us", match: (p: string) => p.startsWith("/about") },
  { href: "/shop", label: "Shop", match: (p: string) => p.startsWith("/shop") || p.startsWith("/products") },
  { href: "/blog", label: "Blog", match: (p: string) => p.startsWith("/blog") },
  { href: "/contact", label: "Contact", match: (p: string) => p.startsWith("/contact") },
];

export function Logo() {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true">
      <path fill="#183506" d="M16 2c6 5 8 10 8 15s-3 10-8 13c-5-3-8-8-8-13S10 7 16 2z" />
      <path stroke="#f5ef00" strokeWidth="1.6" fill="none" d="M16 8v20M16 15l-4-4M16 15l4-4M16 21l-5-4M16 21l5-4" />
    </svg>
  );
}

export function Header() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const { count, setOpen } = useCart();

  useEffect(() => setMenuOpen(false), [pathname]);

  return (
    <header className="site-head">
      <Link className="logo" href="/">
        <Logo />
        Your Brand.
      </Link>
      <nav className={menuOpen ? "nav open" : "nav"} aria-label="Main">
        {links.map((l) => (
          <Link key={l.href} href={l.href} className={l.match(pathname) ? "on" : undefined}>
            {l.label}
          </Link>
        ))}
      </nav>
      <div className="head-r">
        <button className="cart-btn" type="button" aria-label="Open cart" onClick={() => setOpen(true)}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M3 4h2l3 12h10l3-9H6" />
            <circle cx="9" cy="20" r="1.5" />
            <circle cx="18" cy="20" r="1.5" />
          </svg>
          Cart (<span className="cart-n">{count}</span>)
        </button>
        <Link className="btn" href="/contact">
          <BtnLabel>Contact Us</BtnLabel>
        </Link>
        <button className="menu-btn" type="button" aria-label="Menu" aria-expanded={menuOpen} onClick={() => setMenuOpen((o) => !o)}>
          ≡
        </button>
      </div>
    </header>
  );
}
