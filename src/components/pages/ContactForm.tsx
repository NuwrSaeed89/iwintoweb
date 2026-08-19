"use client";

import { FormEvent, useState } from "react";
import type { Messages } from "@/i18n/dictionaries";

export function ContactForm({ t }: { t: Messages }) {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="glass fade-swap" style={{ borderRadius: 24, padding: 32, textAlign: "center" }}>
        <div
          style={{
            width: 56,
            height: 56,
            borderRadius: 16,
            margin: "0 auto 16px",
            background: "rgba(16,185,129,0.15)",
            border: "1px solid rgba(16,185,129,0.3)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "#10B981",
            fontSize: 24,
          }}
        >
          ✓
        </div>
        <h3 style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 22, color: "#fff", marginBottom: 8 }}>
          {t.contact.receivedTitle}
        </h3>
        <p style={{ fontFamily: "var(--font-body)", fontSize: 15, color: "rgba(255,255,255,0.5)", lineHeight: 1.7 }}>
          {t.contact.receivedBody}
        </p>
      </div>
    );
  }

  return (
    <form className="glass" onSubmit={handleSubmit} style={{ borderRadius: 24, padding: 28 }}>
      <div className="grid sm:grid-cols-2 gap-4 mb-4">
        <label className="flex flex-col gap-2">
          <span style={{ fontFamily: "var(--font-body)", fontSize: 13, color: "rgba(255,255,255,0.6)" }}>
            {t.contact.name}
          </span>
          <input className="field" name="name" required placeholder={t.contact.namePlaceholder} />
        </label>
        <label className="flex flex-col gap-2">
          <span style={{ fontFamily: "var(--font-body)", fontSize: 13, color: "rgba(255,255,255,0.6)" }}>
            {t.contact.email}
          </span>
          <input className="field" type="email" name="email" required placeholder={t.contact.emailPlaceholder} />
        </label>
      </div>
      <label className="flex flex-col gap-2 mb-4">
        <span style={{ fontFamily: "var(--font-body)", fontSize: 13, color: "rgba(255,255,255,0.6)" }}>
          {t.contact.subject}
        </span>
        <select className="field" name="subject" defaultValue="general">
          {t.contact.subjects.map((subject) => (
            <option key={subject.value} value={subject.value}>
              {subject.label}
            </option>
          ))}
        </select>
      </label>
      <label className="flex flex-col gap-2 mb-6">
        <span style={{ fontFamily: "var(--font-body)", fontSize: 13, color: "rgba(255,255,255,0.6)" }}>
          {t.contact.message}
        </span>
        <textarea className="field" name="message" required rows={5} placeholder={t.contact.messagePlaceholder} />
      </label>
      <button
        type="submit"
        className="btn-primary w-full"
        style={{
          color: "#fff",
          fontSize: 15,
          fontWeight: 700,
          padding: "14px 24px",
          borderRadius: 12,
          border: "none",
          cursor: "pointer",
          fontFamily: "var(--font-display)",
        }}
      >
        {t.contact.send}
      </button>
    </form>
  );
}
