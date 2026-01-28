import { useState } from "react";
import { Menu, X } from "lucide-react";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinks = [
    { label: "Verify", href: "#analyzer" },
    { label: "How it works", href: "#how-it-works" },
    { label: "About", href: "#about" },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      <div className="mx-4 sm:mx-8 mt-4">
        <nav className="glass rounded-2xl px-6 py-4">
          <div className="flex items-center justify-between">
            {/* Logo — Wordmark only */}
            <a 
              href="#home" 
              className="font-display text-xl tracking-tight text-foreground"
            >
              VeriFact
            </a>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-1">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="px-4 py-2 text-sm text-muted-foreground hover:text-foreground transition-colors duration-300"
                >
                  {link.label}
                </a>
              ))}
            </div>

            {/* CTA */}
            <a 
              href="#analyzer"
              className="hidden md:block px-5 py-2.5 text-sm font-medium bg-foreground text-background rounded-xl hover:bg-foreground/90 transition-colors duration-300 press"
            >
              Start verifying
            </a>

            {/* Mobile Menu Toggle */}
            <button
              className="md:hidden p-2 -mr-2 text-muted-foreground hover:text-foreground transition-colors"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label="Toggle menu"
            >
              {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

          {/* Mobile Navigation */}
          {isMenuOpen && (
            <div className="md:hidden pt-6 pb-2 animate-fade-in">
              <nav className="flex flex-col gap-1">
                {navLinks.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    className="px-4 py-3 text-muted-foreground hover:text-foreground transition-colors rounded-xl"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {link.label}
                  </a>
                ))}
                <a 
                  href="#analyzer"
                  className="mt-4 px-5 py-3 text-sm font-medium bg-foreground text-background rounded-xl text-center"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Start verifying
                </a>
              </nav>
            </div>
          )}
        </nav>
      </div>
    </header>
  );
};

export default Header;
