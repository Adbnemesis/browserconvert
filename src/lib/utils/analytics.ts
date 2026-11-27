import { getLocaleFromPathname } from "@/i18n";

export type AnalyticsEventName =
  | "page_view"
  | "file_selected"
  | "conversion_started"
  | "conversion_completed"
  | "conversion_failed"
  | "conversion_cancelled"
  | "file_downloaded"
  | "zip_downloaded"
  | "tool_used";

export interface AnalyticsEventData {
  inputFormat?: string;
  outputFormat?: string;
  fileSizeBucket?: "under_5mb" | "5_25mb" | "25_100mb" | "over_100mb";
  durationSeconds?: number;
  durationMs?: number;
  tool?: string;
  errorReason?: string;
}

const VISITOR_STORAGE_KEY = "bc_visitor_id";
const SESSION_REFERRER_KEY = "bc_session_referrer";
const SESSION_UTM_KEY = "bc_session_utm_source";

function getOrCreateVisitorId(): string {
  try {
    let id = localStorage.getItem(VISITOR_STORAGE_KEY);
    if (!id) {
      id =
        typeof crypto !== "undefined" && typeof crypto.randomUUID === "function"
          ? crypto.randomUUID()
          : `${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 10)}`;
      localStorage.setItem(VISITOR_STORAGE_KEY, id);
    }
    return id;
  } catch {
    return "ephemeral";
  }
}

export function captureSessionAttribution(): { referrer: string; utmSource: string | null } {
  if (typeof window === "undefined") {
    return { referrer: "direct", utmSource: null };
  }

  let storedRef = "direct";
  let storedUtm: string | null = null;

  try {
    storedRef = sessionStorage.getItem(SESSION_REFERRER_KEY) || "direct";
    storedUtm = sessionStorage.getItem(SESSION_UTM_KEY);

    const params = new URLSearchParams(window.location.search);
    const urlUtm = params.get("utm_source");
    if (urlUtm && urlUtm.trim()) {
      storedUtm = urlUtm.trim();
      sessionStorage.setItem(SESSION_UTM_KEY, storedUtm);
    }

    if (document.referrer) {
      const refUrl = new URL(document.referrer);
      if (refUrl.hostname && refUrl.hostname !== window.location.hostname) {
        storedRef = refUrl.hostname.replace(/^www\./, "");
        sessionStorage.setItem(SESSION_REFERRER_KEY, storedRef);
      }
    }
  } catch {
    // Ignore storage/URL parsing errors in restricted contexts
  }

  return { referrer: storedRef, utmSource: storedUtm };
}

export function trackEvent(name: AnalyticsEventName, data?: AnalyticsEventData): void {
  // Privacy-first event tracker.
  // NEVER log file names, personal information, or file content.
  if (typeof window === "undefined") return;

  const pathname = window.location.pathname || "/";
  if (pathname.startsWith("/admin")) return;

  // 1. Forward non-page_view custom events to Google Tag Manager / GA4
  if (name !== "page_view") {
    const win = window as unknown as { gtag?: (...args: unknown[]) => void; dataLayer?: unknown[] };
    if (typeof win.gtag === "function") {
      win.gtag("event", name, data);
    } else if (Array.isArray(win.dataLayer)) {
      win.dataLayer.push({
        event: name,
        timestamp: Date.now(),
        ...data,
      });
    }
  }

  // 2. Persist event to first-party Neon analytics backend
  try {
    const { referrer, utmSource } = captureSessionAttribution();
    const payload = {
      eventName: name,
      visitorId: getOrCreateVisitorId(),
      path: pathname,
      locale: getLocaleFromPathname(pathname),
      referrer,
      utmSource,
      ...data,
    };

    void fetch("/api/analytics/track", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      keepalive: true,
    }).catch(() => {});
  } catch {
    // Never disrupt UX if telemetry fails
  }
}

export function getFileSizeBucket(bytes: number): "under_5mb" | "5_25mb" | "25_100mb" | "over_100mb" {
  if (bytes < 5 * 1024 * 1024) return "under_5mb";
  if (bytes < 25 * 1024 * 1024) return "5_25mb";
  if (bytes < 100 * 1024 * 1024) return "25_100mb";
  return "over_100mb";
}
