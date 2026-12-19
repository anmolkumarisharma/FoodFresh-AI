import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { IMAGES } from "@/lib/images";
import { cn } from "@/lib/utils";

const STEPS = [
  {
    n: "01",
    title: "Capture or Upload",
    text: "Take a photograph of your food and upload the image or upload an existing image.",
    image: IMAGES.tomatoes,
    alt: "Hands holding fresh tomatoes",
    bg: "bg-cream",
  },
  {
    n: "02",
    title: "AI Assessment",
    text: "The freshness assessment system analyses visible food characteristics.",
    image: IMAGES.squash,
    alt: "Persimmons and squash on linen",
    bg: "bg-ivory",
  },
  {
    n: "03",
    title: "Community Contribution",
    text: "Community contributions can support future model improvements.",
    image: IMAGES.vendorCart,
    alt: "Local vendor cart with produce",
    bg: "bg-blush",
  },
];

export default function HowItWorks() {
  return (
    <div data-testid="how-it-works-page">
      <section className="bg-ivory pb-16 pt-[140px]">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <p className="eyebrow">How It Works</p>
          <h1 data-testid="how-it-works-heading" className="mt-4 max-w-3xl text-4xl leading-tight text-forest sm:text-5xl lg:text-6xl">
            Three simple steps, from kitchen counter to clearer decision.
          </h1>
        </div>
      </section>

      {STEPS.map((s, i) => (
        <section key={s.n} data-testid={`how-step-${i + 1}`} className={s.bg}>
          <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-20 sm:px-8 md:grid-cols-12">
            <div className={cn("md:col-span-6", i % 2 === 1 && "md:order-2 md:col-start-7")}>
              <img src={s.image} alt={s.alt} className="h-[300px] w-full rounded-md object-cover shadow-[0_24px_60px_-40px_rgba(41,58,41,0.7)] sm:h-[400px]" />
            </div>
            <div className={cn("md:col-span-5", i % 2 === 0 ? "md:col-start-8" : "md:order-1 md:col-start-1")}>
              <span className="font-heading text-7xl italic text-moss/70">{s.n}</span>
              <p className="eyebrow mt-4">Step {i + 1}</p>
              <h2 className="mt-3 text-3xl text-forest sm:text-4xl">{s.title}</h2>
              <p className="mt-4 text-lg leading-relaxed text-forest/70">{s.text}</p>
            </div>
          </div>
        </section>
      ))}

      <section className="bg-forest">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-5 py-20 sm:px-8 md:flex-row md:items-center">
          <h2 className="max-w-xl text-3xl text-ivory sm:text-4xl">Ready to check something from your kitchen?</h2>
          <div className="flex flex-wrap gap-3">
            <Link to="/scan/upload" data-testid="how-start-scan-button" className="btn-primary !bg-sage !text-forest hover:!bg-white">
              Start a scan <ArrowRight className="h-4 w-4" />
            </Link>
            <Link to="/community" data-testid="how-community-button" className="btn-secondary !border-ivory/40 !bg-transparent !text-ivory hover:!bg-ivory/10">
              Contribute
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
