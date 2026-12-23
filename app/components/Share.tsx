'use client';
import { Link2, Check } from 'lucide-react';
import { useState } from 'react';
export function Share({ title }: { title: string }) {
  const [result, setResult] = useState('');
  return (
    <button
      className="more"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(window.location.href);
          setResult('Link copied');
          setTimeout(() => setResult(''), 2200);
        } catch {
          window.prompt(title, location.href);
        }
      }}
      aria-live="polite"
    >
      {result ? <Check /> : <Link2 />}
      {result || 'Copy link'}
    </button>
  );
}
