"use client";

import { useState } from "react";
import Icon from "./Icon";

/* No backend yet: the form builds an email and opens the visitor's mail app. */
export default function ContactForm({ email }: { email: string }) {
  const [sent, setSent] = useState(false);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const get = (k: string) => String(f.get(k) ?? "").trim();
    const body = [
      `Name: ${get("name")}`,
      `Company: ${get("company")}`,
      `Email: ${get("email")}`,
      `Phone: ${get("phone")}`,
      `Offices: ${get("offices")}`,
      "",
      get("message"),
    ].join("\n");
    const subject = `Lock&Key demo: ${get("company") || get("name")}`;
    window.location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  }

  return (
    <form className="form" onSubmit={onSubmit}>
      <div className="form-row">
        <label>
          <span>Your name</span>
          <input name="name" required autoComplete="name" />
        </label>
        <label>
          <span>Company</span>
          <input name="company" required autoComplete="organization" />
        </label>
      </div>
      <div className="form-row">
        <label>
          <span>Work email</span>
          <input name="email" type="email" required autoComplete="email" />
        </label>
        <label>
          <span>Phone <em>optional</em></span>
          <input name="phone" type="tel" autoComplete="tel" />
        </label>
      </div>
      <label>
        <span>How many offices?</span>
        <select name="offices" defaultValue="1">
          <option value="1">1</option>
          <option value="2-5">2 to 5</option>
          <option value="6-20">6 to 20</option>
          <option value="20+">More than 20</option>
        </select>
      </label>
      <label>
        <span>Anything we should know? <em>optional</em></span>
        <textarea name="message" rows={4} placeholder="Number of doors, team size, when you'd like to start..." />
      </label>
      <button className="btn btn-dark" type="submit">Book a demo <Icon name="arrow" /></button>
      <p className="form-note" role="status">
        {sent ? "Your email app should open with your details filled in. Just press send." : "Submitting opens your email app with these details filled in."}
      </p>
    </form>
  );
}
