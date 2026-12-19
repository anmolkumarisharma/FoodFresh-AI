import { cn } from "@/lib/utils";

const STEPS = ["Upload Photo", "Result"];

export function StepIndicator({ current }: { current: 0 | 1 }) {
  return (
    <ol data-testid="scan-step-indicator" className="flex items-center gap-3 text-xs font-medium text-forest/50">
      {STEPS.map((s, i) => (
        <li key={s} className="flex items-center gap-3">
          <span
            className={cn(
              "inline-flex h-6 w-6 items-center justify-center rounded-full border text-[11px]",
              i < current && "border-moss bg-moss text-white",
              i === current && "border-forest bg-forest text-ivory",
              i > current && "border-forest/20",
            )}
          >
            {i + 1}
          </span>
          <span className={cn(i === current && "text-forest")}>{s}</span>
          {i < STEPS.length - 1 && <span className="h-px w-6 bg-forest/20 sm:w-10" />}
        </li>
      ))}
    </ol>
  );
}
