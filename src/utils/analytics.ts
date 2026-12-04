import { createElement } from 'react';
import { Analytics } from '@vercel/analytics/react';
import { track } from '@vercel/analytics';

export type PortfolioEventName =
  | 'project_live_preview_opened'
  | 'project_architecture_viewed'
  | 'resume_downloaded'
  | 'engineering_note_opened';

export type PortfolioEventPayload = Record<string, string | number | boolean>;

/**
 * Silent, zero-UI cookieless custom event tracker backed by Vercel Web Analytics
 * with a safe no-op fallback so it never throws in offline or sandboxed environments.
 */
export function trackPortfolioEvent(
  eventName: PortfolioEventName,
  payload?: PortfolioEventPayload
): void {
  try {
    if (typeof window === 'undefined') return;
    if (payload) {
      track(eventName, payload);
    } else {
      track(eventName);
    }
  } catch {
    // Safe no-op fallback
  }
}

export function PortfolioAnalytics() {
  try {
    return createElement(Analytics);
  } catch {
    return null;
  }
}
