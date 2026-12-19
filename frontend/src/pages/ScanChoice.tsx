import { useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, Camera, Upload } from "lucide-react";
import { IMAGES } from "@/lib/images";
import { useScan } from "@/lib/scan-context";
import { StepIndicator } from "@/components/StepIndicator";

const OPTIONS = [
  {
    to: "/scan/camera",
    id: "capture",
    letter: "A",
    icon: Camera,
    title: "Capture & Detect",
    text: "Use your device camera to photograph food right now, in good natural light.",
    image: IMAGES.tomatoes,
    alt: "Hands holding a basket of tomatoes",
  },
  {
    to: "/scan/upload",
    id: "upload",
    letter: "B",
    icon: Upload,
    title: "Upload a Photo",
    text: "Choose an existing JPG or PNG photograph of your food from your device.",
    image: IMAGES.radish,
    alt: "Fresh radishes on a wooden table",
  },
];

export default function ScanChoice() {
  const { resetScan } = useScan();
  // Arriving at the choice page always starts a clean scan.
  useEffect(() => resetScan(), [resetScan]);

  return (
    <section data-testid="scan-choice-page" className="min-h-[100svh] bg-cream pb-20 pt-[112px]">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <StepIndicator current={0} />
        <div className="mt-10 grid gap-6 lg:grid-cols-12 lg:items-end">
          <h1 data-testid="scan-choice-heading" className="text-4xl leading-tight text-forest sm:text-5xl lg:col-span-7 lg:text-6xl">
            How would you like to check your food?
          </h1>
          <p className="max-w-md text-forest/70 lg:col-span-4 lg:col-start-9">
            Pick one method. Each opens its own dedicated screen, so your camera and uploads never mix.
          </p>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {OPTIONS.map((o) => (
            <Link
              key={o.id}
              to={o.to}
              data-testid={`scan-option-${o.id}`}
              className="group relative flex flex-col overflow-hidden rounded-lg border border-border bg-white shadow-[0_20px_50px_-36px_rgba(41,58,41,0.6)] transition-[transform,box-shadow,border-color] duration-300 hover:-translate-y-1 hover:border-moss/60 hover:shadow-[0_30px_60px_-34px_rgba(41,58,41,0.7)]"
            >
              <div className="relative h-56 overflow-hidden sm:h-72">
                <img src={o.image} alt={o.alt} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]" />
                <span className="absolute left-5 top-5 font-heading text-5xl italic text-white/90 drop-shadow">{o.letter}</span>
              </div>
              <div className="flex flex-1 items-start justify-between gap-6 p-7">
                <div>
                  <div className="flex items-center gap-2.5 text-moss">
                    <o.icon className="h-4 w-4" strokeWidth={1.8} />
                    <span className="text-[11px] font-semibold uppercase tracking-[0.2em]">Option {o.letter}</span>
                  </div>
                  <h2 className="mt-3 text-3xl text-forest">{o.title}</h2>
                  <p className="mt-2 max-w-sm text-sm leading-relaxed text-forest/65">{o.text}</p>
                </div>
                <span className="mt-1 inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-forest/20 text-forest transition-[background-color,color,transform] duration-300 group-hover:rotate-45 group-hover:bg-forest group-hover:text-ivory">
                  <ArrowUpRight className="h-5 w-5" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
