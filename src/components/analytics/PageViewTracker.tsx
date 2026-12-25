"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

const SESSION_KEY = "idep_visitor_session_active";

export function PageViewTracker() {
  const pathname = usePathname();
  const lastTrackedRef = useRef<string | null>(null);

  useEffect(() => {
    if (!pathname || pathname.startsWith("/admin") || pathname.startsWith("/api")) {
      return;
    }

    // Avoid duplicate tracking for the same path in one mount cycle
    if (lastTrackedRef.current === pathname) {
      return;
    }
    lastTrackedRef.current = pathname;

    let isNewSession = false;
    try {
      if (!window.sessionStorage.getItem(SESSION_KEY)) {
        window.sessionStorage.setItem(SESSION_KEY, "1");
        isNewSession = true;
      }
    } catch {
      // Ignore storage access errors in strict privacy browsers
    }

    const payload = JSON.stringify({ path: pathname, isNewSession });
    if (typeof navigator !== "undefined" && typeof navigator.sendBeacon === "function") {
      const blob = new Blob([payload], { type: "application/json" });
      navigator.sendBeacon("/api/analytics/track", blob);
      return;
    }

    fetch("/api/analytics/track", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: payload,
      keepalive: true,
    }).catch(() => {
      // Never surface background telemetry errors to visitors
    });
  }, [pathname]);

  return null;
}
