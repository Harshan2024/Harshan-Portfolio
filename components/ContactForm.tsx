"use client";

import { FormEvent, useMemo, useState } from "react";
import emailjs from "@emailjs/browser";
import { AnimatePresence, motion } from "framer-motion";
import { AlertCircle, CheckCircle2, Loader2, Send } from "lucide-react";

type FormValues = {
  name: string;
  email: string;
  message: string;
};

type FormErrors = Partial<Record<keyof FormValues, string>>;

type ToastState = {
  message: string;
  type: "success" | "error";
} | null;

const initialValues: FormValues = {
  name: "",
  email: "",
  message: ""
};

function validate(values: FormValues): FormErrors {
  const errors: FormErrors = {};
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!values.name.trim()) {
    errors.name = "Name is required.";
  }

  if (!values.email.trim()) {
    errors.email = "Email is required.";
  } else if (!emailPattern.test(values.email)) {
    errors.email = "Enter a valid email address.";
  }

  if (!values.message.trim()) {
    errors.message = "Message is required.";
  } else if (values.message.trim().length < 12) {
    errors.message = "Message should be at least 12 characters.";
  }

  return errors;
}

function FieldError({ message }: { message?: string }) {
  return (
    <AnimatePresence>
      {message ? (
        <motion.p
          initial={{ opacity: 0, y: -4 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -4 }}
          className="mt-2 flex items-center gap-2 text-xs font-medium text-red-200"
        >
          <AlertCircle size={14} aria-hidden="true" />
          {message}
        </motion.p>
      ) : null}
    </AnimatePresence>
  );
}

function Toast({ toast, onRetry }: { toast: ToastState; onRetry: () => void }) {
  return (
    <AnimatePresence>
      {toast ? (
        <motion.div
          initial={{ opacity: 0, y: 12, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 10, scale: 0.97 }}
          className={`mt-5 rounded-2xl border p-4 ${
            toast.type === "success"
              ? "border-emerald-300/40 bg-emerald-400/[0.12] text-emerald-50"
              : "border-red-300/40 bg-red-400/[0.12] text-red-50"
          }`}
          role="status"
        >
          <div className="flex items-start gap-3">
            {toast.type === "success" ? (
              <CheckCircle2 className="mt-0.5 shrink-0" size={18} aria-hidden="true" />
            ) : (
              <AlertCircle className="mt-0.5 shrink-0" size={18} aria-hidden="true" />
            )}
            <div>
              <p className="font-semibold">{toast.message}</p>
              {toast.type === "error" ? (
                <button type="button" onClick={onRetry} className="mt-2 text-sm underline underline-offset-4">
                  Retry sending
                </button>
              ) : null}
            </div>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

export function ContactForm() {
  const [values, setValues] = useState<FormValues>(initialValues);
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSending, setIsSending] = useState(false);
  const [toast, setToast] = useState<ToastState>(null);

  const emailJsConfig = useMemo(
    () => ({
      serviceId: process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID,
      templateId: process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID,
      publicKey: process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY
    }),
    []
  );

  const isConfigured = Boolean(emailJsConfig.serviceId && emailJsConfig.templateId && emailJsConfig.publicKey);

  function updateValue(field: keyof FormValues, value: string) {
    setValues((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
    setToast(null);
  }

  async function submitForm(event?: FormEvent<HTMLFormElement>) {
    event?.preventDefault();

    const nextErrors = validate(values);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      setToast({ type: "error", message: "Please fix the highlighted fields." });
      return;
    }

    if (!isConfigured) {
      setToast({
        type: "error",
        message: "Email service is not configured yet. Add the EmailJS environment variables."
      });
      return;
    }

    setIsSending(true);
    setToast(null);

    try {
      await emailjs.send(
        emailJsConfig.serviceId!,
        emailJsConfig.templateId!,
        {
          from_name: values.name.trim(),
          from_email: values.email.trim(),
          message: values.message.trim(),
          to_email: "tuty.ramajeyam@gmail.com"
        },
        {
          publicKey: emailJsConfig.publicKey!
        }
      );

      setValues(initialValues);
      setToast({ type: "success", message: "Message sent successfully!" });
    } catch {
      setToast({
        type: "error",
        message: "Message could not be sent. Please check your network and try again."
      });
    } finally {
      setIsSending(false);
    }
  }

  return (
    <form onSubmit={submitForm} className="glass rounded-3xl p-7" aria-label="Contact form" noValidate>
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block">
          <span className="mb-2 block text-sm font-medium text-slate-100">Name</span>
          <input
            required
            value={values.name}
            onChange={(event) => updateValue("name", event.target.value)}
            aria-invalid={Boolean(errors.name)}
            className="w-full rounded-2xl border border-white/[0.15] bg-white/[0.08] px-4 py-3 text-slate-50 outline-none transition placeholder:text-slate-400 focus:border-sky-300"
            placeholder="Your name"
          />
          <FieldError message={errors.name} />
        </label>
        <label className="block">
          <span className="mb-2 block text-sm font-medium text-slate-100">Email</span>
          <input
            required
            type="email"
            value={values.email}
            onChange={(event) => updateValue("email", event.target.value)}
            aria-invalid={Boolean(errors.email)}
            className="w-full rounded-2xl border border-white/[0.15] bg-white/[0.08] px-4 py-3 text-slate-50 outline-none transition placeholder:text-slate-400 focus:border-sky-300"
            placeholder="you@example.com"
          />
          <FieldError message={errors.email} />
        </label>
      </div>
      <label className="mt-5 block">
        <span className="mb-2 block text-sm font-medium text-slate-100">Message</span>
        <textarea
          required
          rows={6}
          value={values.message}
          onChange={(event) => updateValue("message", event.target.value)}
          aria-invalid={Boolean(errors.message)}
          className="w-full resize-none rounded-2xl border border-white/[0.15] bg-white/[0.08] px-4 py-3 text-slate-50 outline-none transition placeholder:text-slate-400 focus:border-sky-300"
          placeholder="Tell me about your project or opportunity"
        />
        <FieldError message={errors.message} />
      </label>
      <motion.button
        type="submit"
        disabled={isSending}
        whileHover={isSending ? undefined : { scale: 1.015 }}
        whileTap={isSending ? undefined : { scale: 0.985 }}
        className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-white px-6 py-3 font-semibold text-slate-950 shadow-[0_16px_40px_rgba(15,23,42,0.18)] transition hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
      >
        {isSending ? <Loader2 className="animate-spin" size={18} aria-hidden="true" /> : <Send size={18} aria-hidden="true" />}
        {isSending ? "Sending..." : "Send Message"}
      </motion.button>

      <Toast toast={toast} onRetry={() => submitForm()} />
    </form>
  );
}
