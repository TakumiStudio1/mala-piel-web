"use client";

import { useEffect } from "react";
import { trackEvent, type AnalyticsEvent } from "@/lib/analytics/events";

type Payload<T extends AnalyticsEvent["name"]> = Omit<Extract<AnalyticsEvent, { name: T }>, "name">;

export function TrackOnMount<T extends AnalyticsEvent["name"]>({
  name,
  payload,
}: {
  name: T;
  payload?: Payload<T>;
}) {
  useEffect(() => {
    trackEvent(name, payload);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return null;
}
