"use client";

import { useState } from "react";
import { WhatsAppIcon } from "@/components/Icons";
import { PERSONAL_INFO } from "@/data/portfolioData";

const EMPTY = { name: "", email: "", phone: "", subject: "", message: "" };
type Values = typeof EMPTY;
type Errors = Partial<Record<keyof Values, string>>;

const SUBJECTS = ["Full-time role", "Freelance or contract project", "Technical consultation", "General discussion"];

function validate(values: Values): Errors {
  const errors: Errors = {};
  if (!values.name.trim()) errors.name = "Enter your name";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) errors.email = "Enter an email like name@company.com";
  const digits = values.phone.replace(/\D/g, "");
  if (values.phone.trim() && (digits.length < 10 || digits.length > 15)) errors.phone = "Enter a phone number with at least 10 digits";
  if (!values.message.trim()) errors.message = "Write a short message";
  return errors;
}

function whatsappUrl(values: Values) {
  const text = [
    "Hi Manikant, I am writing from your portfolio.",
    "",
    `Name: ${values.name.trim()}`,
    `Email: ${values.email.trim()}`,
    values.phone.trim() && `Phone: ${values.phone.trim()}`,
    values.subject && `Subject: ${values.subject}`,
    "",
    values.message.trim(),
  ]
    .filter((line) => typeof line === "string")
    .join("\n");
  return `https://wa.me/${PERSONAL_INFO.whatsappNumber}?text=${encodeURIComponent(text)}`;
}

export default function ContactForm() {
  const [values, setValues] = useState<Values>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [sentUrl, setSentUrl] = useState<string | null>(null);

  const field = (name: keyof Values) => ({
    id: name,
    name,
    value: values[name],
    "aria-invalid": Boolean(errors[name]),
    "aria-describedby": errors[name] ? `${name}-error` : undefined,
    className: "field bevel",
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
      setValues((prev) => ({ ...prev, [name]: e.target.value }));
      setErrors((prev) => ({ ...prev, [name]: undefined }));
      setSentUrl(null);
    },
  });

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    const firstError = Object.keys(found)[0];
    if (firstError) {
      document.getElementById(firstError)?.focus();
      return;
    }
    // Opened straight from the click so pop-up blockers allow it. The typed
    // text stays in the form in case WhatsApp does not open.
    const url = whatsappUrl(values);
    window.open(url, "_blank", "noopener,noreferrer");
    setSentUrl(url);
  };

  const label = (name: keyof Values, text: string, required = false) => (
    <label htmlFor={name} className="mb-1.5 block text-sm font-semibold">
      {text} {required ? <span>*</span> : <span className="font-normal text-muted">(optional)</span>}
    </label>
  );
  const error = (name: keyof Values) =>
    errors[name] && (
      <p id={`${name}-error`} className="mt-1.5 text-sm text-danger">
        {errors[name]}
      </p>
    );

  return (
    <form onSubmit={onSubmit} noValidate className="plate space-y-5 p-6 sm:p-8">
      <div>
        <h3 className="text-xl font-semibold">Send a message</h3>
        <p className="mt-1 text-base text-muted">This opens WhatsApp with your message filled in.</p>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          {label("name", "Name", true)}
          <input {...field("name")} type="text" autoComplete="name" maxLength={100} />
          {error("name")}
        </div>
        <div>
          {label("email", "Email", true)}
          <input {...field("email")} type="email" autoComplete="email" maxLength={150} placeholder="name@company.com" />
          {error("email")}
        </div>
        <div>
          {label("phone", "Phone")}
          <input {...field("phone")} type="tel" autoComplete="tel" maxLength={20} />
          {error("phone")}
        </div>
        <div>
          {label("subject", "Subject")}
          <select {...field("subject")}>
            <option value="">Choose a subject</option>
            {SUBJECTS.map((subject) => (
              <option key={subject}>{subject}</option>
            ))}
          </select>
        </div>
      </div>
      <div>
        {label("message", "Message", true)}
        <textarea {...field("message")} rows={5} maxLength={1500} placeholder="Tell me about the role or project" />
        {error("message")}
      </div>
      <button type="submit" className="btn btn-primary bevel w-full">
        <WhatsAppIcon className="h-4 w-4" /> Continue on WhatsApp
      </button>
      <p role="status" className="text-base text-ink/85 empty:hidden">
        {sentUrl && (
          <>
            Press send in WhatsApp to deliver your message. Did it not open?{" "}
            <a href={sentUrl} target="_blank" rel="noopener noreferrer" className="font-semibold text-primary underline">
              Open WhatsApp
            </a>
          </>
        )}
      </p>
    </form>
  );
}
