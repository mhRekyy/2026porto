/**
 * Contact form — the only React island on the site (hydrated with client:visible).
 *
 * Progressive enhancement: the server-rendered <form> posts to a mailto: link,
 * so it still opens the visitor's mail app if JavaScript never loads. Once
 * hydrated, submissions go through EmailJS instead.
 *
 * Field names (name, email, message) must match the EmailJS template variables.
 */
import { useId, useRef, useState, type SubmitEvent } from "react";

type Status = "idle" | "sending" | "success" | "error";

interface Props {
  email: string;
}

const SERVICE_ID = import.meta.env.VITE_APP_EMAILJS_SERVICE_ID;
const TEMPLATE_ID = import.meta.env.VITE_APP_EMAILJS_TEMPLATE_ID;
const PUBLIC_KEY = import.meta.env.VITE_APP_EMAILJS_PUBLIC_KEY;

const fieldClass =
  "w-full rounded-2xl border border-line bg-surface-2 px-4 py-3.5 text-base text-fg placeholder:text-subtle transition-colors focus:border-accent focus:outline-none";
const labelClass = "font-mono text-xs uppercase tracking-wider text-muted";

export default function ContactForm({ email }: Props) {
  const formRef = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState<Status>("idle");
  const id = useId();

  async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = formRef.current;
    if (!form) return;

    if (!SERVICE_ID || !TEMPLATE_ID || !PUBLIC_KEY) {
      console.error("EmailJS is not configured: set the VITE_APP_EMAILJS_* environment variables.");
      setStatus("error");
      return;
    }

    setStatus("sending");
    try {
      // Loaded on demand so the library only downloads when someone actually sends a message.
      const { default: emailjs } = await import("@emailjs/browser");
      await emailjs.sendForm(SERVICE_ID, TEMPLATE_ID, form, { publicKey: PUBLIC_KEY });
      form.reset();
      setStatus("success");
    } catch (error) {
      console.error("EmailJS error:", error);
      setStatus("error");
    }
  }

  const sending = status === "sending";

  return (
    <form
      ref={formRef}
      onSubmit={handleSubmit}
      action={`mailto:${email}`}
      method="post"
      encType="text/plain"
      className="flex flex-col gap-6 rounded-none border border-line bg-surface p-6 sm:p-10"
      aria-describedby={`${id}-status`}
    >
      <div className="grid gap-6 sm:grid-cols-2">
        <div className="flex flex-col gap-2">
          <label htmlFor={`${id}-name`} className={labelClass}>
            Your name
          </label>
          <input
            id={`${id}-name`}
            name="name"
            type="text"
            autoComplete="name"
            required
            maxLength={100}
            placeholder="Jane Doe"
            className={fieldClass}
          />
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor={`${id}-email`} className={labelClass}>
            Your email
          </label>
          <input
            id={`${id}-email`}
            name="email"
            type="email"
            autoComplete="email"
            required
            maxLength={200}
            placeholder="jane@company.com"
            className={fieldClass}
          />
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor={`${id}-message`} className={labelClass}>
          Project details
        </label>
        <textarea
          id={`${id}-message`}
          name="message"
          required
          rows={6}
          maxLength={5000}
          placeholder="Tell me about your project, timeline and budget…"
          className={`${fieldClass} resize-y`}
        />
      </div>

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p id={`${id}-status`} role="status" aria-live="polite" className="text-sm">
          {status === "success" && (
            <span className="text-accent">Thanks! Your message is on its way — I'll reply soon.</span>
          )}
          {status === "error" && (
            <span className="text-fg">
              Something went wrong. Please email me directly at{" "}
              <a href={`mailto:${email}`} className="underline underline-offset-4">
                {email}
              </a>
              .
            </span>
          )}
        </p>
        <button
          type="submit"
          disabled={sending}
          className="inline-flex shrink-0 items-center justify-center gap-2 bg-accent px-7 py-3.5 font-medium text-accent-ink transition-colors hover:brightness-110 disabled:cursor-wait disabled:opacity-60"
        >
          {sending ? "Sending…" : "Send message"}
        </button>
      </div>
    </form>
  );
}
