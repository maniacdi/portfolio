"use client";

import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next";

import { isOwnerVisit } from "@/utils/ownerVisit";

/** Vercel Analytics and Speed Insights, minus the owner's own visits (see ownerVisit.ts). */
export default function VercelTracking() {
  return (
    <>
      <Analytics beforeSend={(event) => (isOwnerVisit() ? null : event)} />
      <SpeedInsights beforeSend={(event) => (isOwnerVisit() ? null : event)} />
    </>
  );
}
