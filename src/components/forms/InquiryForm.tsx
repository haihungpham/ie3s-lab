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

const labelClass = "block text-small font-semibold text-brand";
const fieldClass = "min-h-12 w-full rounded-md border border-border-strong bg-white px-4 py-2.5 text-base text-brand";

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
    <form className="space-y-6" onSubmit={handleSubmit}>
      <div className="space-y-2">
        <label htmlFor="inquiry-name" className={labelClass}>Full name</label>
        <input id="inquiry-name" name="name" type="text" required autoComplete="name" className={fieldClass} />
      </div>
      <div className="space-y-2">
        <label htmlFor="inquiry-email" className={labelClass}>Email</label>
        <input id="inquiry-email" name="email" type="email" required autoComplete="email" className={fieldClass} />
      </div>
      <div className="space-y-2">
        <label htmlFor="inquiry-interest" className={labelClass}>What are you interested in?</label>
        <select id="inquiry-interest" name="interest" className={fieldClass}>
          {INTERESTS.map(interest => <option key={interest}>{interest}</option>)}
        </select>
      </div>
      <div className="space-y-2">
        <label htmlFor="inquiry-message" className={labelClass}>Letter of interest</label>
        <textarea id="inquiry-message" name="message" required rows={6} maxLength={1500} className={fieldClass} placeholder="Describe your interest or link to your CV"></textarea>
      </div>
      <button type="submit" className="btn-primary">Write the email</button>
      <p role="status" className="text-small text-text-muted">
        {opened
          ? <>Your email app should now be open with the inquiry filled in. Press send there to finish. If nothing opened, write to <a className="underline" href={`mailto:${recipient}`}>{recipient}</a>.</>
          : "This opens your email app with the inquiry filled in."}
      </p>
    </form>
  );
}
