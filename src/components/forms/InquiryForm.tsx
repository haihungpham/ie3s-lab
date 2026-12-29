"use client";

import { useState } from "react";

const INTERESTS = [
  "PhD/Master's Program",
  "Research Assistant (Project Officer)",
  "UROP (Undergraduate Research)",
  "Affiliate Program (Industry)",
  "Sponsored Research",
  "International Collaboration",
];

const labelClass = "text-[9px] font-mono font-black uppercase tracking-widest text-text-muted block";
const fieldClass = "w-full bg-white border border-border-subtle px-6 py-4 text-sm focus:border-accent outline-none transition-colors rounded-sm";

/** Opens the visitor's email app with the inquiry filled in, so no mail service is needed. */
export default function InquiryForm({ recipient }: { recipient: string }) {
  const [opened, setOpened] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const subject = `Lab inquiry: ${data.get("interest")}`;
    const body = `Name: ${data.get("name")}\nEmail: ${data.get("email")}\nInterest: ${data.get("interest")}\n\n${data.get("message")}`
      .replace(/\r?\n/g, "\r\n");
    window.location.href = `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setOpened(true);
  };

  return (
    <form className="space-y-8" onSubmit={handleSubmit}>
      <div className="space-y-2">
        <label htmlFor="inquiry-name" className={labelClass}>Identifier</label>
        <input id="inquiry-name" name="name" type="text" required autoComplete="name" className={fieldClass} placeholder="Full Name..." />
      </div>
      <div className="space-y-2">
        <label htmlFor="inquiry-email" className={labelClass}>Digital Address</label>
        <input id="inquiry-email" name="email" type="email" required autoComplete="email" className={fieldClass} placeholder="Email..." />
      </div>
      <div className="space-y-2">
        <label htmlFor="inquiry-interest" className={labelClass}>Vector of Interest</label>
        <select id="inquiry-interest" name="interest" className={fieldClass}>
          {INTERESTS.map(interest => <option key={interest}>{interest}</option>)}
        </select>
      </div>
      <div className="space-y-2">
        <label htmlFor="inquiry-message" className={labelClass}>Manifest (Letter of Interest)</label>
        <textarea id="inquiry-message" name="message" required rows={4} maxLength={1500} className={fieldClass} placeholder="Describe your interest or link to CV..."></textarea>
      </div>
      <button type="submit" className="btn-primary w-full !py-5 shadow-xl shadow-brand/10">Submit Interest Inquiry</button>
      <p role="status" className="text-sm text-text-muted">
        {opened
          ? <>Your email app should now be open with the inquiry filled in. Press send there to finish. If nothing opened, write to <a className="underline" href={`mailto:${recipient}`}>{recipient}</a>.</>
          : "This opens your email app with the inquiry filled in."}
      </p>
    </form>
  );
}
