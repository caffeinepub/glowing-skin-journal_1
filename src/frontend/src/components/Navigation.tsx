import { useEffect, useState } from "react";

export function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const navLinks = [
    { label: "About", href: "#solution" },
    { label: "Programs", href: "#programs" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled ? "bg-white shadow-xs" : "bg-white/95"
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3 sm:py-4">
        <div className="flex items-center justify-between">
          {/* Mobile menu button */}
          <button
            type="button"
            className="sm:hidden p-2 text-warm-gray hover:text-warm-brown transition-colors"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
            data-ocid="nav.toggle"
          >
            <div className="space-y-1.5">
              <span
                className={`block w-6 h-0.5 bg-current transition-all duration-300 ${
                  mobileOpen ? "rotate-45 translate-y-2" : ""
                }`}
              />
              <span
                className={`block w-6 h-0.5 bg-current transition-all duration-300 ${
                  mobileOpen ? "opacity-0" : ""
                }`}
              />
              <span
                className={`block w-6 h-0.5 bg-current transition-all duration-300 ${
                  mobileOpen ? "-rotate-45 -translate-y-2" : ""
                }`}
              />
            </div>
          </button>

          {/* Logo */}
          <div className="flex-1 sm:flex-none text-center sm:mx-auto">
            <a href="#hero" className="inline-block group">
              <div className="text-xs text-warm-gray tracking-[0.2em] uppercase mb-0.5 font-sans">
                ✿
              </div>
              <h1 className="font-serif text-lg sm:text-xl font-semibold text-warm-brown tracking-wide leading-none">
                Glowing Skin Journal
              </h1>
            </a>
          </div>

          {/* Desktop nav */}
          <nav
            className="hidden sm:flex items-center gap-8"
            aria-label="Main navigation"
          >
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                data-ocid="nav.link"
                className="text-xs uppercase tracking-[0.15em] text-warm-gray hover:text-clay font-sans font-medium transition-colors duration-200"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Spacer for mobile */}
          <div className="sm:hidden w-10" />
        </div>

        {/* Mobile menu */}
        {mobileOpen && (
          <nav
            className="sm:hidden pt-4 pb-2 border-t border-border mt-3"
            aria-label="Mobile navigation"
          >
            <div className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  data-ocid="nav.link"
                  className="text-sm uppercase tracking-[0.15em] text-warm-gray hover:text-clay font-sans font-medium transition-colors py-1"
                  onClick={() => setMobileOpen(false)}
                >
                  {link.label}
                </a>
              ))}
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
