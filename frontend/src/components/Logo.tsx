import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={cn("h-8 w-8", className)} aria-hidden="true">
      <circle cx="16" cy="16" r="15" fill="#293A29" />
      <path d="M10 21c0-6.5 4.6-11 12-11-.3 7.3-4.8 12-11 12" fill="#DCE9BB" />
      <path d="M11 21.5c2.2-3.6 5-6.2 8.5-8" stroke="#293A29" strokeWidth="1.3" fill="none" strokeLinecap="round" />
    </svg>
  );
}

export function Logo({ light = false, testId = "brand-logo-link" }: { light?: boolean; testId?: string }) {
  return (
    <Link to="/" data-testid={testId} className="group inline-flex items-center gap-2.5">
      <LogoMark className="transition-transform duration-300 group-hover:rotate-[-8deg]" />
      <span className={cn("font-heading text-xl font-semibold tracking-tight", light ? "text-ivory" : "text-forest")}>
        FoodFresh<span className="ml-1 font-sans text-xs font-semibold uppercase tracking-[0.2em] text-moss">AI</span>
      </span>
    </Link>
  );
}
