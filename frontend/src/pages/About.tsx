import { Link } from "react-router-dom";
import { ArrowRight, Recycle, ShieldCheck, ShoppingBasket, Smartphone, Users } from "lucide-react";
import { IMAGES } from "@/lib/images";
import { Botanical } from "@/components/Botanical";

const VALUES = [
  { icon: ShoppingBasket, title: "Responsible consumption", text: "Encouraging thoughtful use of the food we already buy, cook and sell." },
  { icon: Recycle, title: "Food waste reduction", text: "Helping households and vendors avoid discarding food that is still good." },
  { icon: Users, title: "Community participation", text: "Built with photographs and insight from the people who handle food every day." },
  { icon: Smartphone, title: "Accessible technology", text: "A simple web experience that works on the phones people already own." },
  { icon: ShieldCheck, title: "Responsible AI", text: "Transparent about limits: estimates are labelled clearly and never presented as guarantees." },
];

export default function About() {
  return (
    <div data-testid="about-page">
      <section className="relative overflow-hidden bg-ivory pb-20 pt-[140px]">
        <Botanical className="absolute -right-4 top-24 h-96 text-moss/20" />
        <div className="relative mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="eyebrow">About</p>
            <h1 data-testid="about-heading" className="mt-4 text-4xl leading-tight text-forest sm:text-5xl lg:text-6xl">
              Technology and community, working against avoidable food waste.
            </h1>
          </div>
          <div className="lg:col-span-4 lg:col-start-9 lg:pt-14">
            <p className="text-lg leading-relaxed text-forest/75">
              FoodFresh AI aims to combine technology and community participation to help reduce avoidable food waste —
              supporting Indian households, local food vendors and community kitchens with a quick, honest visual check.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-cream">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 py-24 sm:px-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <img src={IMAGES.spiceMarket} alt="Spice vendor in an Indian market" className="h-[360px] w-full rounded-md object-cover lg:sticky lg:top-28 lg:h-[520px]" />
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <p className="eyebrow">What we stand for</p>
            <ul className="mt-6 divide-y divide-border border-y border-border">
              {VALUES.map((v, i) => (
                <li key={v.title} data-testid={`about-value-${i + 1}`} className="flex gap-5 py-7">
                  <v.icon className="mt-1 h-5 w-5 shrink-0 text-moss" strokeWidth={1.6} />
                  <div>
                    <h2 className="text-2xl text-forest">{v.title}</h2>
                    <p className="mt-1.5 leading-relaxed text-forest/70">{v.text}</p>
                  </div>
                </li>
              ))}
            </ul>
            <div className="mt-10 flex flex-wrap gap-3">
              <Link to="/scan/upload" data-testid="about-start-scan-button" className="btn-primary">
                Try a freshness check <ArrowRight className="h-4 w-4" />
              </Link>
              <Link to="/community" data-testid="about-community-button" className="btn-secondary">
                Join the community
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
