/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_NESHAN_MAP_KEY?: string
  readonly VITE_NESHAN_MAP_TYPE?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
