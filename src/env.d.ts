/// <reference types="astro/client" />

interface ImportMetaEnv {
  /** EmailJS — see .env.example */
  readonly VITE_APP_EMAILJS_SERVICE_ID?: string;
  readonly VITE_APP_EMAILJS_TEMPLATE_ID?: string;
  readonly VITE_APP_EMAILJS_PUBLIC_KEY?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
