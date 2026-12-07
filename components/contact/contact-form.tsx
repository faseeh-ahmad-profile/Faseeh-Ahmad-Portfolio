"use client";

import { useState, type ChangeEvent, type FormEvent, type ReactNode } from "react";
import { AnimatePresence, motion } from "motion/react";
import { buttonClasses, pressMotion } from "@/components/ui/button";
import { CheckIcon, ChevronDownIcon, SendIcon } from "@/components/ui/icons";
import { cn } from "@/lib/cn";

/*
 * No backend required: on submit the form validates, then opens the visitor's
 * email app with a pre-filled message to you. To collect messages on a server
 * instead (Resend, Formspree, a Server Action...), replace `openMailDraft`.
 */

type FieldName = "name" | "email" | "topic" | "message";
type Values = Record<FieldName, string>;
type Errors = Partial<Record<FieldName, string>>;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MIN_MESSAGE_LENGTH = 10;

function validate(values: Values): Errors {
  const errors: Errors = {};
  if (!values.name) errors.name = "Please enter your name.";
  if (!values.email) errors.email = "Please enter your email address.";
  else if (!EMAIL_PATTERN.test(values.email)) errors.email = "That email address doesn't look right.";
  if (values.message.length < MIN_MESSAGE_LENGTH) {
    errors.message = `Please write a little more (at least ${MIN_MESSAGE_LENGTH} characters).`;
  }
  return errors;
}

function openMailDraft(to: string, values: Values) {
  const subject = `${values.topic}: message from ${values.name}`;
  const body = `${values.message}\n\n${values.name}\n${values.email}`;
  window.location.href = `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

function fieldClasses(invalid: boolean) {
  return cn(
    "w-full rounded-sm bg-surface-raised px-4 py-3 text-[15px] text-ink outline-hidden transition-[box-shadow,background-color] duration-150 placeholder:text-ink-muted/60 hover:bg-surface-high",
    invalid ? "shadow-input-error" : "shadow-input focus:shadow-input-focus",
  );
}

type ContactFormProps = {
  /** Where the drafted email is addressed. */
  email: string;
  topics: string[];
  className?: string;
};

export function ContactForm({ email, topics, className }: ContactFormProps) {
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const read = (key: FieldName) => String(data.get(key) ?? "").trim();
    const values: Values = {
      name: read("name"),
      email: read("email"),
      topic: read("topic") || topics[0] || "Hello",
      message: read("message"),
    };

    const nextErrors = validate(values);
    setErrors(nextErrors);

    const firstInvalid = (Object.keys(nextErrors) as FieldName[])[0];
    if (firstInvalid) {
      setSent(false);
      const field = form.elements.namedItem(firstInvalid);
      if (field instanceof HTMLElement) field.focus();
      return;
    }

    openMailDraft(email, values);
    setSent(true);
  }

  // Clear a field's error as soon as the visitor edits it.
  function handleChange(event: ChangeEvent<HTMLFormElement>) {
    const name = (event.target as { name?: string }).name as FieldName | undefined;
    if (name && errors[name]) {
      setErrors((current) => {
        const next = { ...current };
        delete next[name];
        return next;
      });
    }
  }

  return (
    <form
      noValidate
      onSubmit={handleSubmit}
      onChange={handleChange}
      aria-labelledby="contact-form-title"
      className={cn("rounded-2xl bg-surface p-6 shadow-dialog md:p-8", className)}
    >
      <h3 id="contact-form-title" className="text-lg font-semibold leading-[1.3] text-ink">
        Send a message
      </h3>
      <p className="mt-1 text-sm text-ink-muted">Tell me a little about the role or project.</p>

      <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
        <Field id="contact-name" label="Name" error={errors.name}>
          <input
            id="contact-name"
            name="name"
            type="text"
            autoComplete="name"
            placeholder="Your name"
            required
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "contact-name-error" : undefined}
            className={fieldClasses(Boolean(errors.name))}
          />
        </Field>

        <Field id="contact-email" label="Email" error={errors.email}>
          <input
            id="contact-email"
            name="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            placeholder="you@company.com"
            required
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "contact-email-error" : undefined}
            className={fieldClasses(Boolean(errors.email))}
          />
        </Field>

        <Field id="contact-topic" label="Topic" className="sm:col-span-2">
          <div className="relative">
            <select
              id="contact-topic"
              name="topic"
              defaultValue={topics[0]}
              className={cn(fieldClasses(false), "appearance-none pr-11")}
            >
              {topics.map((topic) => (
                <option key={topic} value={topic}>
                  {topic}
                </option>
              ))}
            </select>
            <ChevronDownIcon className="pointer-events-none absolute right-4 top-1/2 size-4 -translate-y-1/2 text-ink-muted" />
          </div>
        </Field>

        <Field id="contact-message" label="Message" error={errors.message} className="sm:col-span-2">
          <textarea
            id="contact-message"
            name="message"
            rows={5}
            placeholder="What are you building, and how can I help?"
            required
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? "contact-message-error" : undefined}
            className={cn(fieldClasses(Boolean(errors.message)), "field-sizing-content min-h-36 max-h-96 resize-y")}
          />
        </Field>
      </div>

      <div className="mt-7 flex flex-col gap-4 sm:flex-row sm:items-center">
        <motion.button
          type="submit"
          className={buttonClasses({ variant: "primary", size: "lg" })}
          {...pressMotion}
        >
          <span>Send message</span>
          <SendIcon className="size-4" />
        </motion.button>
        <p className="text-xs text-ink-muted">Opens your email app with the message ready to send.</p>
      </div>

      <div aria-live="polite">
        <AnimatePresence initial={false}>
          {sent ? (
            <motion.div
              key="sent"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden"
            >
              <p className="mt-5 flex gap-3 rounded-lg bg-surface-raised p-4 text-sm text-ink-soft">
                <CheckIcon className="mt-0.5 size-4 shrink-0 text-brand" />
                <span>
                  Your email app should now be open with the message filled in. Nothing happened?
                  Write to{" "}
                  <a href={`mailto:${email}`} className="font-bold text-ink underline underline-offset-4">
                    {email}
                  </a>
                  .
                </span>
              </p>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
    </form>
  );
}

function Field({
  id,
  label,
  error,
  className,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-2 block text-sm font-bold text-ink">
        {label}
      </label>
      {children}
      {error ? (
        <p id={`${id}-error`} className="mt-2 text-xs font-bold text-negative">
          {error}
        </p>
      ) : null}
    </div>
  );
}
