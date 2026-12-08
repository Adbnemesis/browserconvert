import { NextRequest, NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/auth/adminSession";
import { ensureAnalyticsSchema, getAnalyticsSql } from "@/lib/db/analytics";

function getSinceDate(range: string): Date {
  const now = Date.now();
  switch (range) {
    case "24h":
      return new Date(now - 24 * 60 * 60 * 1000);
    case "7d":
      return new Date(now - 7 * 24 * 60 * 60 * 1000);
    case "30d":
      return new Date(now - 30 * 24 * 60 * 60 * 1000);
    case "all":
    default:
      return new Date("2026-01-01T00:00:00.000Z");
  }
}

export async function GET(request: NextRequest) {
  const authenticated = await isAdminAuthenticated();
  if (!authenticated) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const sql = getAnalyticsSql();
  if (!sql) {
    return NextResponse.json(
      { error: "Database not connected yet (missing DATABASE_URL)." },
      { status: 503 }
    );
  }

  try {
    await ensureAnalyticsSchema(sql);

    const range = request.nextUrl.searchParams.get("range") || "7d";
    const since = getSinceDate(range);
    const truncUnit = range === "24h" ? "hour" : "day";

    const [
      summaryRows,
      timelineRows,
      referrerRows,
      formatPairRows,
      toolRows,
      countryRows,
      localeRows,
      deviceRows,
      pageRows,
      errorRows,
      recentRows,
    ] = await Promise.all([
      sql`
        SELECT
          COUNT(DISTINCT COALESCE(visitor_id, id::text)) FILTER (WHERE event_name = 'page_view')::int AS unique_visitors,
          COUNT(*) FILTER (WHERE event_name = 'page_view')::int AS page_views,
          COUNT(*) FILTER (WHERE event_name = 'file_selected')::int AS files_selected,
          COUNT(*) FILTER (WHERE event_name = 'conversion_started')::int AS conversions_started,
          COUNT(*) FILTER (WHERE event_name = 'conversion_completed')::int AS conversions_completed,
          COUNT(*) FILTER (WHERE event_name = 'conversion_failed')::int AS conversions_failed,
          COUNT(*) FILTER (WHERE event_name = 'conversion_cancelled')::int AS conversions_cancelled,
          COUNT(*) FILTER (WHERE event_name = 'file_downloaded')::int AS file_downloads,
          COUNT(*) FILTER (WHERE event_name = 'zip_downloaded')::int AS zip_downloads,
          COUNT(*) FILTER (WHERE event_name = 'tool_used')::int AS tools_used,
          COALESCE(ROUND(AVG(duration_ms) FILTER (WHERE event_name = 'conversion_completed' AND duration_ms IS NOT NULL AND duration_ms < 600000)), 0)::int AS avg_duration_ms,
          COALESCE(ROUND(PERCENTILE_CONT(0.5) WITHIN GROUP (ORDER BY duration_ms) FILTER (WHERE event_name = 'conversion_completed' AND duration_ms IS NOT NULL)), 0)::int AS median_duration_ms
        FROM analytics_events
        WHERE created_at >= ${since}
      `,
      sql`
        SELECT
          date_trunc(${truncUnit}, created_at) AS bucket,
          COUNT(DISTINCT COALESCE(visitor_id, id::text)) FILTER (WHERE event_name = 'page_view')::int AS visitors,
          COUNT(*) FILTER (WHERE event_name = 'page_view')::int AS page_views,
          COUNT(*) FILTER (WHERE event_name IN ('conversion_completed', 'tool_used'))::int AS conversions,
          COUNT(*) FILTER (WHERE event_name IN ('file_downloaded', 'zip_downloaded'))::int AS downloads
        FROM analytics_events
        WHERE created_at >= ${since}
        GROUP BY bucket
        ORDER BY bucket ASC
      `,
      sql`
        SELECT
          COALESCE(NULLIF(utm_source, ''), NULLIF(referrer, ''), 'direct') AS source,
          COUNT(DISTINCT COALESCE(visitor_id, id::text)) FILTER (WHERE event_name = 'page_view')::int AS visitors,
          COUNT(*) FILTER (WHERE event_name = 'page_view')::int AS page_views,
          COUNT(*) FILTER (WHERE event_name IN ('file_downloaded', 'zip_downloaded'))::int AS downloads
        FROM analytics_events
        WHERE created_at >= ${since}
        GROUP BY source
        ORDER BY visitors DESC, downloads DESC
        LIMIT 15
      `,
      sql`
        SELECT
          COALESCE(input_format, '?') AS input_format,
          COALESCE(output_format, '?') AS output_format,
          COUNT(*) FILTER (WHERE event_name = 'conversion_completed' OR event_name = 'tool_used')::int AS conversions,
          COUNT(*) FILTER (WHERE event_name = 'file_downloaded')::int AS downloads
        FROM analytics_events
        WHERE created_at >= ${since}
          AND event_name IN ('conversion_completed', 'tool_used', 'file_downloaded')
        GROUP BY input_format, output_format
        ORDER BY downloads DESC, conversions DESC
        LIMIT 15
      `,
      sql`
        SELECT
          COALESCE(tool, 'converter') AS tool,
          COUNT(*) FILTER (WHERE event_name = 'tool_used')::int AS uses,
          COUNT(*) FILTER (WHERE event_name = 'file_downloaded')::int AS downloads
        FROM analytics_events
        WHERE created_at >= ${since}
          AND event_name IN ('tool_used', 'file_downloaded')
        GROUP BY tool
        ORDER BY downloads DESC, uses DESC
        LIMIT 12
      `,
      sql`
        SELECT
          COALESCE(country, 'UNKNOWN') AS country,
          COUNT(DISTINCT COALESCE(visitor_id, id::text)) FILTER (WHERE event_name = 'page_view')::int AS visitors,
          COUNT(*) FILTER (WHERE event_name IN ('file_downloaded', 'zip_downloaded'))::int AS downloads
        FROM analytics_events
        WHERE created_at >= ${since}
        GROUP BY country
        ORDER BY visitors DESC, downloads DESC
        LIMIT 15
      `,
      sql`
        SELECT
          COALESCE(locale, 'en') AS locale,
          COUNT(DISTINCT COALESCE(visitor_id, id::text)) FILTER (WHERE event_name = 'page_view')::int AS visitors,
          COUNT(*) FILTER (WHERE event_name IN ('file_downloaded', 'zip_downloaded'))::int AS downloads
        FROM analytics_events
        WHERE created_at >= ${since}
        GROUP BY locale
        ORDER BY visitors DESC
        LIMIT 10
      `,
      sql`
        SELECT
          COALESCE(device_type, 'desktop') AS device_type,
          COUNT(DISTINCT COALESCE(visitor_id, id::text)) FILTER (WHERE event_name = 'page_view')::int AS visitors,
          COUNT(*) FILTER (WHERE event_name IN ('file_downloaded', 'zip_downloaded'))::int AS downloads
        FROM analytics_events
        WHERE created_at >= ${since}
        GROUP BY device_type
        ORDER BY visitors DESC
      `,
      sql`
        SELECT
          COALESCE(path, '/') AS path,
          COUNT(*) FILTER (WHERE event_name = 'page_view')::int AS page_views,
          COUNT(*) FILTER (WHERE event_name IN ('file_downloaded', 'zip_downloaded'))::int AS downloads
        FROM analytics_events
        WHERE created_at >= ${since}
        GROUP BY path
        ORDER BY page_views DESC
        LIMIT 15
      `,
      sql`
        SELECT
          COALESCE(input_format, '?') AS input_format,
          COALESCE(output_format, '?') AS output_format,
          COALESCE(error_reason, 'Unknown error') AS error_reason,
          COUNT(*)::int AS count
        FROM analytics_events
        WHERE created_at >= ${since}
          AND event_name = 'conversion_failed'
        GROUP BY input_format, output_format, error_reason
        ORDER BY count DESC
        LIMIT 15
      `,
      sql`
        SELECT
          id,
          created_at,
          event_name,
          path,
          locale,
          COALESCE(NULLIF(utm_source, ''), NULLIF(referrer, ''), 'direct') AS source,
          country,
          device_type,
          browser_name,
          input_format,
          output_format,
          file_size_bucket,
          tool,
          duration_ms,
          error_reason
        FROM analytics_events
        WHERE created_at >= ${since}
          AND event_name <> 'page_view'
        ORDER BY created_at DESC
        LIMIT 50
      `,
    ]);

    const summary = summaryRows[0] || {
      unique_visitors: 0,
      page_views: 0,
      files_selected: 0,
      conversions_started: 0,
      conversions_completed: 0,
      conversions_failed: 0,
      conversions_cancelled: 0,
      file_downloads: 0,
      zip_downloads: 0,
      tools_used: 0,
      avg_duration_ms: 0,
      median_duration_ms: 0,
    };

    const totalFinished = summary.conversions_completed + summary.conversions_failed;
    const successRate =
      totalFinished > 0 ? Math.round((summary.conversions_completed / totalFinished) * 1000) / 10 : 100;

    return NextResponse.json({
      range,
      summary: {
        ...summary,
        total_downloads: summary.file_downloads + summary.zip_downloads,
        success_rate: successRate,
      },
      timeline: timelineRows,
      referrers: referrerRows,
      formatPairs: formatPairRows,
      tools: toolRows,
      countries: countryRows,
      locales: localeRows,
      devices: deviceRows,
      pages: pageRows,
      errors: errorRows,
      recentActivity: recentRows,
    });
  } catch (err: unknown) {
    console.error("[Analytics Stats] Query error:", err);
    return NextResponse.json(
      { error: "Failed to query analytics database." },
      { status: 500 }
    );
  }
}
