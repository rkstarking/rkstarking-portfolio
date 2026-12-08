import { useState } from "react";
import { Menu, X } from "lucide-react";
import { NAV_LINKS } from "../../data/portfolioConfig";

export default function Navbar({ links = NAV_LINKS }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  if (!links?.length) return null;

  return (
    <header className="sticky top-0 z-50 w-full px-4 pt-2 sm:px-0">
      <nav
        aria-label="Primary Navigation"
        className="mx-auto flex h-16 w-full max-w-4xl items-center justify-between rounded-2xl bg-cream/95 px-6 text-espresso shadow-xl shadow-espresso/10 backdrop-blur-sm sm:w-4/5 sm:justify-around"
      >
        {/* Mobile Brand / Anchor */}
        <a
          href="#home"
          className="text-base font-extrabold tracking-tight sm:hidden"
        >
          RK.
        </a>

        {/* Desktop Links */}
        <ul className="hidden w-full items-center justify-around font-bold sm:flex">
          {links.map((link) => (
            <li key={link.id}>
              <a
                href={link.href}
                className="rounded-lg px-3 py-1.5 transition-colors hover:bg-espresso/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-espresso"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Mobile Hamburger Toggle */}
        <button
          type="button"
          onClick={() => setIsMenuOpen((prev) => !prev)}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-nav-menu"
          aria-label={
            isMenuOpen ? "Close navigation menu" : "Open navigation menu"
          }
          className="rounded-lg p-2 transition-colors hover:bg-espresso/10 focus-visible:outline-2 focus-visible:outline-espresso sm:hidden"
        >
          {isMenuOpen ? (
            <X className="h-5 w-5" />
          ) : (
            <Menu className="h-5 w-5" />
          )}
        </button>
      </nav>

      {/* Mobile Dropdown Drawer */}
      {isMenuOpen && (
        <ul
          id="mobile-nav-menu"
          className="mx-auto mt-2 flex w-full flex-col gap-1 rounded-2xl bg-cream p-4 font-bold text-espresso shadow-xl shadow-espresso/15 sm:hidden"
        >
          {links.map((link) => (
            <li key={link.id}>
              <a
                href={link.href}
                onClick={() => setIsMenuOpen(false)}
                className="block rounded-xl px-4 py-2.5 transition-colors hover:bg-espresso/10"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}
