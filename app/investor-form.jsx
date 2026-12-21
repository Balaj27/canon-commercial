"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Check } from "lucide-react";
import { companyName, contactEmail } from "./brand";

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
  const [sent, setSent] = useState(null);
  const inFlight = useRef(false);
  const pendingDelivery = useRef(null);
  const thanksRef = useRef(null);
  const firstNameRef = useRef(null);
  const restoreFocus = useRef(false);

  useEffect(() => setReady(true), []);

  useEffect(() => {
    if (sent) {
      const panel = thanksRef.current;
      panel.focus({ preventScroll: true });
      panel.scrollIntoView({ block: "center" });
    } else if (restoreFocus.current) {
      restoreFocus.current = false;
      firstNameRef.current.focus();
    }
  }, [sent]);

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
      pendingDelivery.current = null;
      setSent({ firstName: payload.firstName, email: payload.email });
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
      {sent ? (
        <div className="form-success" role="region" aria-labelledby="investor-thanks-title" aria-describedby="investor-thanks-copy" tabIndex={-1} ref={thanksRef}>
          <span className="form-success-icon"><Check size={24} aria-hidden="true" /></span>
          <h3 id="investor-thanks-title" className="investor-heading">Thank you, {sent.firstName.replace(/^./u, (letter) => letter.toUpperCase())}.</h3>
          <p id="investor-thanks-copy">
            Your investor materials are on their way to <strong>{sent.email}</strong>. If you don’t see them in a few minutes, please check your Spam or Promotions folder. You can also reach us at <a href={`mailto:${contactEmail}`}>{contactEmail}</a>.
          </p>
          <button
            type="button"
            className="form-restart"
            onClick={() => {
              restoreFocus.current = true;
              setSent(null);
            }}
          >
            Submit another request
          </button>
        </div>
      ) : (
        <>
          <p className="form-intro">Complete the form below to request investor materials.</p>

          <form onSubmit={handleSubmit} method="post" aria-busy={submitting}>
            <fieldset className="form-fields" disabled={!ready || submitting}>
              <div className="field">
                <label htmlFor="first-name">First Name</label>
                <input id="first-name" name="firstName" ref={firstNameRef} autoComplete="given-name" placeholder="First name" pattern=".*\S.*" maxLength={100} required />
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
            {notice && <p className="form-notice error" role="alert">{notice.text}</p>}
          </form>
          <p className="form-contact">Questions? Email <a href={`mailto:${contactEmail}`}>{contactEmail}</a>.</p>
        </>
      )}
    </section>
  );
}
