import { useCallback, useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AlertCircle, ArrowLeft, Camera as CameraIcon, CircleDot, Loader2, Power, Sun } from "lucide-react";
import { useScan } from "@/lib/scan-context";
import { StepIndicator } from "@/components/StepIndicator";

type CamState = "idle" | "starting" | "live" | "error";

function describeCameraError(err: unknown): string {
  const name = err instanceof DOMException ? err.name : "";
  switch (name) {
    case "NotAllowedError":
    case "SecurityError":
      return "Camera permission was denied. Please allow camera access in your browser's site settings and try again.";
    case "NotFoundError":
    case "OverconstrainedError":
      return "No camera was found on this device. You can upload a photo instead.";
    case "NotReadableError":
    case "AbortError":
      return "Your camera is being used by another application. Close it and try again.";
    default:
      return "We couldn't start the camera. Please check your browser permissions and try again.";
  }
}

export default function CameraPage() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const [state, setState] = useState<CamState>("idle");
  const [error, setError] = useState("");
  const { setScan } = useScan();
  const navigate = useNavigate();

  const stopCamera = useCallback(() => {
    streamRef.current?.getTracks().forEach((t) => t.stop());
    streamRef.current = null;
    if (videoRef.current) videoRef.current.srcObject = null;
  }, []);

  // Always release the camera when leaving this page.
  useEffect(() => stopCamera, [stopCamera]);

  const startCamera = async () => {
    setError("");
    if (!window.isSecureContext || !navigator.mediaDevices?.getUserMedia) {
      setState("error");
      setError("Camera access requires a secure (HTTPS or localhost) connection and a supported browser.");
      return;
    }
    setState("starting");
    try {
      stopCamera();
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: { ideal: "environment" }, width: { ideal: 1280 }, height: { ideal: 960 } },
        audio: false,
      });
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        await videoRef.current.play().catch(() => undefined);
      }
      setState("live");
    } catch (err) {
      stopCamera();
      setState("error");
      setError(describeCameraError(err));
    }
  };

  const capturePhoto = () => {
    const video = videoRef.current;
    if (!video || !video.videoWidth) return;
    const canvas = document.createElement("canvas");
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
    const dataUrl = canvas.toDataURL("image/jpeg", 0.92);
    stopCamera();
    setScan({ dataUrl, source: "camera", fileName: "camera-capture.jpg" });
    navigate("/result");
  };

  const live = state === "live";

  return (
    <section data-testid="camera-page" className="min-h-[100svh] bg-cream pb-20 pt-[112px]">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <StepIndicator current={1} />
          <Link to="/scan" data-testid="camera-back-link" className="inline-flex items-center gap-2 text-sm text-forest/70 transition-colors hover:text-forest">
            <ArrowLeft className="h-4 w-4" /> Change method
          </Link>
        </div>

        <div className="mt-10 grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="eyebrow">Capture & Detect</p>
            <h1 data-testid="camera-heading" className="mt-4 text-4xl leading-tight text-forest sm:text-5xl">
              Frame your food in clear light.
            </h1>
            <ol className="mt-8 space-y-5 text-sm text-forest/75">
              {[
                { icon: Power, text: "Press Start Camera and allow camera access when your browser asks." },
                { icon: Sun, text: "Place one food item on a plain surface in natural, even light." },
                { icon: CircleDot, text: "Keep the food inside the frame and hold steady, then press Capture Photo." },
              ].map((s, i) => (
                <li key={i} className="flex gap-4 border-b border-border pb-5">
                  <s.icon className="mt-0.5 h-4 w-4 shrink-0 text-moss" />
                  <span>{s.text}</span>
                </li>
              ))}
            </ol>
          </div>

          <div className="lg:col-span-8">
            <div className="rounded-lg border border-border bg-white p-3 shadow-[0_24px_60px_-40px_rgba(41,58,41,0.7)] sm:p-4">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-md bg-forest">
                <video
                  ref={videoRef}
                  data-testid="camera-video-preview"
                  playsInline
                  muted
                  autoPlay
                  className={`h-full w-full object-cover ${live ? "opacity-100" : "opacity-0"}`}
                />
                {live && (
                  <div className="pointer-events-none absolute inset-6 rounded border border-white/60">
                    <span className="absolute -left-px -top-px h-6 w-6 border-l-2 border-t-2 border-sage" />
                    <span className="absolute -right-px -top-px h-6 w-6 border-r-2 border-t-2 border-sage" />
                    <span className="absolute -bottom-px -left-px h-6 w-6 border-b-2 border-l-2 border-sage" />
                    <span className="absolute -bottom-px -right-px h-6 w-6 border-b-2 border-r-2 border-sage" />
                  </div>
                )}
                {!live && (
                  <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center text-ivory">
                    {state === "starting" ? (
                      <>
                        <Loader2 className="h-8 w-8 animate-spin text-sage" />
                        <p className="mt-4 text-sm text-ivory/80">Waiting for camera permission…</p>
                      </>
                    ) : state === "error" ? (
                      <div data-testid="camera-error-message" role="alert" className="max-w-md">
                        <AlertCircle className="mx-auto h-8 w-8 text-blush" />
                        <p className="mt-4 text-sm leading-relaxed text-ivory/90">{error}</p>
                        <Link to="/scan/upload" data-testid="camera-error-upload-link" className="mt-4 inline-block text-sm text-sage underline underline-offset-4">
                          Upload a photo instead
                        </Link>
                      </div>
                    ) : (
                      <>
                        <CameraIcon className="h-9 w-9 text-sage" strokeWidth={1.4} />
                        <p className="mt-4 font-heading text-2xl">Camera is off</p>
                        <p className="mt-2 max-w-xs text-sm text-ivory/70">Start the camera to see a live preview.</p>
                      </>
                    )}
                  </div>
                )}
              </div>

              <div className="mt-4 flex flex-col gap-3 sm:flex-row">
                <button
                  type="button"
                  data-testid="camera-start-button"
                  onClick={startCamera}
                  disabled={state === "starting" || live}
                  className="btn-secondary flex-1"
                >
                  <Power className="h-4 w-4" /> {state === "error" ? "Try Again" : live ? "Camera On" : "Start Camera"}
                </button>
                <button type="button" data-testid="camera-capture-button" onClick={capturePhoto} disabled={!live} className="btn-primary flex-1">
                  <CameraIcon className="h-4 w-4" /> Capture Photo
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
