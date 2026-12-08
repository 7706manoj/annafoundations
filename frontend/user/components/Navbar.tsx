
"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Menu, X, ChevronDown, HeartHandshake } from "lucide-react";
const workLinks = [
  { label: "Food Distribution", href: "/our-work/food-distribution" },
  { label: "Orphans & Children", href: "/our-work/orphans-children" },
  { label: "Widows & Families", href: "/our-work/widows-families" },
  { label: "Elderly Care", href: "/our-work/elderly-care" },
  { label: "Medical Assistance", href: "/our-work/medical-assistance" },
  { label: "Community Support", href: "/our-work/community-support" },
];

const links = [
  { label: "Home", href: "/#home" },
  { label: "About Us", href: "/#about" },
   { label: "Gallery", href: "/#gallery" },
  { label: "Scripture", href: "/#scripture" },
  { label: "Our Team", href: "/#leadership" },
  

];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);



  return (
    <header className="header">
      <Link href="/#home" className="brand">
        <Image
          src="/images/Logo1.png"
          alt="ANNA FOUNDATIONS logo"
          width={60}
          height={60}
          priority
          className="brand-logo"
        />
        <span className="brand-text">
          <span className="brand-name">
            <strong className="brand-anna">ANNA</strong>
            <strong className="brand-foundations">FOUNDATIONS</strong>
          </span>
          <small>Regd. No. 170/2026</small>
        </span>
      </Link>

      {/* Desktop Navigation */}
      <nav className="nav desktop-nav">
        {links.slice(0, 2).map((link) => (
          <Link href={link.href} key={link.label}>
            {link.label}
          </Link>
        ))}

        <div className="nav-dropdown">
          <button className="nav-dropdown-trigger" type="button">
            <strong>Our Work</strong>
            <ChevronDown size={15} />
          </button>

          <div className="nav-dropdown-menu">
            {workLinks.map((link) => (
              <Link href={link.href} key={link.href}>
                {link.label}
              </Link>
            ))}
          </div>
        </div>

        {links.slice(2).map((link) => (
          <Link href={link.href} key={link.label}>
            {link.label}
          </Link>
        ))}
      </nav>

<Link className="button header-button desktop-button" href="/#contact-form">
  <HeartHandshake size={18} />
  Get Involved
</Link>

     

      {/* Mobile Menu Button */}
      <button
        className="mobile-menu-button"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label={menuOpen ? "Close menu" : "Open menu"}
        aria-expanded={menuOpen}
      >
        {menuOpen ? <X size={26} /> : <Menu size={26} />}
      </button>

      {/* Mobile Navigation */}
      {menuOpen && (
        <nav className="mobile-nav">
          {links.slice(0, 2).map((link) => (
            <Link
              href={link.href}
              key={link.label}
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </Link>
          ))}

          <details className="mobile-work-dropdown">
            <summary>
              Our Work <ChevronDown size={16} />
            </summary>

            <div className="mobile-work-options">
              {workLinks.map((link) => (
                <Link
                  href={link.href}
                  key={link.href}
                  onClick={() => setMenuOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </details>

          {links.slice(2).map((link) => (
            <Link
              href={link.href}
              key={link.label}
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </Link>
          ))}

      <Link
  className="button mobile-get-involved"
  href="/#contact-form"
  onClick={() => setMenuOpen(false)}
>
  <HeartHandshake size={18} />
  Get Involved
</Link>

          
        </nav>
      )}
    </header>
  );
}
