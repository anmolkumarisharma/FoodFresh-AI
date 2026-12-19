/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_PREDICTION_API_URL?: string;
  readonly VITE_CONTRIBUTION_API_URL?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
