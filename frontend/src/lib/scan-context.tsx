import { createContext, useCallback, useContext, useMemo, useState } from "react";
import type { ReactNode } from "react";

export type ScanSource = "upload";

export interface ScanImage {
  /** data: URL of the image to assess */
  dataUrl: string;
  source: ScanSource;
  fileName?: string;
}

interface ScanContextValue {
  scan: ScanImage | null;
  setScan: (scan: ScanImage) => void;
  resetScan: () => void;
}

const ScanContext = createContext<ScanContextValue | null>(null);

/** Client-side state shared between the upload page and the result page. */
export function ScanProvider({ children }: { children: ReactNode }) {
  const [scan, setScanState] = useState<ScanImage | null>(null);
  const setScan = useCallback((s: ScanImage) => setScanState(s), []);
  const resetScan = useCallback(() => setScanState(null), []);
  const value = useMemo(() => ({ scan, setScan, resetScan }), [scan, setScan, resetScan]);
  return <ScanContext.Provider value={value}>{children}</ScanContext.Provider>;
}

export function useScan(): ScanContextValue {
  const ctx = useContext(ScanContext);
  if (!ctx) throw new Error("useScan must be used inside <ScanProvider>");
  return ctx;
}
