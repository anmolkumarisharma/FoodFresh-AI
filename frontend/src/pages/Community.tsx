import { useRef, useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import { AlertCircle, CheckCircle2, ImagePlus, Loader2, RefreshCw, Send, Trash2 } from "lucide-react";
import { CATEGORY_OPTIONS, FOOD_OPTIONS, submitContribution } from "@/lib/contributions";
import type { ContributionReceipt } from "@/lib/contributions";
import type { FreshnessCondition } from "@/lib/predict";
import { IMAGES } from "@/lib/images";
import { readAsDataUrl } from "@/pages/Upload";
import { cn } from "@/lib/utils";

interface FormState {
  photo: File | null;
  photoUrl: string;
  foodName: string;
  otherName: string;
  category: string;
  condition: FreshnessCondition | "";
  timeSince: string;
  notes: string;
}

const EMPTY: FormState = { photo: null, photoUrl: "", foodName: "", otherName: "", category: "", condition: "", timeSince: "", notes: "" };

export default function Community() {
  const [form, setForm] = useState<FormState>(EMPTY);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [receipt, setReceipt] = useState<ContributionReceipt | null>(null);
  const [submitError, setSubmitError] = useState("");
  const fileRef = useRef<HTMLInputElement>(null);

  const update = <K extends keyof FormState>(key: K, value: FormState[K]) => {
    setForm((f) => ({ ...f, [key]: value }));
    setErrors((e) => ({ ...e, [key]: "" }));
  };

  const onPhoto = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    if (!["image/jpeg", "image/jpg", "image/png"].includes(file.type)) {
      setErrors((er) => ({ ...er, photo: "Please choose a JPG, JPEG or PNG image." }));
      return;
    }
    const url = await readAsDataUrl(file);
    setForm((f) => ({ ...f, photo: file, photoUrl: url }));
    setErrors((er) => ({ ...er, photo: "" }));
  };

  const onFood = (name: string) => {
    const match = FOOD_OPTIONS.find((o) => o.name === name);
    setForm((f) => ({ ...f, foodName: name, category: match?.category || f.category }));
    setErrors((e) => ({ ...e, foodName: "", category: "" }));
  };

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.photo) e.photo = "Please add a food photograph.";
    if (!form.foodName) e.foodName = "Please select a food.";
    if (form.foodName === "Other" && !form.otherName.trim()) e.otherName = "Please enter the food name.";
    if (!form.category) e.category = "Please select a category.";
    if (!form.condition) e.condition = "Please choose the freshness condition.";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const onSubmit = async (ev: FormEvent) => {
    ev.preventDefault();
    setSubmitError("");
    if (!validate() || !form.photo || !form.condition) return;
    setSubmitting(true);
    try {
      const r = await submitContribution({
        photo: form.photo,
        foodName: form.foodName === "Other" ? form.otherName.trim() : form.foodName,
        category: form.category,
        condition: form.condition,
        timeSince: form.timeSince.trim() || undefined,
        notes: form.notes.trim() || undefined,
      });
      setReceipt(r);
      setForm(EMPTY);
    } catch {
      setSubmitError("Your contribution could not be sent. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const err = (k: string) =>
    errors[k] ? (
      <p data-testid={`community-error-${k}`} className="mt-1.5 text-xs text-destructive">
        {errors[k]}
      </p>
    ) : null;

  return (
    <section data-testid="community-page" className="bg-ivory pb-24 pt-[112px]">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="eyebrow">Community</p>
            <h1 data-testid="community-heading" className="mt-4 text-4xl leading-tight text-forest sm:text-5xl lg:text-6xl">
              Be part of the freshness movement.
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-forest/70">
              Your contributions can help improve food freshness research and reduce unnecessary food waste.
            </p>
            <figure className="mt-10 hidden lg:block">
              <img src={IMAGES.spiceMarket} alt="Vendor at a spice market" className="h-[380px] w-full rounded-md object-cover" />
              <figcaption className="mt-3 text-xs uppercase tracking-[0.18em] text-forest/50">
                Photographs from real kitchens and markets matter most
              </figcaption>
            </figure>
          </div>

          <div className="lg:col-span-7">
            {receipt ? (
              <div data-testid="community-success-message" className="animate-fade-up rounded-lg border border-moss/40 bg-white p-8 shadow-[0_24px_60px_-40px_rgba(41,58,41,0.6)] sm:p-10">
                <CheckCircle2 className="h-10 w-10 text-moss" strokeWidth={1.5} />
                <h2 className="mt-5 text-3xl text-forest">Thank you for contributing.</h2>
                <p className="mt-3 leading-relaxed text-forest/70">
                  {receipt.sentToServer
                    ? "Your photograph and details have been received for review."
                    : "Your photograph and details passed our checks. Dataset integration is still being set up, so this contribution has not been stored or added to any dataset yet."}
                </p>
                <p className="mt-4 text-xs uppercase tracking-[0.18em] text-forest/50">
                  Reference <span data-testid="community-success-reference" className="text-forest">{receipt.reference}</span>
                </p>
                <button type="button" data-testid="community-contribute-again-button" onClick={() => setReceipt(null)} className="btn-primary mt-8">
                  Contribute another photo
                </button>
              </div>
            ) : (
              <form
                data-testid="community-form"
                onSubmit={onSubmit}
                noValidate
                className="rounded-lg border border-border bg-white p-6 shadow-[0_24px_60px_-40px_rgba(41,58,41,0.6)] sm:p-10"
              >
                {/* 1. Photo */}
                <div>
                  <span className="field-label">1. Food photograph</span>
                  <input ref={fileRef} type="file" accept=".jpg,.jpeg,.png,image/jpeg,image/png" className="hidden" onChange={onPhoto} data-testid="community-photo-input" />
                  {form.photoUrl ? (
                    <div className="rounded-md border border-border bg-ivory p-3">
                      <div className="flex h-56 items-center justify-center overflow-hidden rounded">
                        <img data-testid="community-photo-preview" src={form.photoUrl} alt="Contribution preview" className="h-full w-full object-contain" />
                      </div>
                      <div className="mt-3 flex flex-wrap gap-2">
                        <button type="button" data-testid="community-change-photo-button" onClick={() => fileRef.current?.click()} className="btn-secondary !px-4 !py-2 text-xs">
                          <RefreshCw className="h-3.5 w-3.5" /> Change
                        </button>
                        <button
                          type="button"
                          data-testid="community-remove-photo-button"
                          onClick={() => setForm((f) => ({ ...f, photo: null, photoUrl: "" }))}
                          className="btn-secondary !px-4 !py-2 text-xs"
                        >
                          <Trash2 className="h-3.5 w-3.5" /> Remove
                        </button>
                      </div>
                    </div>
                  ) : (
                    <button
                      type="button"
                      data-testid="community-photo-browse-button"
                      onClick={() => fileRef.current?.click()}
                      className={cn(
                        "flex w-full flex-col items-center rounded-md border border-dashed bg-ivory/60 px-6 py-10 text-forest transition-colors hover:border-moss hover:bg-ivory",
                        errors.photo ? "border-destructive/60" : "border-forest/20",
                      )}
                    >
                      <ImagePlus className="h-6 w-6 text-moss" strokeWidth={1.6} />
                      <span className="mt-3 text-sm font-medium">Choose a photograph</span>
                      <span className="mt-1 text-xs text-forest/50">JPG, JPEG or PNG</span>
                    </button>
                  )}
                  {err("photo")}
                </div>

                <div className="mt-8 grid gap-6 sm:grid-cols-2">
                  {/* 2. Food name */}
                  <div>
                    <label htmlFor="foodName" className="field-label">2. Food name</label>
                    <select id="foodName" data-testid="community-food-select" value={form.foodName} onChange={(e) => onFood(e.target.value)} className="field-input">
                      <option value="">Select food</option>
                      {FOOD_OPTIONS.map((o) => (
                        <option key={o.name} value={o.name}>{o.name}</option>
                      ))}
                    </select>
                    {err("foodName")}
                    {form.foodName === "Other" && (
                      <>
                        <input
                          data-testid="community-other-food-input"
                          value={form.otherName}
                          onChange={(e) => update("otherName", e.target.value)}
                          placeholder="Enter food name"
                          className="field-input mt-3"
                        />
                        {err("otherName")}
                      </>
                    )}
                  </div>

                  {/* 3. Category */}
                  <div>
                    <label htmlFor="category" className="field-label">3. Food category</label>
                    <select id="category" data-testid="community-category-select" value={form.category} onChange={(e) => update("category", e.target.value)} className="field-input">
                      <option value="">Select category</option>
                      {CATEGORY_OPTIONS.map((c) => (
                        <option key={c} value={c}>{c}</option>
                      ))}
                    </select>
                    {err("category")}
                  </div>
                </div>

                {/* 4. Condition */}
                <fieldset className="mt-8">
                  <legend className="field-label">4. Freshness condition</legend>
                  <div className="grid grid-cols-2 gap-3">
                    {(["Fresh", "Spoiled"] as const).map((c) => (
                      <button
                        key={c}
                        type="button"
                        role="radio"
                        aria-checked={form.condition === c}
                        data-testid={`community-condition-${c.toLowerCase()}`}
                        onClick={() => update("condition", c)}
                        className={cn(
                          "rounded-md border px-4 py-3.5 text-sm font-medium transition-[background-color,border-color,color] duration-200",
                          form.condition === c
                            ? c === "Fresh"
                              ? "border-moss bg-sage text-forest"
                              : "border-[#d9b3ac] bg-blush text-forest"
                            : "border-input bg-white text-forest/70 hover:border-forest/40",
                        )}
                      >
                        {c}
                      </button>
                    ))}
                  </div>
                  {err("condition")}
                </fieldset>

                {/* 5. Time */}
                <div className="mt-8">
                  <label htmlFor="timeSince" className="field-label">
                    5. Time since purchase or preparation <span className="font-normal text-forest/50">(optional)</span>
                  </label>
                  <input
                    id="timeSince"
                    data-testid="community-time-input"
                    value={form.timeSince}
                    onChange={(e) => update("timeSince", e.target.value)}
                    placeholder="e.g. 2 days, 6 hours"
                    className="field-input"
                  />
                </div>

                {/* 6. Notes */}
                <div className="mt-6">
                  <label htmlFor="notes" className="field-label">
                    6. Additional notes <span className="font-normal text-forest/50">(optional)</span>
                  </label>
                  <textarea
                    id="notes"
                    data-testid="community-notes-input"
                    rows={4}
                    value={form.notes}
                    onChange={(e) => update("notes", e.target.value)}
                    placeholder="Storage conditions, smell, texture or anything else worth noting"
                    className="field-input resize-none"
                  />
                </div>

                {submitError && (
                  <p data-testid="community-submit-error" role="alert" className="mt-5 flex items-center gap-2 text-sm text-destructive">
                    <AlertCircle className="h-4 w-4" /> {submitError}
                  </p>
                )}

                <div className="mt-8 flex flex-col gap-4 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-between">
                  <p className="max-w-xs text-xs leading-relaxed text-forest/50">
                    Please only share photographs you have taken yourself. Avoid including people or personal information.
                  </p>
                  <button type="submit" data-testid="community-submit-button" disabled={submitting} className="btn-primary">
                    {submitting ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />} Submit Contribution
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
