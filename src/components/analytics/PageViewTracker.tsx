"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { captureSessionAttribution, trackEvent } from "@/lib/utils/analytics";

export function PageViewTracker() {
  const pathname = usePathname();
  const lastTrackedPath = useRef<string | null>(null);

  useEffect(() => {
    if (!pathname || pathname.startsWith("/admin")) return;

    captureSessionAttribution();

    if (lastTrackedPath.current === pathname) return;
    lastTrackedPath.current = pathname;

    trackEvent("page_view");
  }, [pathname]);

  return null;
}
