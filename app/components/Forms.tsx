'use client';
import { FormEvent, useState } from 'react';

export function DemoForm() {
  const [sent, setSent] = useState(false);
  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const subject = `ImagingIQ demo request from ${data.get('organization') || 'your team'}`;
    const body = [
      `Name: ${data.get('firstName') || ''} ${data.get('lastName') || ''}`,
      `Work email: ${data.get('email') || ''}`,
      `Phone: ${data.get('phone') || ''}`,
      `Organization: ${data.get('organization') || ''}`,
      `Role: ${data.get('role') || ''}`,
      `Interest: ${data.get('interest') || ''}`,
      '',
      String(data.get('message') || ''),
    ].join('\n');
    window.location.href = `mailto:hello@imagingiq.ai?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  }
  if (sent)
    return (
      <div className="form-success" role="status">
        <span className="success-mark">✓</span>
        <div>
          <strong>Your email draft is ready.</strong>
          <p>
            Send the prepared message to connect with the ImagingIQ team. We typically respond within two
            business days.
          </p>
        </div>
      </div>
    );
  return (
    <form className="form-grid" onSubmit={submit}>
      <label>
        <span>First name</span>
        <input name="firstName" autoComplete="given-name" required placeholder="Aarav" />
      </label>
      <label>
        <span>Last name</span>
        <input name="lastName" autoComplete="family-name" required placeholder="Mehta" />
      </label>
      <label className="full">
        <span>Work email</span>
        <input type="email" name="email" autoComplete="email" required placeholder="you@company.com" />
      </label>
      <label>
        <span>
          Phone <small>(optional)</small>
        </span>
        <input type="tel" name="phone" autoComplete="tel" placeholder="+91 98765 43210" />
      </label>
      <label>
        <span>Organization</span>
        <input
          name="organization"
          autoComplete="organization"
          required
          placeholder="Organization name"
        />
      </label>
      <label>
        <span>Role (optional)</span>
        <select name="role" defaultValue="">
          <option value="" disabled>
            Select role
          </option>
          <option>Clinical leader</option>
          <option>Radiologist</option>
          <option>Operations</option>
          <option>Technology</option>
          <option>Research</option>
          <option>Other</option>
        </select>
      </label>
      <label>
        <span>I&apos;m interested in</span>
        <select name="interest" defaultValue="demo">
          <option value="demo">Request a demo</option>
          <option value="pilot">Pilot deployment</option>
          <option value="partnership">Partnership</option>
          <option value="research">Research collaboration</option>
          <option value="other">Something else</option>
        </select>
      </label>
      <label className="full">
        <span>Message</span>
        <textarea
          name="message"
          required
          rows={4}
          placeholder="Tell us what you are building or evaluating."
        />
      </label>
      <label className="consent full">
        <input type="checkbox" required />{' '}
        <span>
          I agree to the <a href="/privacy/">Privacy Policy</a> and consent to being contacted by
          ImagingIQ.
        </span>
      </label>
      <button className="button button-primary full prepare-email-button" type="submit">
        Prepare email
      </button>
      <p className="form-note full">Opens your email app. Please leave out patient information.</p>
    </form>
  );
}

export function NewsletterForm({ compact = false }: { compact?: boolean }) {
  const [sent, setSent] = useState(false);
  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const email = new FormData(e.currentTarget).get('email');
    window.location.href = `mailto:hello@imagingiq.ai?subject=${encodeURIComponent('ImagingIQ field notes subscription')}&body=${encodeURIComponent(`Please add ${email} to the ImagingIQ field notes list.`)}`;
    setSent(true);
  }
  if (sent)
    return (
      <p className="newsletter-success" role="status">
        Your email draft is ready. Send it to join the ImagingIQ field notes list.
      </p>
    );
  return (
    <form className={compact ? 'newsletter-form compact' : 'newsletter-form'} onSubmit={submit}>
      <input
        type="email"
        name="email"
        autoComplete="email"
        required
        placeholder="Work email address"
        aria-label="Work email address"
      />
      <button className="button button-light" type="submit">
        Subscribe
      </button>
    </form>
  );
}

export function CareerForm() {
  const [sent, setSent] = useState(false);
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const subject = `Career application — ${data.get('role') || 'Open application'}`;
    const body = [
      `Name: ${data.get('firstName') || ''} ${data.get('lastName') || ''}`,
      `Email: ${data.get('email') || ''}`,
      `Role: ${data.get('role') || ''}`,
      `Location: ${data.get('location') || ''}`,
      `Portfolio: ${data.get('portfolio') || ''}`,
      '',
      String(data.get('note') || ''),
    ].join('\n');
    window.location.href = `mailto:careers@imagingiq.ai?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  }
  if (sent)
    return (
      <div className="form-success" role="status">
        <span className="success-mark">✓</span>
        <div>
          <strong>Your application draft is ready.</strong>
          <p>Send the prepared email to careers@imagingiq.ai. We reply to every applicant.</p>
        </div>
      </div>
    );
  return (
    <form className="form-grid" onSubmit={submit}>
      <label>
        <span>First name</span>
        <input name="firstName" autoComplete="given-name" required placeholder="Aarav" />
      </label>
      <label>
        <span>Last name</span>
        <input name="lastName" autoComplete="family-name" required placeholder="Mehta" />
      </label>
      <label className="full">
        <span>Email</span>
        <input type="email" name="email" autoComplete="email" required placeholder="you@example.com" />
      </label>
      <label className="full">
        <span>Role of interest</span>
        <select name="role" defaultValue="Open application — not listed">
          <option>Senior ML Engineer — Medical Vision</option>
          <option>Research Scientist — Explainability</option>
          <option>Staff Platform Engineer — Inference & MLOps</option>
          <option>Clinical Lead — Neuro & Body Imaging</option>
          <option>Senior Product Designer — Clinical Workflows</option>
          <option>Deployment Engineer — PACS & Interoperability</option>
          <option>Open application — not listed</option>
        </select>
      </label>
      <label className="full">
        <span>Where you&apos;re based</span>
        <input name="location" placeholder="Gurugram, India" />
      </label>
      <label className="full">
        <span>Portfolio / GitHub / LinkedIn</span>
        <input name="portfolio" placeholder="https://" />
      </label>
      <label className="full">
        <span>A short note — what excites you about iQ?</span>
        <textarea name="note" required rows={5} placeholder="Tell us what you want to build." />
      </label>
      <label className="consent full">
        <input type="checkbox" required />{' '}
        <span>I consent to ImagingIQ contacting me about this application.</span>
      </label>
      <button className="button button-primary full prepare-email-button" type="submit">
        Prepare application email
      </button>
    </form>
  );
}
