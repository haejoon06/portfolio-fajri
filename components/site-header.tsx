import Link from "next/link";
import { ThemeToggle } from "@/components/theme-toggle";
import { profile } from "@/lib/profile";

const links = [
  { href: "/#about", label: "About" },
  { href: "/#publications", label: "Publications" },
  { href: "/#projects", label: "Projects" },
  { href: "/cv", label: "CV" },
  { href: "/#contact", label: "Contact" }
];

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="container nav">
        <Link className="brand" href="/">
          <span className="brand-dot">F</span>
          <span>{profile.brandShort}</span>
        </Link>
        <nav className="nav-links" aria-label="Main">
          <ThemeToggle />
          {links.map((link) => (
            <Link key={link.href} href={link.href}>
              {link.label}
            </Link>
          ))}
          <a href={profile.contact.scholar} rel="noopener noreferrer" target="_blank">
            Scholar
          </a>
          <a href={profile.contact.github} rel="noopener noreferrer" target="_blank">
            GitHub
          </a>
        </nav>
      </div>
    </header>
  );
}
