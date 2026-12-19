import { useRef, useState } from "react";
import type { ChangeEvent } from "react";
import { useNavigate } from "react-router-dom";
import { AlertCircle, ImagePlus, RefreshCw, ScanLine, Trash2 } from "lucide-react";
import { useScan } from "@/lib/scan-context";
import { StepIndicator } from "@/components/StepIndicator";

const ACCEPTED = ["image/jpeg", "image/jpg", "image/png"];

interface Selected {
  dataUrl: string;
  name: string;
}

export function readAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(file);
  });
}

export default function UploadPage() {
  // Upload-only flow: the selected image is kept local until assessment.
  const [selected, setSelected] = useState<Selected | null>(null);
  const [error, setError] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const { setScan } = useScan();
  const navigate = useNavigate();

  const openPicker = () => inputRef.current?.click();

  const onFile = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    if (!ACCEPTED.includes(file.type)) {
      setError("Please choose a JPG, JPEG or PNG image.");
      return;
    }
    setError("");
    setSelected({ dataUrl: await readAsDataUrl(file), name: file.name });
  };

  const removeImage = () => {
    setSelected(null);
    setError("");
  };

  const checkFreshness = () => {
    if (!selected) return;
    setScan({ dataUrl: selected.dataUrl, source: "upload", fileName: selected.name });
    navigate("/result");
  };

  return (
    <section data-testid="upload-page" className="min-h-[100svh] bg-cream pb-20 pt-[112px]">
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <StepIndicator current={0} />
        </div>

        <div className="mt-10 max-w-2xl">
          <p className="eyebrow">Upload a Photo</p>
          <h1 data-testid="upload-heading" className="mt-4 text-4xl leading-tight text-forest sm:text-5xl lg:text-6xl">
            Bring your food photo.
          </h1>
          <p className="mt-4 text-lg text-forest/70">Select a clear photograph of the food you want to check.</p>
        </div>

        <input
          ref={inputRef}
          type="file"
          accept=".jpg,.jpeg,.png,image/jpeg,image/png"
          onChange={onFile}
          className="hidden"
          data-testid="upload-file-input"
        />

        <div data-testid="upload-container" className="mt-10 rounded-lg border border-border bg-white p-5 shadow-[0_24px_60px_-40px_rgba(41,58,41,0.6)] sm:p-8">
          {selected ? (
            <>
              <div className="flex h-[300px] w-full items-center justify-center overflow-hidden rounded-md border border-border/70 bg-ivory sm:h-[420px]">
                <img
                  data-testid="upload-preview-image"
                  src={selected.dataUrl}
                  alt="Selected food"
                  className="block h-full max-h-full w-full max-w-full object-contain"
                />
              </div>
              <div className="mt-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <p data-testid="upload-file-name" className="truncate text-sm text-forest/70">{selected.name}</p>
                <div className="flex flex-wrap gap-2">
                  <button type="button" data-testid="upload-change-image-button" onClick={openPicker} className="btn-secondary !px-4 !py-2.5">
                    <RefreshCw className="h-4 w-4" /> Change Image
                  </button>
                  <button
                    type="button"
                    data-testid="upload-remove-image-button"
                    onClick={removeImage}
                    className="btn-secondary !px-4 !py-2.5 hover:!border-destructive/50 hover:!text-destructive"
                  >
                    <Trash2 className="h-4 w-4" /> Remove Image
                  </button>
                </div>
              </div>
            </>
          ) : (
            <div className="flex flex-col items-center rounded-md border border-dashed border-forest/20 bg-ivory/60 px-6 py-16 text-center">
              <span className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-sage text-forest">
                <ImagePlus className="h-6 w-6" strokeWidth={1.6} />
              </span>
              <button type="button" data-testid="upload-browse-button" onClick={openPicker} className="btn-primary mt-6">
                Browse Photos
              </button>
              <p className="mt-4 text-xs uppercase tracking-[0.18em] text-forest/50">JPG · JPEG · PNG</p>
            </div>
          )}

          {error && (
            <p data-testid="upload-error-message" role="alert" className="mt-4 flex items-center gap-2 text-sm text-destructive">
              <AlertCircle className="h-4 w-4" /> {error}
            </p>
          )}

          <div className="mt-6 border-t border-border pt-6">
            <button type="button" data-testid="upload-check-freshness-button" onClick={checkFreshness} disabled={!selected} className="btn-primary w-full sm:w-auto">
              <ScanLine className="h-4 w-4" /> Check Freshness
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
