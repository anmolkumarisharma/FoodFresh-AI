import { Link } from "react-router-dom";
import { ArrowRight, HeartHandshake, Leaf, ScanLine, Upload, Users } from "lucide-react";
import { IMAGES } from "@/lib/images";
import { Botanical } from "@/components/Botanical";

const PILLARS = [
  { icon: Leaf, title: "Freshness, not identification", text: "Built to assess the visible condition of everyday Indian foods — from tomatoes to dal." },
  { icon: Users, title: "Shaped by community", text: "Households, vendors and community kitchens contribute photographs that inform future improvements." },
  { icon: HeartHandshake, title: "Honest by design", text: "Every result is a visual estimate, clearly labelled, never a guarantee of safety." },
];

export default function Home() {
  return (
    <>
      {/* HERO */}
      <section data-testid="home-hero" className="relative min-h-[100svh] overflow-hidden bg-forest">
        <img
          src={IMAGES.hero}
          alt="Basket of fresh corn, carrots and seasonal vegetables"
          className="absolute inset-0 h-full w-full object-cover object-[70%_center]"
        />
        <div className="absolute inset-0 bg-[linear-gradient(100deg,rgba(41,58,41,0.94)_0%,rgba(41,58,41,0.78)_42%,rgba(41,58,41,0.15)_80%)]" />
        <Botanical className="absolute -left-8 bottom-0 h-[420px] text-sage/15" />

        <div className="relative mx-auto flex min-h-[100svh] max-w-7xl flex-col justify-center px-5 pb-40 pt-32 sm:px-8 lg:pb-24">
          <p className="eyebrow animate-fade-up !text-sage">Visual freshness assessment · Made for India</p>
          <h1
            data-testid="home-hero-heading"
            className="animate-fade-up mt-6 max-w-3xl text-5xl leading-[1.04] text-ivory sm:text-6xl lg:text-[5.4rem]"
            style={{ animationDelay: "80ms" }}
          >
            Know what's fresh.
            <br />
            <em className="font-normal text-sage">Waste less.</em>
          </h1>
          <p
            data-testid="home-hero-subtext"
            className="animate-fade-up mt-7 max-w-xl text-base leading-relaxed text-ivory/80 sm:text-lg"
            style={{ animationDelay: "160ms" }}
          >
            Check food freshness and help reduce food waste with AI.
          </p>
          <div className="animate-fade-up mt-10 flex flex-wrap gap-3" style={{ animationDelay: "240ms" }}>
            <Link to="/scan/upload" data-testid="hero-start-exploring-button" className="btn-primary !bg-sage !text-forest hover:!bg-white">
              Start Exploring <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/how-it-works"
              data-testid="hero-how-it-works-button"
              className="btn-secondary !border-ivory/40 !bg-transparent !text-ivory hover:!border-ivory hover:!bg-ivory/10"
            >
              How It Works
            </Link>
          </div>
        </div>

        {/* Corner scanning card */}
        <Link
          to="/scan/upload"
          data-testid="hero-scan-card"
          className="group absolute bottom-6 right-5 w-[260px] rounded-lg border border-white/50 bg-ivory/95 p-3 shadow-[0_24px_60px_-24px_rgba(0,0,0,0.55)] transition-transform duration-300 hover:-translate-y-1 sm:right-8 sm:w-[290px] lg:bottom-10"
        >
          <div className="relative h-28 overflow-hidden rounded-md sm:h-32">
            <img src={IMAGES.tomatoes} alt="Tomatoes being scanned" className="h-full w-full object-cover" />
            <div className="absolute inset-3 rounded border border-white/80" />
            <div className="animate-scan-line absolute inset-x-3 top-3 h-px bg-sage shadow-[0_0_12px_2px_rgba(220,233,187,0.9)] [--scan-distance:88px] sm:[--scan-distance:100px]" />
          </div>
          <div className="mt-3 flex items-center justify-between px-1">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-moss">Freshness check</p>
              <p className="mt-0.5 font-heading text-base text-forest">Scan your food</p>
            </div>
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-forest text-ivory transition-transform duration-300 group-hover:rotate-12">
              <ScanLine className="h-4 w-4" />
            </span>
          </div>
        </Link>
      </section>

      {/* INTRO */}
      <section className="relative mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:py-32">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="eyebrow">Why FoodFresh</p>
            <h2 className="mt-4 text-4xl leading-tight text-forest sm:text-5xl">
              A calmer way to decide what stays and what goes.
            </h2>
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <p className="text-lg leading-relaxed text-forest/75">
              Every day, perfectly good food is thrown away because we are unsure — and sometimes spoiled food is kept for
              too long. FoodFresh AI offers a quick visual second opinion, grounded in photographs from real Indian kitchens
              and markets.
            </p>
            <div className="mt-12 divide-y divide-border border-y border-border">
              {PILLARS.map((p) => (
                <div key={p.title} className="flex gap-5 py-6">
                  <p.icon className="mt-1 h-5 w-5 shrink-0 text-moss" strokeWidth={1.6} />
                  <div>
                    <h3 className="text-xl text-forest">{p.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-forest/65">{p.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* EDITORIAL IMAGE BAND */}
      <section className="bg-cream">
        <div className="mx-auto grid max-w-7xl gap-6 px-5 py-24 sm:px-8 md:grid-cols-12 lg:py-28">
          <figure className="relative md:col-span-7">
            <img src={IMAGES.vendorCart} alt="Street vendor cart with green chillies and spices" className="h-[340px] w-full rounded-md object-cover sm:h-[460px]" />
            <figcaption className="mt-3 text-xs uppercase tracking-[0.18em] text-forest/50">For local vendors</figcaption>
          </figure>
          <div className="flex flex-col justify-end gap-6 md:col-span-5">
            <img src={IMAGES.onionPlate} alt="Onion, lemon and cucumber on a plate" className="h-[220px] w-full rounded-md object-cover sm:h-[260px]" />
            <div className="rounded-md border border-border bg-white p-7 shadow-[0_18px_40px_-30px_rgba(41,58,41,0.5)]">
              <p className="eyebrow">Two ways to check</p>
              <div className="mt-5 flex items-center gap-2.5 text-sm text-forest">
                <Upload className="h-4 w-4 text-moss" /> Upload a food photo
              </div>
              <Link to="/scan/upload" data-testid="home-band-start-scan-button" className="btn-primary mt-7 w-full">
                Start a freshness check <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* COMMUNITY CTA */}
      <section className="relative overflow-hidden bg-blush">
        <Botanical className="absolute right-6 top-1/2 h-72 -translate-y-1/2 text-forest/10" />
        <div className="relative mx-auto max-w-7xl px-5 py-24 sm:px-8">
          <p className="eyebrow">Community</p>
          <h2 className="mt-4 max-w-2xl text-4xl leading-tight text-forest sm:text-5xl">Be part of the freshness movement.</h2>
          <p className="mt-5 max-w-xl text-forest/70">
            Share photographs of everyday foods — fresh or spoiled — to support future freshness research.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link to="/community" data-testid="home-community-cta-button" className="btn-primary">
              Contribute a photo <ArrowRight className="h-4 w-4" />
            </Link>
            <Link to="/about" data-testid="home-about-cta-button" className="btn-secondary">
              About the project
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
