"use client";

import { useEffect, useId, useRef, useState } from "react";
import Magnetic from "@/components/animations/Magnetic";
import Button from "@/components/ui/Button";
import { cn } from "@/lib/cn";
import { CONTACT_FIELDS, CONTACT_LIMITS, validateContactMessage } from "@/lib/contactValidation";
import { submitContactMessage } from "@/services/contact";

const EMPTY_VALUES = { name: "", email: "", subject: "", message: "" };

const FIELD_CONFIG = {
  name: { label: "Name", type: "text", autoComplete: "name", maxLength: CONTACT_LIMITS.name },
  email: {
    label: "Email",
    type: "email",
    autoComplete: "email",
    maxLength: CONTACT_LIMITS.email,
    spellCheck: false,
    inputMode: "email",
  },
  subject: { label: "Subject", type: "text", autoComplete: "off", maxLength: CONTACT_LIMITS.subject },
  message: { label: "Message", multiline: true, maxLength: CONTACT_LIMITS.message },
};

const STATUS_MESSAGES = {
  error: "Something went wrong and your message wasn't sent. Please try again.",
  opened:
    "Your email app should open with this message ready to send. If it didn't, email me directly using the email link on this page.",
  unavailable:
    "No contact email is configured, so the message can't be sent from here. Your text is still in the form.",
};

const CONTROL =
  "w-full rounded-control border border-line bg-primary px-4 text-secondary placeholder:text-muted " +
  "transition-[border-color] duration-(--duration-fast) ease-out-quart hover:border-line-strong " +
  "focus-visible:border-tertiary aria-invalid:border-tertiary";

/**
 * Contact form (PRD Section 4.10, Phase 10). Client-side validation with
 * accessible errors; submission goes through `submitContactMessage` only.
 * - Errors show after a field is left or after a submit attempt; a failed
 *   submit moves focus to the first invalid field.
 * - States: idle, submitting, opened (mailto: draft handed to the email app),
 *   error, and unavailable (no contact email configured). No backend.
 * - `initialStatus` exists only for the /design-system state samples.
 */
