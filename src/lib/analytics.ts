"use client";

import { track } from "@vercel/analytics";

export const trackEvent = (eventName: string) => {
  try {
    track(eventName);
  } catch {
    // Analytics is optional and should never block UX.
  }
};
