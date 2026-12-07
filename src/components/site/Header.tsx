import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Menu, Sparkles, X } from "lucide-react";

const navLinks = [
  { href: "#how", label: "How it works" },
  { href: "#office-hours", label: "Live help" },
  { href: "#what", label: "What you get" },
  { href: "#pricing", label: "Pricing" },
  { href: "#faq", label: "FAQ" },
];

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth >= 768) setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("resize", onResize);
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="sticky top-0 z-50 backdrop-blur-md bg-background/80 border-b-[2.5px] border-border">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <Link to="/" className="flex items-center gap-2 group" onClick={closeMenu}>
          <div className="flex h-10 w-10 items-center justify-center rounded-sm bg-primary ink-border pop-sm transition-transform group-hover:rotate-[-6deg]">
            <span className="font-display text-xl font-bold text-primary-foreground">S</span>
          </div>
          <span className="font-display text-xl font-bold tracking-tight">
            Syncho<span className="text-primary"> Academy</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-7 md:flex">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} className="text-sm font-bold hover:text-primary transition-colors">
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href="https://learn.syncho.ai/login"
            className="hidden md:inline-flex text-sm font-bold hover:text-primary transition-colors px-3 py-2"
          >
            Student Login
          </a>
          <a
            href="#pricing"
            className="hidden md:inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-primary text-primary-foreground px-4 py-2 text-sm font-bold ink-border pop-sm pop-hover"
          >
            <Sparkles className="h-4 w-4" />
            Start free
          </a>
          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-background ink-border pop-sm md:hidden"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          id="mobile-menu"
          className="md:hidden border-t-[2.5px] border-border bg-background px-4 pb-4 pt-2 sm:px-6"
        >
          <ul className="flex flex-col">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={closeMenu}
                  className="block py-3 text-base font-bold hover:text-primary transition-colors"
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li className="mt-2 border-t-2 border-border/30 pt-2">
              <a
                href="https://learn.syncho.ai/login"
                onClick={closeMenu}
                className="block py-3 text-base font-bold hover:text-primary transition-colors"
              >
                Student Login
              </a>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
