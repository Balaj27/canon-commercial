"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { companyName } from "./brand";

const endpoint = process.env.NEXT_PUBLIC_INVESTOR_FORM_ENDPOINT || "/api/investor-request";

function formatPhone(value) {
  const entered = value.replace(/\D/g, "");
  const digits = (entered.length === 11 && entered.startsWith("1") ? entered.slice(1) : entered).slice(0, 10);
  if (digits.length <= 3) return digits ? `(${digits}` : "";
  if (digits.length <= 6) return `(${digits.slice(0, 3)}) ${digits.slice(3)}`;
  return `(${digits.slice(0, 3)}) ${digits.slice(3, 6)}-${digits.slice(6)}`;
}

export default function InvestorForm() {
  const [ready, setReady] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [notice, setNotice] = useState(null);
  const inFlight = useRef(false);
  const pendingDelivery = useRef(null);

  useEffect(() => setReady(true), []);

  async function handleSubmit(event) {
    event.preventDefault();
    if (inFlight.current) return;
    const form = event.currentTarget;
    const values = Object.fromEntries(new FormData(form));
    const payload = {
      firstName: values.firstName.trim(),
      lastName: values.lastName.trim(),
      phone: values.phone,
      email: values.email.trim(),
      termsAccepted: values.termsAccepted === "on",
    };

    inFlight.current = true;
    setSubmitting(true);
    setNotice(null);
    try {
      if (pendingDelivery.current?.email !== payload.email) {
        pendingDelivery.current = { email: payload.email, id: crypto.randomUUID() };
      }
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ ...payload, requestId: pendingDelivery.current.id }),
      });
      if (response.status === 429) {
        setNotice({ error: true, text: "Too many requests. Please wait a minute and try again." });
        return;
      }
      if (response.status === 404 || response.status === 503) {
        setNotice({ error: true, text: "Online requests are currently unavailable." });
        return;
      }
      if (!response.ok) throw new Error("Submission failed");
      form.reset();
      pendingDelivery.current = null;
      setNotice({ error: false, text: "Your investor materials are on their way. Check your inbox or spam folder." });
    } catch {
      setNotice({ error: true, text: "We couldn’t submit your request. Please try again." });
    } finally {
      inFlight.current = false;
      setSubmitting(false);
    }
  }

  return (
    <section className="investor-card" id="investor-access" aria-labelledby="investor-title">
      <h2 id="investor-title" className="investor-heading"><span>{companyName}</span>{" "}Investor Materials Access</h2>
      <p className="form-intro">Complete the form below to request investor materials.</p>

      <form onSubmit={handleSubmit} method="post" aria-busy={submitting}>
        <fieldset className="form-fields" disabled={!ready || submitting}>
          <div className="field">
            <label htmlFor="first-name">First Name</label>
            <input id="first-name" name="firstName" autoComplete="given-name" placeholder="First name" pattern=".*\S.*" maxLength={100} required />
          </div>
          <div className="field">
            <label htmlFor="last-name">Last Name</label>
            <input id="last-name" name="lastName" autoComplete="family-name" placeholder="Last name" pattern=".*\S.*" maxLength={100} required />
          </div>
          <div className="field field-wide">
            <label htmlFor="phone">Phone Number</label>
            <input
              id="phone"
              name="phone"
              type="tel"
              autoComplete="tel-national"
              placeholder="(000) 000-0000"
              aria-describedby="phone-format"
              pattern={String.raw`\([0-9]{3}\) [0-9]{3}-[0-9]{4}`}
              onInput={(event) => {
                const input = event.currentTarget;
                input.value = formatPhone(input.value);
                input.setCustomValidity("");
              }}
              onInvalid={(event) => {
                const input = event.currentTarget;
                if (input.validity.patternMismatch) {
                  input.setCustomValidity("Please enter a valid phone number. Format: (000) 000-0000.");
                }
              }}
              required
            />
            <span className="phone-format" id="phone-format">Format: (000) 000-0000</span>
          </div>
          <div className="field field-wide">
            <label htmlFor="email">Email</label>
            <input id="email" type="email" name="email" autoComplete="email" placeholder="example@example.com" maxLength={254} required />
          </div>
          <div className="form-consent field-wide">
            <p>Review the <a href="/disclosures/" target="_blank" rel="noreferrer">Terms and Disclosures<span className="visually-hidden"> (opens in a new tab)</span></a>.</p>
            <label className="checkbox-label">
              <input type="checkbox" name="termsAccepted" required />
              <span>I accept the Terms &amp; Disclosures.</span>
            </label>
          </div>
          <button className="submit-button field-wide" type="submit">
            {submitting ? "Submitting…" : "Submit"} <ArrowUpRight size={18} aria-hidden="true" />
          </button>
        </fieldset>
        <noscript><p className="form-notice error">Enable JavaScript to use this form.</p></noscript>
        {notice && <p className={`form-notice${notice.error ? " error" : ""}`} role={notice.error ? "alert" : "status"}>{notice.text}</p>}
      </form>
    </section>
  );
}
