import { useState } from 'react';

const id = 'G-E8RXHCC2V2';
const preference = 'portfolio-analytics';
const live = location.hostname === 'galsasson6.github.io';
let enabled = false;

declare global {
  interface Window {
    dataLayer?: IArguments[];
  }
}

function gtag(..._args: unknown[]) {
  (window.dataLayer ??= []).push(arguments);
}

function enableAnalytics() {
  if (!live || enabled) return;
  enabled = true;
  gtag('js', new Date());
  gtag('config', id, {
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
    page_location: location.origin + location.pathname,
  });
  const script = document.createElement('script');
  script.async = true;
  script.src = 'https://www.googletagmanager.com/gtag/js?id=' + id;
  document.head.append(script);
}

let choice: string | null = null;
try {
  choice = localStorage.getItem(preference);
} catch {
  // Private browsing may restrict storage.
}
if (choice === 'allow') enableAnalytics();

export function track(event: string, params: Record<string, string> = {}) {
  if (enabled) gtag('event', event, params);
}

export function AnalyticsSettings() {
  const [open, setOpen] = useState(!choice);
  if (!live) return null;

  function choose(allow: boolean) {
    try {
      localStorage.setItem(preference, allow ? 'allow' : 'decline');
    } catch {
      // Apply the choice for this page only.
    }
    setOpen(false);
    if (allow) enableAnalytics();
    else if (enabled) {
      enabled = false;
      gtag('consent', 'update', { analytics_storage: 'denied' });
      for (const name of ['_ga', '_ga_' + id.slice(2)]) {
        document.cookie = name + '=; Max-Age=0; Path=/; Domain=' + location.hostname;
      }
      location.reload();
    }
  }

  return (
    <>
      <button className="footer-link analytics-link" onClick={() => setOpen(true)}>Analytics settings</button>
      {open && (
        <aside className="analytics-choice" aria-label="Analytics preferences">
          <p>Allow Google Analytics cookies to count visits and see which projects and links people open? You can change this in the footer. <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noreferrer">Learn more</a></p>
          <button className="hw-btn" onClick={() => choose(false)}>Decline</button>
          <button className="hw-btn" onClick={() => choose(true)}>Allow analytics</button>
        </aside>
      )}
    </>
  );
}
