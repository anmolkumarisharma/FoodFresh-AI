import { cn } from "@/lib/utils";

/** Fine-line botanical sprig used as a subtle decorative accent. */
export function Botanical({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 220" fill="none" className={cn("pointer-events-none", className)} aria-hidden="true">
      <path d="M60 218C60 150 58 90 66 4" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
      {[30, 60, 90, 120, 150, 180].map((y, i) => (
        <g key={y}>
          <path
            d={`M${61 - i * 0.6} ${y + 10}C${40 - i} ${y}, ${30 - i} ${y - 14}, ${34} ${y - 24}C${48} ${y - 18}, ${58} ${y - 6}, ${61 - i * 0.6} ${y + 10}Z`}
            stroke="currentColor"
            strokeWidth="1"
          />
          <path
            d={`M${62 - i * 0.6} ${y + 22}C${82 + i} ${y + 12}, ${92 + i} ${y - 2}, ${88} ${y - 12}C${74} ${y - 6}, ${64} ${y + 6}, ${62 - i * 0.6} ${y + 22}Z`}
            stroke="currentColor"
            strokeWidth="1"
          />
        </g>
      ))}
    </svg>
  );
}
