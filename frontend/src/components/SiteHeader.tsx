import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu, ScanLine, X } from "lucide-react";
import { Logo } from "@/components/Logo";
import { cn } from "@/lib/utils";

export const NAV_LINKS = [
  { to: "/", label: "Home", id: "home" },
  { to: "/how-it-works", label: "How It Works", id: "how-it-works" },
  { to: "/community", label: "Community", id: "community" },
  { to: "/about", label: "About", id: "about" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      data-testid="site-header"
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,border-color] duration-300",
        scrolled || open
          ? "border-b border-border/80 bg-ivory/95 shadow-[0_6px_24px_-18px_rgba(41,58,41,0.5)] backdrop-blur-md"
          : "border-b border-transparent bg-ivory/80 backdrop-blur-sm",
      )}
    >
      <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-5 sm:px-8">
        <Logo />

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
          {NAV_LINKS.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end
              data-testid={`nav-link-${l.id}`}
              className={({ isActive }) =>
                cn(
                  "relative px-4 py-2 text-sm font-medium transition-colors duration-200 hover:text-forest",
                  isActive ? "text-forest" : "text-forest/60",
                  "after:absolute after:inset-x-4 after:-bottom-0.5 after:h-px after:origin-left after:bg-moss after:transition-transform after:duration-300",
                  isActive ? "after:scale-x-100" : "after:scale-x-0 hover:after:scale-x-100",
                )
              }
            >
              {l.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link to="/scan/upload" data-testid="nav-new-scan-button" className="btn-primary !px-5 !py-2.5">
            <ScanLine className="h-4 w-4" />
            New Scan
          </Link>
          <button
            type="button"
            data-testid="nav-mobile-menu-toggle"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-forest/15 text-forest transition-colors hover:bg-cream lg:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <nav data-testid="nav-mobile-menu" className="animate-fade-up border-t border-border bg-ivory px-5 pb-6 pt-2 lg:hidden" aria-label="Mobile">
          {NAV_LINKS.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end
              data-testid={`mobile-nav-link-${l.id}`}
              className={({ isActive }) =>
                cn(
                  "block border-b border-border/70 py-4 font-heading text-2xl transition-colors",
                  isActive ? "text-forest" : "text-forest/55 hover:text-forest",
                )
              }
            >
              {l.label}
            </NavLink>
          ))}
        </nav>
      )}
    </header>
  );
}
