"use client";

import { useRef, useState } from "react";
import { prayer } from "@/content/site";
import { validatePrayer, type PrayerErrors, type PrayerField } from "@/lib/prayer";

type Status = "idle" | "sending" | "sent" | "error";

// Posts to /api/prayer, which emails the request to the prayer team (see README).
export default function PrayerForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<PrayerErrors>({});
  const [serverMessage, setServerMessage] = useState("");
  const formRef = useRef<HTMLFormElement>(null);

  const focusFirst = (errs: PrayerErrors) => {
    const first = Object.keys(errs)[0];
    if (first) formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
  };

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    const values = { ...Object.fromEntries(fd), contactOk: fd.get("contactOk") ? "yes" : "" } as Record<string, string>;
    const check = validatePrayer(values);
    if (!check.ok) { setErrors(check.errors); focusFirst(check.errors); return; }
    setErrors({}); setServerMessage(""); setStatus("sending");
    try {
      const res = await fetch("/api/prayer", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(values) });
      const json = await res.json().catch(() => ({}));
      if (!res.ok || !json.ok) {
        if (json.errors) { setErrors(json.errors); focusFirst(json.errors); }
        setServerMessage(json.message || prayer.error); setStatus("error"); return;
      }
      setStatus("sent"); form.reset();
    } catch { setServerMessage(prayer.error); setStatus("error"); }
  }

  if (status === "sent") {
    return (
      <div className="form form-done" role="status">
        <span className="form-check" aria-hidden="true">✓</span>
        <p>{prayer.confirmation}</p>
        <button type="button" className="btn btn-outline-dark" onClick={() => setStatus("idle")}>Send another request</button>
      </div>
    );
  }

  const a11y = (n: PrayerField) => ({ "aria-invalid": errors[n] ? true : undefined, "aria-describedby": errors[n] ? `${n}-error` : undefined });
  const err = (n: PrayerField) => (errors[n] ? <span className="field-error" id={`${n}-error`}>{errors[n]}</span> : null);
  const cls = (n: PrayerField) => `field${errors[n] ? " invalid" : ""}`;

  return (
    <form ref={formRef} className="form" onSubmit={onSubmit} noValidate aria-label="Prayer request"
      onInput={(e) => { const n = (e.target as HTMLInputElement).name as PrayerField; if (errors[n]) setErrors(({ [n]: _r, ...rest }) => rest); }}>
      <div className="field-row">
        <label className={cls("name")}>
          <span>Name (optional)</span>
          <input name="name" type="text" autoComplete="name" placeholder="Your name" {...a11y("name")} />
          {err("name")}
        </label>
        <label className={cls("email")}>
          <span>Email address (optional)</span>
          <input name="email" type="email" autoComplete="email" placeholder="you@example.com" {...a11y("email")} />
          {err("email")}
        </label>
      </div>
      <label className={cls("request")}>
        <span>Prayer request *</span>
        <textarea name="request" rows={6} required maxLength={5000} placeholder="How can we pray for you?" {...a11y("request")} />
        {err("request")}
      </label>
      <label className="check">
        <input type="checkbox" name="contactOk" value="yes" />
        <span>You may contact me about my prayer request (optional)</span>
      </label>
      <input className="hp" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <p className="form-privacy">{prayer.privacyNote} <a href="/privacy">Privacy Policy</a>.</p>
      {status === "error" && serverMessage && <p className="form-error" role="alert">{serverMessage}</p>}
      <button className="btn btn-dark" type="submit" disabled={status === "sending"}>
        {status === "sending" ? "Sending…" : "Send prayer request"}
      </button>
    </form>
  );
}
