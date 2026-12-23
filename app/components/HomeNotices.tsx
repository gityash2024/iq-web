'use client';

import Link from 'next/link';
import { ArrowUpRight, Cookie, Sparkles, X } from 'lucide-react';
import { useEffect, useState } from 'react';

const WELCOME_KEY = 'imagingiq-welcome-dismissed';
const CONSENT_KEY = 'imagingiq-cookie-consent';

export function WelcomeBanner() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setVisible(window.localStorage.getItem(WELCOME_KEY) !== '1');
    }, 0);
    return () => window.clearTimeout(timer);
  }, []);

  function dismiss() {
    window.localStorage.setItem(WELCOME_KEY, '1');
    setVisible(false);
  }

  if (!visible) return null;

  return (
    <aside className="welcome-banner" aria-label="Welcome to ImagingIQ">
      <div className="welcome-banner-intro">
        <div className="welcome-banner-mark" aria-hidden="true">
          <Sparkles />
        </div>
        <div className="welcome-banner-copy">
          <span className="welcome-banner-kicker">Welcome to ImagingIQ</span>
          <strong>See the signal from scan to signed report.</strong>
          <p>Take a short guided look at how evidence stays with the clinician’s decision.</p>
        </div>
      </div>
      <div className="welcome-banner-route" aria-label="Scan, evidence, sign-off">
        <span>Scan</span><i aria-hidden="true" /><span>Evidence</span><i aria-hidden="true" /><span>Sign-off</span>
      </div>
      <Link className="welcome-banner-link" href="#signal-path" onClick={dismiss}>
        Start the tour <ArrowUpRight aria-hidden="true" />
      </Link>
      <button className="welcome-banner-close" type="button" onClick={dismiss} aria-label="Dismiss welcome banner">
        <X aria-hidden="true" />
      </button>
    </aside>
  );
}

export function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setVisible(!window.localStorage.getItem(CONSENT_KEY));
    }, 0);
    return () => window.clearTimeout(timer);
  }, []);

  function choose(value: 'all' | 'essential') {
    window.localStorage.setItem(CONSENT_KEY, value);
    setVisible(false);
  }

  if (!visible) return null;

  return (
    <aside className="cookie-banner" aria-label="Cookie preferences">
      <div className="cookie-banner-icon" aria-hidden="true">
        <Cookie />
      </div>
      <div className="cookie-banner-copy">
        <strong>Privacy, kept simple.</strong>
        <p>We use essential storage to remember your preferences and keep this site working.</p>
      </div>
      <div className="cookie-banner-actions">
        <button className="cookie-essential" type="button" onClick={() => choose('essential')}>
          Essential only
        </button>
        <button className="cookie-accept" type="button" onClick={() => choose('all')}>
          Accept all
        </button>
      </div>
    </aside>
  );
}
