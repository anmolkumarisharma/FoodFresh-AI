import { Link } from "react-router-dom";
import { Logo } from "@/components/Logo";
import { NAV_LINKS } from "@/components/SiteHeader";
import { Botanical } from "@/components/Botanical";

export function SiteFooter() {
  return (
    <footer data-testid="site-footer" className="relative overflow-hidden bg-forest text-ivory">
      <Botanical className="absolute -right-6 -top-10 h-80 text-sage/10" />
      <div className="relative mx-auto grid max-w-7xl gap-12 px-5 py-16 sm:px-8 md:grid-cols-12">
        <div className="md:col-span-5">
          <Logo light testId="footer-logo-link" />
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-ivory/70">
            A community-focused food freshness assessment platform helping Indian households, local food vendors and
            community kitchens make better decisions about the food they already have.
          </p>
        </div>

        <div className="md:col-span-3">
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-sage">Explore</p>
          <ul className="mt-5 space-y-3 text-sm">
            {NAV_LINKS.map((l) => (
              <li key={l.to}>
                <Link to={l.to} data-testid={`footer-link-${l.id}`} className="text-ivory/75 transition-colors hover:text-sage">
                  {l.label}
                </Link>
              </li>
            ))}
            <li>
              <Link to="/scan/upload" data-testid="footer-link-new-scan" className="text-ivory/75 transition-colors hover:text-sage">
                New Scan
              </Link>
            </li>
          </ul>
        </div>

        <div className="md:col-span-4">
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-sage">Our purpose</p>
          <p className="mt-5 font-heading text-xl leading-snug text-ivory/90">
            Reduce avoidable food waste through accessible technology and community participation.
          </p>
        </div>
      </div>
      <div className="relative border-t border-ivory/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-5 py-6 text-xs text-ivory/55 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p data-testid="footer-copyright">© {new Date().getFullYear()} FoodFresh AI. All rights reserved.</p>
          <p>Visual estimates only — never a guarantee of food safety.</p>
        </div>
      </div>
    </footer>
  );
}
