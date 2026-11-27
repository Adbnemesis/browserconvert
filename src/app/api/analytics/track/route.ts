import { NextRequest, NextResponse } from "next/server";
import { ensureAnalyticsSchema, getAnalyticsSql } from "@/lib/db/analytics";

const ALLOWED_EVENTS = new Set([
  "page_view",
  "file_selected",
  "conversion_started",
  "conversion_completed",
  "conversion_failed",
  "conversion_cancelled",
  "file_downloaded",
  "zip_downloaded",
  "tool_used",
]);

const BOT_PATTERN = /bot|crawler|spider|slurp|bingpreview|lighthouse|pagespeed|headlesschrome|curl|wget|python-requests/i;

function parseDeviceType(ua: string): string {
  if (/ipad|tablet|playbook|silk/i.test(ua)) return "tablet";
  if (/mobile|iphone|ipod|android.*mobile|windows phone/i.test(ua)) return "mobile";
  return "desktop";
}

function parseBrowserName(ua: string): string {
  if (/edg\//i.test(ua)) return "Edge";
  if (/opr\//i.test(ua) || /opera/i.test(ua)) return "Opera";
  if (/chrome|crios/i.test(ua)) return "Chrome";
  if (/firefox|fxios/i.test(ua)) return "Firefox";
  if (/safari/i.test(ua)) return "Safari";
  return "Other";
}

function sanitizeText(val: unknown, maxLen: number): string | null {
  if (typeof val !== "string") return null;
  const trimmed = val.trim();
  if (!trimmed) return null;
  return trimmed.slice(0, maxLen);
}

export async function POST(request: NextRequest) {
  try {
    const ua = request.headers.get("user-agent") || "";
    if (!ua || BOT_PATTERN.test(ua)) {
      return NextResponse.json({ ok: true, ignored: "bot" });
    }

    const body = await request.json().catch(() => null);
    if (!body || typeof body !== "object") {
      return NextResponse.json({ error: "Invalid payload" }, { status: 400 });
    }

    const eventName = sanitizeText((body as Record<string, unknown>).eventName, 64);
    if (!eventName || !ALLOWED_EVENTS.has(eventName)) {
      return NextResponse.json({ error: "Unsupported event" }, { status: 400 });
    }

    const sql = getAnalyticsSql();
    if (!sql) {
      return NextResponse.json({ ok: true, stored: false });
    }

    await ensureAnalyticsSchema(sql);

    const raw = body as Record<string, unknown>;
    const path = sanitizeText(raw.path, 256) || "/";
    if (path.startsWith("/admin")) {
      return NextResponse.json({ ok: true, ignored: "admin" });
    }

    const visitorId = sanitizeText(raw.visitorId, 64);
    const locale = sanitizeText(raw.locale, 12) || "en";
    const referrer = sanitizeText(raw.referrer, 128) || "direct";
    const utmSource = sanitizeText(raw.utmSource, 64);
    const country = request.headers.get("x-vercel-ip-country") || "UNKNOWN";
    const deviceType = parseDeviceType(ua);
    const browserName = parseBrowserName(ua);
    const inputFormat = sanitizeText(raw.inputFormat, 24)?.toUpperCase() || null;
    const outputFormat = sanitizeText(raw.outputFormat, 24)?.toUpperCase() || null;
    const fileSizeBucket = sanitizeText(raw.fileSizeBucket, 32);
    const tool = sanitizeText(raw.tool, 48);
    const errorReason = sanitizeText(raw.errorReason, 240);

    const rawDuration = raw.durationMs;
    const durationMs =
      typeof rawDuration === "number" && Number.isFinite(rawDuration) && rawDuration >= 0 && rawDuration < 3600000
        ? Math.round(rawDuration)
        : null;

    await sql`
      INSERT INTO analytics_events (
        visitor_id,
        event_name,
        path,
        locale,
        referrer,
        utm_source,
        country,
        device_type,
        browser_name,
        input_format,
        output_format,
        file_size_bucket,
        tool,
        duration_ms,
        error_reason
      ) VALUES (
        ${visitorId},
        ${eventName},
        ${path},
        ${locale},
        ${referrer},
        ${utmSource},
        ${country},
        ${deviceType},
        ${browserName},
        ${inputFormat},
        ${outputFormat},
        ${fileSizeBucket},
        ${tool},
        ${durationMs},
        ${errorReason}
      )
    `;

    return NextResponse.json({ ok: true, stored: true });
  } catch (err) {
    console.error("[Analytics Track] Failed:", err);
    return NextResponse.json({ ok: false }, { status: 200 });
  }
}
