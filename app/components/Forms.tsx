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
      `Organization: ${data.get('organization') || ''}`,
      `Role: ${data.get('role') || ''}`,
      `Interest: ${data.get('interest') || ''}`,
      '',
      String(data.get('message') || ''),
    ].join('\n');
    window.location.href = `mailto:hello@imagingiq.ai?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  }
  if (sent) return <div className="form-success"><span className="success-mark">✓</span><div><strong>Your email draft is ready.</strong><p>Send the prepared message to connect with the ImagingIQ team. We typically respond within two business days.</p></div></div>;
  return <form className="form-grid" onSubmit={submit}>
    <label><span>First name</span><input name="firstName" required placeholder="Aarav" /></label>
    <label><span>Last name</span><input name="lastName" required placeholder="Mehta" /></label>
    <label className="full"><span>Work email</span><input type="email" name="email" required placeholder="you@company.com" /></label>
    <label><span>Organization</span><input name="organization" required placeholder="Organization name" /></label>
    <label><span>Role</span><select name="role" defaultValue=""><option value="" disabled>Select role</option><option>Clinical leader</option><option>Radiologist</option><option>Operations</option><option>Technology</option><option>Research</option><option>Other</option></select></label>
    <label className="full"><span>I&apos;m interested in</span><select name="interest" defaultValue="demo"><option value="demo">Request a demo</option><option value="pilot">Pilot deployment</option><option value="partnership">Partnership</option><option value="research">Research collaboration</option><option value="other">Something else</option></select></label>
    <label className="full"><span>Message</span><textarea name="message" required rows={4} placeholder="Tell us what you are building or evaluating." /></label>
    <label className="consent full"><input type="checkbox" required /> <span>I agree to the Privacy Policy and consent to being contacted by ImagingIQ.</span></label>
    <button className="button button-primary full" type="submit">Send message</button>
    <p className="form-note full">Typical response · 2 business days</p>
  </form>;
}

export function NewsletterForm({ compact = false }: { compact?: boolean }) {
  const [sent, setSent] = useState(false);
  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const email = new FormData(e.currentTarget).get('email');
    window.location.href = `mailto:hello@imagingiq.ai?subject=${encodeURIComponent('ImagingIQ field notes subscription')}&body=${encodeURIComponent(`Please add ${email} to the ImagingIQ field notes list.`)}`;
    setSent(true);
  }
  if (sent) return <p className="newsletter-success">Your email draft is ready. Send it to join the ImagingIQ field notes list.</p>;
  return <form className={compact ? 'newsletter-form compact' : 'newsletter-form'} onSubmit={submit}><input type="email" required placeholder="Work email address" aria-label="Work email address" /><button className="button button-light" type="submit">Subscribe</button></form>;
}
