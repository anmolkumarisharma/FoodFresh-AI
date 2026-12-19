import { Link, useNavigate } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { AlertTriangle, ArrowRight, Info, Loader2, PlugZap, RotateCcw } from "lucide-react";
import { useScan } from "@/lib/scan-context";
import { predictFreshness } from "@/lib/predict";
import type { PredictionResult } from "@/lib/predict";
import { StepIndicator } from "@/components/StepIndicator";

function Row({ label, value, testId, muted }: { label: string; value: string; testId: string; muted?: boolean }) {
  return (
    <div className="flex flex-col gap-1 border-b border-border py-5 sm:flex-row sm:items-baseline sm:justify-between">
      <dt className="text-xs font-semibold uppercase tracking-[0.18em] text-forest/55">{label}</dt>
      <dd data-testid={testId} className={muted ? "text-sm text-forest/55" : "font-heading text-2xl text-forest"}>
        {value}
      </dd>
    </div>
  );
}

function ResultDetails({ result }: { result: PredictionResult }) {
  if (result.status === "ok") {
    const { category, condition, confidence, explanation } = result.data;
    return (
      <>
        <dl>
          <Row label="Food Category" value={category} testId="result-food-category" />
          <Row label="Visual Condition" value={condition} testId="result-visual-condition" />
          <Row label="Model Confidence" value={`${Math.round(confidence * 100)}%`} testId="result-model-confidence" />
        </dl>
        <p data-testid="result-explanation" className="mt-6 text-sm leading-relaxed text-forest/75">
          {explanation ??
            (condition === "Fresh"
              ? "The visible characteristics in this photograph are consistent with fresh food."
              : "The visible characteristics in this photograph suggest signs of spoilage.")}
        </p>
      </>
    );
  }

  const pending = result.status === "pending";
  return (
    <>
      <div data-testid="result-status-banner" className="flex gap-4 rounded-md border border-moss/40 bg-sage/40 p-5">
        {pending ? <PlugZap className="mt-0.5 h-5 w-5 shrink-0 text-forest" /> : <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-destructive" />}
        <div>
          <p data-testid="result-status-title" className="font-heading text-xl text-forest">
            {pending ? "AI model integration pending." : "Prediction unavailable."}
          </p>
          <p className="mt-1 text-sm text-forest/70">
            {pending
              ? "No prediction model is connected yet, so no freshness assessment has been made for this photograph."
              : result.message}
          </p>
        </div>
      </div>
      <dl className="mt-4">
        <Row label="Food Category" value="Awaiting connected model" testId="result-food-category" muted />
        <Row label="Visual Condition" value="Awaiting connected model" testId="result-visual-condition" muted />
        <Row label="Model Confidence" value="To be supplied by the connected prediction system" testId="result-model-confidence" muted />
      </dl>
    </>
  );
}

export default function ResultPage() {
  const { scan, resetScan } = useScan();
  const navigate = useNavigate();

  const { data, isPending } = useQuery({
    queryKey: ["prediction", scan?.dataUrl.length, scan?.fileName, scan?.source],
    queryFn: () => predictFreshness(scan!.dataUrl),
    enabled: Boolean(scan),
    staleTime: Infinity,
    gcTime: 0,
    retry: false,
  });

  const scanAnother = () => {
    resetScan();
    navigate("/scan/upload");
  };

  return (
    <section data-testid="result-page" className="min-h-[100svh] bg-ivory pb-20 pt-[112px]">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <StepIndicator current={1} />

        {!scan ? (
          <div data-testid="result-empty-state" className="mt-16 max-w-xl">
            <p className="eyebrow">Your food assessment</p>
            <h1 className="mt-4 text-4xl text-forest sm:text-5xl">No photograph to assess yet.</h1>
            <p className="mt-4 text-forest/70">Upload a photo of your food to see its assessment here.</p>
            <Link to="/scan" data-testid="result-start-scan-button" className="btn-primary mt-8">
              Start a scan <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        ) : (
          <div className="mt-10 grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="rounded-lg border border-border bg-white p-3 shadow-[0_24px_60px_-40px_rgba(41,58,41,0.6)]">
                <div className="flex h-[320px] items-center justify-center overflow-hidden rounded-md bg-cream sm:h-[460px]">
                  <img data-testid="result-food-image" src={scan.dataUrl} alt="Food being assessed" className="h-full w-full object-contain" />
                </div>
                <p className="px-2 pb-1 pt-3 text-xs uppercase tracking-[0.18em] text-forest/50">
                  Uploaded photo
                </p>
              </div>
            </div>

            <div className="lg:col-span-6 lg:pl-4">
              <p className="eyebrow">Your food assessment</p>
              <h1 data-testid="result-heading" className="mt-4 text-4xl text-forest sm:text-5xl">Detection Result</h1>

              <div className="mt-8">
                {isPending || !data ? (
                  <div data-testid="result-loading" className="flex items-center gap-3 text-forest/70">
                    <Loader2 className="h-5 w-5 animate-spin text-moss" /> Assessing photograph…
                  </div>
                ) : (
                  <ResultDetails result={data} />
                )}
              </div>

              <div data-testid="result-disclaimer" className="mt-8 flex gap-3 rounded-md bg-blush p-5 text-sm text-forest/80">
                <Info className="mt-0.5 h-4 w-4 shrink-0" />
                <p>This is a visual estimate only. It does not guarantee food safety.</p>
              </div>

              <button type="button" data-testid="result-scan-another-button" onClick={scanAnother} className="btn-primary mt-8">
                <RotateCcw className="h-4 w-4" /> Scan Another Food
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
