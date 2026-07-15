"use client";

import { useState } from "react";

const initial = { name: "", email: "", message: "" };

export default function ContactForm() {
  const [form, setForm] = useState(initial);
  const [status, setStatus] = useState("");
  const [sending, setSending] = useState(false);

  async function submitForm(event) {
    event.preventDefault();
    setSending(true);
    setStatus("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form)
      });
      const data = await response.json();
      setStatus(data.message);
      if (data.ok) setForm(initial);
    } catch {
      setStatus("Something went wrong. Please try again.");
    } finally {
      setSending(false);
    }
  }

  return (
    <form onSubmit={submitForm} className="paper-panel">
      <div className="flex items-center gap-3">
        <h2 className="font-display text-4xl uppercase text-zinc-950">Contact</h2>
        <span className="text-4xl text-rust">*</span>
      </div>
      <p className="mt-4 text-sm leading-7 text-zinc-700">
        This form talks to a Next.js backend route, so the frontend and backend live in the same app.
      </p>
      <div className="mt-6 grid gap-4">
        <label className="field-label">
          Name
          <input value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} placeholder="Your name" />
        </label>
        <label className="field-label">
          Email
          <input value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} placeholder="you@example.com" type="email" />
        </label>
        <label className="field-label">
          Message
          <textarea value={form.message} onChange={(event) => setForm({ ...form, message: event.target.value })} placeholder="Tell me about your idea" rows="5" />
        </label>
      </div>
      <button disabled={sending} className="mt-6 w-full rounded-full bg-rust px-6 py-4 text-sm font-bold uppercase tracking-[0.18em] text-white transition hover:bg-zinc-950 disabled:cursor-not-allowed disabled:opacity-60">
        {sending ? "Sending..." : "Send Message"}
      </button>
      {status ? <p className="mt-4 text-sm font-semibold text-zinc-800">{status}</p> : null}
    </form>
  );
}
