"use client";
import { FormEvent, useState } from "react";

// Sends the enquiry by opening the visitor's email app with everything filled in.
export default function BookingForm({ email, backupEmail, eventTypes }: { email: string; backupEmail?: string; eventTypes: string[] }) {
  const [sent, setSent] = useState(false);

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const get = (k: string) => String(f.get(k) || "").trim();
    const name = `${get("first")} ${get("last")}`.trim();
    const body = [
      `Name: ${name}`,
      `Email: ${get("email")}`,
      `Event type: ${get("type")}`,
      `Date: ${get("date")}`,
      `Guests: ${get("guests")}`,
      "",
      get("message"),
    ].join("\n");
    const cc = backupEmail ? `cc=${encodeURIComponent(backupEmail)}&` : "";
    window.location.href = `mailto:${email}?${cc}subject=${encodeURIComponent(`Booking enquiry from ${name}`)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  }

  return (
    <form className="form" onSubmit={submit}>
      <label>First name *<input name="first" required autoComplete="given-name" placeholder="Your first name" /></label>
      <label>Last name *<input name="last" required autoComplete="family-name" placeholder="Your last name" /></label>
      <label className="full">Email address *<input name="email" type="email" required autoComplete="email" placeholder="email@example.com" /></label>
      <label>Event type *
        <select name="type" required defaultValue="">
          <option value="" disabled>Choose one</option>
          {eventTypes.map((t) => <option key={t}>{t}</option>)}
        </select>
      </label>
      <label>Date of event *<input name="date" type="date" required /></label>
      <label className="full">Number of guests<input name="guests" inputMode="numeric" placeholder="Roughly how many?" /></label>
      <label className="full">Tell me about your event<textarea name="message" rows={5} placeholder="Venue, timings, anything special" /></label>
      <button type="submit">Send enquiry</button>
      {sent && <p className="note">Your email app should open with your message ready to send.</p>}
    </form>
  );
}