export default function ContactForm({ initialStatus = "idle" }) {
  const [values, setValues] = useState(EMPTY_VALUES);
  const [touched, setTouched] = useState({});
  const [hasSubmitted, setHasSubmitted] = useState(false);
  const [status, setStatus] = useState(initialStatus);

  const idPrefix = useId();
  const noteId = `${idPrefix}-note`;
  const formRef = useRef(null);
  const statusRef = useRef(null);
  // Where to move focus after the next status change: "status" or "name".
  const pendingFocus = useRef(null);

  useEffect(() => {
    const target = pendingFocus.current;
    pendingFocus.current = null;
    if (target === "status") statusRef.current?.focus();
    if (target === "name") formRef.current?.elements.namedItem("name")?.focus();
  }, [status]);

  const errors = validateContactMessage(values);
  const visibleError = (field) => (touched[field] || hasSubmitted ? errors[field] : undefined);
  const isSubmitting = status === "submitting";

  function handleChange(event) {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
    if (status !== "idle" && status !== "submitting") setStatus("idle");
  }

  function handleBlur(event) {
    const { name } = event.target;
    setTouched((current) => ({ ...current, [name]: true }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    if (isSubmitting) return;
    setHasSubmitted(true);

    const firstInvalid = CONTACT_FIELDS.find((field) => errors[field]);
    if (firstInvalid) {
      formRef.current?.elements.namedItem(firstInvalid)?.focus();
      return;
    }

    setStatus("submitting");
    let result;
    try {
      result = await submitContactMessage(values);
    } catch {
      result = { status: "error" };
    }

    if (result.status === "invalid") {
      setStatus("idle");
      const field = CONTACT_FIELDS.find((name) => result.errors[name]);
      if (field) formRef.current?.elements.namedItem(field)?.focus();
      return;
    }

    // Move focus to the outcome so it is announced and easy to find.
    pendingFocus.current = "status";
    setStatus(result.status);
    if (result.status === "success") {
      setValues(EMPTY_VALUES);
      setTouched({});
      setHasSubmitted(false);
    }
  }

  function resetForm() {
    pendingFocus.current = "name";
    setStatus("idle");
  }

  if (status === "success") {
    return (
      <div
        ref={statusRef}
        tabIndex={-1}
        role="status"
        className="flex flex-col items-start gap-4 rounded-card border border-tertiary/40 bg-surface p-6 sm:p-8"
      >
        <p className="font-mono text-label uppercase text-tertiary">Message sent</p>
        <p className="text-lead text-secondary">Thanks for reaching out. I’ll get back to you soon.</p>
        <Button variant="secondary" onClick={resetForm}>
          Send Another Message
        </Button>
      </div>
    );
  }

  return (
    <form
      ref={formRef}
      noValidate
      onSubmit={handleSubmit}
      aria-describedby={noteId}
      aria-busy={isSubmitting}
      className="flex flex-col gap-5"
    >
      <p id={noteId} className="font-mono text-label uppercase text-muted">
        All fields are required.
      </p>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field idPrefix={idPrefix} name="name" value={values.name} error={visibleError("name")} onChange={handleChange} onBlur={handleBlur} disabled={isSubmitting} />
        <Field idPrefix={idPrefix} name="email" value={values.email} error={visibleError("email")} onChange={handleChange} onBlur={handleBlur} disabled={isSubmitting} />
      </div>
      <Field idPrefix={idPrefix} name="subject" value={values.subject} error={visibleError("subject")} onChange={handleChange} onBlur={handleBlur} disabled={isSubmitting} />
      <Field idPrefix={idPrefix} name="message" value={values.message} error={visibleError("message")} onChange={handleChange} onBlur={handleBlur} disabled={isSubmitting} />

      {(status === "error" || status === "unavailable" || status === "opened") && (
        <p
          ref={statusRef}
          tabIndex={-1}
          role={status === "error" ? "alert" : "status"}
          className="rounded-control border border-tertiary/40 bg-surface px-4 py-3 text-sm text-secondary"
        >
          <span className="font-mono text-label uppercase text-tertiary">
            {status === "error" ? "Not sent · " : status === "opened" ? "Email draft opened · " : "Not available · "}
          </span>
          {STATUS_MESSAGES[status]}
        </p>
      )}

      <div className="flex flex-wrap items-center gap-4">
        <Magnetic>
          <Button type="submit" size="lg" aria-disabled={isSubmitting || undefined}>
            {isSubmitting ? (
              <>
                <span
                  aria-hidden="true"
                  className="size-4 rounded-full border-2 border-primary/30 border-t-primary motion-safe:animate-spin"
                />
                Sending…
              </>
            ) : (
              <>
                Send Message
                <span aria-hidden="true">→</span>
              </>
            )}
          </Button>
        </Magnetic>
        <span role="status" className="sr-only">
          {isSubmitting ? "Sending your message…" : ""}
        </span>
      </div>
    </form>
  );
}

function Field({ idPrefix, name, value, error, onChange, onBlur, disabled }) {
  const config = FIELD_CONFIG[name];
  const id = `${idPrefix}-${name}`;
  const errorId = `${id}-error`;
  const { label, multiline, ...inputProps } = config;

  const shared = {
    id,
    name,
    value,
    onChange,
    onBlur,
    disabled,
    required: true,
    "aria-invalid": error ? true : undefined,
    "aria-describedby": error ? errorId : undefined,
  };

  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="text-sm text-secondary">
        {label}
      </label>
      {multiline ? (
        <textarea {...shared} {...inputProps} rows={6} className={cn(CONTROL, "min-h-36 resize-y py-3")} />
      ) : (
        <input {...shared} {...inputProps} className={cn(CONTROL, "min-h-12")} />
      )}
      {error && (
        <p id={errorId} className="flex gap-2 text-sm text-tertiary">
          <span aria-hidden="true">!</span>
          {error}
        </p>
      )}
    </div>
  );
}
