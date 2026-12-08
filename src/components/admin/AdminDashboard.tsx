"use client";

import React, { useState, useEffect, useCallback } from "react";
import {
  Activity,
  AlertTriangle,
  ArrowRight,
  BarChart3,
  Clock,
  Download,
  Globe,
  HardDrive,
  Laptop,
  Lock,
  LogOut,
  RefreshCw,
  ShieldAlert,
  Sparkles,
  Users,
  Wrench,
} from "lucide-react";

type TimeRange = "24h" | "7d" | "30d" | "all";

interface StatsResponse {
  range: TimeRange;
  summary: {
    unique_visitors: number;
    page_views: number;
    files_selected: number;
    conversions_started: number;
    conversions_completed: number;
    conversions_failed: number;
    conversions_cancelled: number;
    file_downloads: number;
    zip_downloads: number;
    total_downloads: number;
    tools_used: number;
    avg_duration_ms: number;
    median_duration_ms?: number;
    success_rate: number;
  };
  timeline: Array<{
    bucket: string;
    visitors: number;
    page_views: number;
    conversions: number;
    downloads: number;
  }>;
  referrers: Array<{
    source: string;
    visitors: number;
    page_views: number;
    downloads: number;
  }>;
  formatPairs: Array<{
    input_format: string;
    output_format: string;
    conversions: number;
    downloads: number;
  }>;
  tools: Array<{
    tool: string;
    uses: number;
    downloads: number;
  }>;
  countries: Array<{
    country: string;
    visitors: number;
    downloads: number;
  }>;
  locales: Array<{
    locale: string;
    visitors: number;
    downloads: number;
  }>;
  devices: Array<{
    device_type: string;
    visitors: number;
    downloads: number;
  }>;
  pages: Array<{
    path: string;
    page_views: number;
    downloads: number;
  }>;
  errors: Array<{
    input_format: string;
    output_format: string;
    error_reason: string;
    count: number;
  }>;
  recentActivity: Array<{
    id: number;
    created_at: string;
    event_name: string;
    path: string | null;
    locale: string | null;
    source: string;
    country: string | null;
    device_type: string | null;
    browser_name: string | null;
    input_format: string | null;
    output_format: string | null;
    file_size_bucket: string | null;
    tool: string | null;
    duration_ms: number | null;
    error_reason: string | null;
  }>;
}

const SIZE_LABELS: Record<string, string> = {
  under_5mb: "< 5 MB",
  "5_25mb": "5 - 25 MB",
  "25_100mb": "25 - 100 MB",
  over_100mb: "> 100 MB",
};

const TOOL_LABELS: Record<string, string> = {
  converter: "Main Converter",
  audio_cutter: "Audio Cutter",
  audio_compressor: "Audio Compressor",
  audio_merger: "Audio Merger",
  audio_speed: "Speed Changer",
  audio_volume: "Volume Adjuster",
  audio_bitrate: "Bitrate Changer",
};

function formatTimeAgo(iso: string): string {
  const diffSec = Math.max(0, Math.floor((Date.now() - new Date(iso).getTime()) / 1000));
  if (diffSec < 60) return `${diffSec}s ago`;
  const diffMin = Math.floor(diffSec / 60);
  if (diffMin < 60) return `${diffMin}m ago`;
  const diffHr = Math.floor(diffMin / 60);
  if (diffHr < 24) return `${diffHr}h ago`;
  return new Date(iso).toLocaleDateString();
}

function formatBucketLabel(iso: string, range: TimeRange): string {
  const d = new Date(iso);
  if (range === "24h") {
    return d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  }
  return d.toLocaleDateString([], { month: "short", day: "numeric" });
}

export function AdminDashboard() {
  const [checkingAuth, setCheckingAuth] = useState(true);
  const [authenticated, setAuthenticated] = useState(false);
  const [configured, setConfigured] = useState({ database: true, adminPassword: true });
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState<string | null>(null);
  const [loggingIn, setLoggingIn] = useState(false);

  const [range, setRange] = useState<TimeRange>("7d");
  const [stats, setStats] = useState<StatsResponse | null>(null);
  const [loadingStats, setLoadingStats] = useState(false);
  const [statsError, setStatsError] = useState<string | null>(null);
  const [lastUpdated, setLastUpdated] = useState<string | null>(null);

  const fetchStats = useCallback(async (selectedRange: TimeRange) => {
    setLoadingStats(true);
    setStatsError(null);
    try {
      const res = await fetch(`/api/analytics/stats?range=${selectedRange}`, {
        cache: "no-store",
      });
      if (res.status === 401) {
        setAuthenticated(false);
        return;
      }
      const data = await res.json();
      if (!res.ok) {
        setStatsError(data.error || "Failed to load analytics.");
        return;
      }
      setStats(data);
      setLastUpdated(new Date().toLocaleTimeString());
    } catch {
      setStatsError("Network error while fetching analytics.");
    } finally {
      setLoadingStats(false);
    }
  }, []);

  useEffect(() => {
    (async () => {
      try {
        const res = await fetch("/api/analytics/auth", { cache: "no-store" });
        const data = await res.json();
        setAuthenticated(Boolean(data.authenticated));
        if (data.configured) {
          setConfigured(data.configured);
        }
        if (data.authenticated) {
          await fetchStats(range);
        }
      } catch {
        // Ignore initial check error
      } finally {
        setCheckingAuth(false);
      }
    })();
  }, [fetchStats, range]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoggingIn(true);
    setLoginError(null);

    try {
      const res = await fetch("/api/analytics/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setLoginError(data.error || "Login failed.");
        return;
      }
      setAuthenticated(true);
      setPassword("");
      await fetchStats(range);
    } catch {
      setLoginError("Network error during login.");
    } finally {
      setLoggingIn(false);
    }
  };

  const handleLogout = async () => {
    await fetch("/api/analytics/auth", { method: "DELETE" });
    setAuthenticated(false);
    setStats(null);
  };

  if (checkingAuth) {
    return (
      <div className="mx-auto max-w-md py-24 px-4 text-center">
        <RefreshCw className="h-6 w-6 animate-spin mx-auto text-brand-500" />
        <p className="mt-3 text-sm text-slate-500 dark:text-zinc-400">Loading analytics dashboard...</p>
      </div>
    );
  }

  if (!authenticated) {
    return (
      <div className="mx-auto max-w-md px-4 py-20">
        <div className="rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#121215] p-6 sm:p-8 shadow-sm">
          <div className="flex items-center gap-3 mb-6">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-500/10 text-brand-600 dark:text-brand-400 border border-brand-500/20">
              <Lock className="h-5 w-5" />
            </div>
            <div>
              <h1 className="text-lg font-semibold text-slate-900 dark:text-zinc-100">
                BrowserConvert Analytics
              </h1>
              <p className="text-xs text-slate-500 dark:text-zinc-400">
                Private owner dashboard
              </p>
            </div>
          </div>

          {(!configured.database || !configured.adminPassword) && (
            <div className="mb-5 rounded-xl border border-amber-200 dark:border-amber-800/50 bg-amber-50 dark:bg-amber-950/30 p-3.5 text-xs text-amber-800 dark:text-amber-300 space-y-1">
              <div className="font-medium flex items-center gap-1.5">
                <ShieldAlert className="h-4 w-4 shrink-0" />
                <span>Setup incomplete</span>
              </div>
              {!configured.database && <p>DATABASE_URL is not connected on this environment yet.</p>}
              {!configured.adminPassword && <p>ADMIN_PASSWORD is not configured in Vercel environment variables yet.</p>}
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label
                htmlFor="admin-password"
                className="block text-xs font-medium text-slate-700 dark:text-zinc-300 mb-1.5"
              >
                Admin Password
              </label>
              <input
                id="admin-password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter dashboard password"
                required
                className="w-full rounded-xl border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-white/5 px-3.5 py-2.5 text-sm text-slate-900 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-brand-500"
              />
            </div>

            {loginError && (
              <p className="text-xs text-red-600 dark:text-red-400">{loginError}</p>
            )}

            <button
              type="submit"
              disabled={loggingIn}
              className="w-full rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-sm font-medium py-2.5 transition-colors disabled:opacity-50"
            >
              {loggingIn ? "Signing in..." : "Open Dashboard"}
            </button>
          </form>
        </div>
      </div>
    );
  }

  const maxTimelineVal = stats?.timeline.reduce(
    (max, item) => Math.max(max, item.visitors, item.downloads, item.conversions),
    1
  ) || 1;

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-slate-900 dark:text-zinc-100">
            BrowserConvert Live Analytics
          </h1>
          <p className="text-xs text-slate-500 dark:text-zinc-400 mt-0.5">
            First-party visitor, conversion, download, and error tracking
            {lastUpdated ? ` · Updated ${lastUpdated}` : ""}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#121215] p-1">
            {(["24h", "7d", "30d", "all"] as TimeRange[]).map((r) => (
              <button
                key={r}
                onClick={() => {
                  setRange(r);
                  fetchStats(r);
                }}
                className={`px-3 py-1 rounded-lg text-xs font-medium transition-colors ${
                  range === r
                    ? "bg-brand-600 text-white"
                    : "text-slate-600 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-zinc-100"
                }`}
              >
                {r === "all" ? "All Time" : r.toUpperCase()}
              </button>
            ))}
          </div>

          <button
            onClick={() => fetchStats(range)}
            disabled={loadingStats}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#121215] px-3 py-2 text-xs font-medium text-slate-700 dark:text-zinc-300 hover:bg-slate-50 dark:hover:bg-white/5"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${loadingStats ? "animate-spin" : ""}`} />
            <span>Refresh</span>
          </button>

          <button
            onClick={handleLogout}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#121215] px-3 py-2 text-xs font-medium text-slate-600 dark:text-zinc-400 hover:text-red-600 dark:hover:text-red-400"
          >
            <LogOut className="h-3.5 w-3.5" />
            <span>Lock</span>
          </button>
        </div>
      </div>

      {statsError && (
        <div className="rounded-xl border border-red-200 dark:border-red-900/50 bg-red-50 dark:bg-red-950/30 p-4 text-sm text-red-700 dark:text-red-300">
          {statsError}
        </div>
      )}

      {stats && (
        <>
          {/* KPI Cards */}
          <div className="grid grid-cols-2 lg:grid-cols-6 gap-3">
            <KpiCard
              icon={<Users className="h-4 w-4 text-sky-500" />}
              label="Unique Visitors"
              value={stats.summary.unique_visitors}
              sub={`${stats.summary.page_views} page views`}
            />
            <KpiCard
              icon={<Sparkles className="h-4 w-4 text-brand-500" />}
              label="Files Selected"
              value={stats.summary.files_selected}
              sub={`${stats.summary.conversions_started} runs started`}
            />
            <KpiCard
              icon={<Activity className="h-4 w-4 text-emerald-500" />}
              label="Conversions Done"
              value={stats.summary.conversions_completed + stats.summary.tools_used}
              sub={`${stats.summary.tools_used} via audio tools`}
            />
            <KpiCard
              icon={<Download className="h-4 w-4 text-violet-500" />}
              label="Total Downloads"
              value={stats.summary.total_downloads}
              sub={`${stats.summary.file_downloads} files · ${stats.summary.zip_downloads} ZIPs`}
            />
            <KpiCard
              icon={<Clock className="h-4 w-4 text-amber-500" />}
              label="Median Speed"
              value={
                (stats.summary.median_duration_ms ?? stats.summary.avg_duration_ms) > 0
                  ? `${((stats.summary.median_duration_ms ?? stats.summary.avg_duration_ms) / 1000).toFixed(2)}s`
                  : "—"
              }
              sub={
                stats.summary.avg_duration_ms > 0
                  ? `Avg ${(stats.summary.avg_duration_ms / 1000).toFixed(1)}s · processing`
                  : "Browser processing"
              }
            />
            <KpiCard
              icon={<AlertTriangle className="h-4 w-4 text-rose-500" />}
              label="Success Rate"
              value={`${stats.summary.success_rate}%`}
              sub={`${stats.summary.conversions_failed} failed · ${stats.summary.conversions_cancelled} cancelled`}
            />
          </div>

          {/* Timeline Chart */}
          <div className="rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#121215] p-5">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <BarChart3 className="h-4 w-4 text-brand-500" />
                <h2 className="text-sm font-medium text-slate-900 dark:text-zinc-100">
                  Visitors vs Conversions & Downloads
                </h2>
              </div>
              <div className="flex items-center gap-4 text-[11px] text-slate-500 dark:text-zinc-400">
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-xs bg-sky-500" /> Visitors
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-xs bg-emerald-500" /> Conversions
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-xs bg-violet-500" /> Downloads
                </span>
              </div>
            </div>

            {stats.timeline.length === 0 ? (
              <div className="py-10 text-center text-xs text-slate-500 dark:text-zinc-400">
                No traffic recorded yet in this time range. Events appear automatically as visitors browse and convert files.
              </div>
            ) : (
              <div className="flex items-end gap-1.5 h-40 pt-4 overflow-x-auto">
                {stats.timeline.map((pt) => (
                  <div
                    key={pt.bucket}
                    className="flex-1 min-w-[28px] flex flex-col items-center gap-1.5 group"
                    title={`${formatBucketLabel(pt.bucket, range)}: ${pt.visitors} visitors, ${pt.conversions} conversions, ${pt.downloads} downloads`}
                  >
                    <div className="w-full flex items-end justify-center gap-0.5 h-28">
                      <div
                        className="w-2 rounded-t bg-sky-500/85 transition-all"
                        style={{ height: `${Math.max(4, (pt.visitors / maxTimelineVal) * 100)}%` }}
                      />
                      <div
                        className="w-2 rounded-t bg-emerald-500/85 transition-all"
                        style={{ height: `${Math.max(pt.conversions > 0 ? 6 : 2, (pt.conversions / maxTimelineVal) * 100)}%` }}
                      />
                      <div
                        className="w-2 rounded-t bg-violet-500/85 transition-all"
                        style={{ height: `${Math.max(pt.downloads > 0 ? 6 : 2, (pt.downloads / maxTimelineVal) * 100)}%` }}
                      />
                    </div>
                    <span className="text-[10px] font-mono text-slate-400 dark:text-zinc-500 truncate max-w-full">
                      {formatBucketLabel(pt.bucket, range)}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Referrers & Format Breakdown */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <DataPanel
              title="Traffic Sources & Referrers"
              icon={<Globe className="h-4 w-4 text-sky-500" />}
              empty="No referrers recorded yet."
              headers={["Source", "Visitors", "Views", "Downloads"]}
              rows={stats.referrers.map((r) => [
                <span key="s" className="font-mono text-xs text-slate-800 dark:text-zinc-200">{r.source}</span>,
                r.visitors,
                r.page_views,
                <span key="d" className="font-semibold text-violet-600 dark:text-violet-400">{r.downloads}</span>,
              ])}
            />

            <DataPanel
              title="Conversions & Downloads by Format"
              icon={<HardDrive className="h-4 w-4 text-emerald-500" />}
              empty="No file conversions yet."
              headers={["Conversion", "Completed", "Downloaded"]}
              rows={stats.formatPairs.map((f) => [
                <span key="f" className="inline-flex items-center gap-1.5 font-mono text-xs text-slate-800 dark:text-zinc-200">
                  <span>{f.input_format}</span>
                  <ArrowRight className="h-3 w-3 text-slate-400" />
                  <span className="text-brand-600 dark:text-brand-400 font-semibold">{f.output_format}</span>
                </span>,
                f.conversions,
                <span key="d" className="font-semibold text-violet-600 dark:text-violet-400">{f.downloads}</span>,
              ])}
            />
          </div>

          {/* Tools, Countries, Languages, Devices */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <DataPanel
              title="Audio Tools Usage"
              icon={<Wrench className="h-4 w-4 text-amber-500" />}
              empty="No tool usage yet."
              headers={["Tool", "Runs", "Downloads"]}
              rows={stats.tools.map((t) => [
                TOOL_LABELS[t.tool] || t.tool,
                t.uses,
                t.downloads,
              ])}
            />

            <DataPanel
              title="Top Countries"
              icon={<Globe className="h-4 w-4 text-indigo-500" />}
              empty="No country data yet."
              headers={["Country", "Visitors", "Downloads"]}
              rows={stats.countries.map((c) => [c.country, c.visitors, c.downloads])}
            />

            <DataPanel
              title="Languages (Locales)"
              icon={<Globe className="h-4 w-4 text-teal-500" />}
              empty="No locale data yet."
              headers={["Locale", "Visitors", "Downloads"]}
              rows={stats.locales.map((l) => [l.locale.toUpperCase(), l.visitors, l.downloads])}
            />

            <DataPanel
              title="Devices"
              icon={<Laptop className="h-4 w-4 text-slate-500" />}
              empty="No device data yet."
              headers={["Device", "Visitors", "Downloads"]}
              rows={stats.devices.map((d) => [d.device_type, d.visitors, d.downloads])}
            />
          </div>

          {/* Top Pages & Failure Reasons */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <DataPanel
              title="Top Landing Pages"
              icon={<BarChart3 className="h-4 w-4 text-brand-500" />}
              empty="No page views recorded yet."
              headers={["Path", "Views", "Downloads"]}
              rows={stats.pages.map((p) => [
                <span key="p" className="font-mono text-xs">{p.path}</span>,
                p.page_views,
                p.downloads,
              ])}
            />

            <DataPanel
              title="Conversion Failure Diagnostics"
              icon={<AlertTriangle className="h-4 w-4 text-rose-500" />}
              empty="Zero failures recorded in this period."
              headers={["Formats", "Error Reason", "Count"]}
              rows={stats.errors.map((e) => [
                <span key="f" className="font-mono text-xs whitespace-nowrap">{e.input_format} → {e.output_format}</span>,
                <span key="r" className="text-xs text-rose-600 dark:text-rose-400 break-words">{e.error_reason}</span>,
                e.count,
              ])}
            />
          </div>

          {/* Recent Live Activity Feed */}
          <div className="rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#121215] p-5">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Activity className="h-4 w-4 text-emerald-500" />
                <h2 className="text-sm font-medium text-slate-900 dark:text-zinc-100">
                  Recent Conversions & Downloads (Last 50 Events)
                </h2>
              </div>
            </div>

            {stats.recentActivity.length === 0 ? (
              <p className="text-xs text-slate-500 dark:text-zinc-400 py-6 text-center">
                No file conversions or downloads recorded yet.
              </p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="border-b border-slate-200 dark:border-white/10 text-slate-500 dark:text-zinc-400">
                      <th className="py-2 pr-3 font-medium">When</th>
                      <th className="py-2 pr-3 font-medium">Event</th>
                      <th className="py-2 pr-3 font-medium">File / Tool</th>
                      <th className="py-2 pr-3 font-medium">Size</th>
                      <th className="py-2 pr-3 font-medium">Speed</th>
                      <th className="py-2 pr-3 font-medium">Source</th>
                      <th className="py-2 pr-3 font-medium">Country</th>
                      <th className="py-2 font-medium">Device</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-white/5">
                    {stats.recentActivity.map((ev) => (
                      <tr key={ev.id} className="hover:bg-slate-50/70 dark:hover:bg-white/[0.02]">
                        <td className="py-2 pr-3 font-mono text-[11px] text-slate-500 dark:text-zinc-400 whitespace-nowrap">
                          {formatTimeAgo(ev.created_at)}
                        </td>
                        <td className="py-2 pr-3 whitespace-nowrap">
                          <EventBadge name={ev.event_name} />
                        </td>
                        <td className="py-2 pr-3 font-mono text-[11px] text-slate-800 dark:text-zinc-200 whitespace-nowrap">
                          {ev.input_format || ev.output_format
                            ? `${ev.input_format || "?"} → ${ev.output_format || "?"}`
                            : ev.tool || ev.path || "-"}
                          {ev.tool && ev.tool !== "converter" ? ` (${TOOL_LABELS[ev.tool] || ev.tool})` : ""}
                          {ev.error_reason ? (
                            <div className="text-[10px] text-rose-500 truncate max-w-[220px]" title={ev.error_reason}>
                              {ev.error_reason}
                            </div>
                          ) : null}
                        </td>
                        <td className="py-2 pr-3 text-slate-600 dark:text-zinc-400 whitespace-nowrap">
                          {ev.file_size_bucket ? SIZE_LABELS[ev.file_size_bucket] || ev.file_size_bucket : "—"}
                        </td>
                        <td className="py-2 pr-3 font-mono text-[11px] text-slate-600 dark:text-zinc-400 whitespace-nowrap">
                          {ev.duration_ms ? `${(ev.duration_ms / 1000).toFixed(2)}s` : "—"}
                        </td>
                        <td className="py-2 pr-3 font-mono text-[11px] text-slate-700 dark:text-zinc-300 whitespace-nowrap">
                          {ev.source}
                        </td>
                        <td className="py-2 pr-3 text-slate-600 dark:text-zinc-400 whitespace-nowrap">
                          {ev.country || "—"}
                        </td>
                        <td className="py-2 text-slate-500 dark:text-zinc-400 whitespace-nowrap">
                          {ev.device_type} · {ev.browser_name}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
}

function KpiCard({
  icon,
  label,
  value,
  sub,
}: {
  icon: React.ReactNode;
  label: string;
  value: string | number;
  sub: string;
}) {
  return (
    <div className="rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#121215] p-4">
      <div className="flex items-center justify-between text-xs text-slate-500 dark:text-zinc-400 mb-2">
        <span>{label}</span>
        {icon}
      </div>
      <div className="text-2xl font-semibold text-slate-900 dark:text-zinc-100 tabular-nums">
        {value}
      </div>
      <div className="text-[11px] text-slate-500 dark:text-zinc-400 mt-1 truncate">{sub}</div>
    </div>
  );
}

function DataPanel({
  title,
  icon,
  headers,
  rows,
  empty,
}: {
  title: string;
  icon: React.ReactNode;
  headers: string[];
  rows: React.ReactNode[][];
  empty: string;
}) {
  return (
    <div className="rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#121215] p-5">
      <div className="flex items-center gap-2 mb-3">
        {icon}
        <h2 className="text-sm font-medium text-slate-900 dark:text-zinc-100">{title}</h2>
      </div>
      {rows.length === 0 ? (
        <p className="text-xs text-slate-500 dark:text-zinc-400 py-4">{empty}</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-200 dark:border-white/10 text-slate-500 dark:text-zinc-400">
                {headers.map((h, i) => (
                  <th key={h} className={`py-2 font-medium ${i > 0 ? "text-right pl-2" : "pr-2"}`}>
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-white/5">
              {rows.map((row, idx) => (
                <tr key={idx}>
                  {row.map((cell, cIdx) => (
                    <td
                      key={cIdx}
                      className={`py-2 text-slate-700 dark:text-zinc-300 ${
                        cIdx > 0 ? "text-right pl-2 tabular-nums" : "pr-2"
                      }`}
                    >
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

function EventBadge({ name }: { name: string }) {
  const styles: Record<string, string> = {
    file_downloaded: "bg-violet-500/15 text-violet-600 dark:text-violet-300 border-violet-500/30",
    zip_downloaded: "bg-violet-500/15 text-violet-600 dark:text-violet-300 border-violet-500/30",
    conversion_completed: "bg-emerald-500/15 text-emerald-600 dark:text-emerald-300 border-emerald-500/30",
    tool_used: "bg-amber-500/15 text-amber-600 dark:text-amber-300 border-amber-500/30",
    conversion_failed: "bg-rose-500/15 text-rose-600 dark:text-rose-300 border-rose-500/30",
    conversion_cancelled: "bg-slate-500/15 text-slate-600 dark:text-zinc-400 border-slate-500/30",
    file_selected: "bg-sky-500/15 text-sky-600 dark:text-sky-300 border-sky-500/30",
    conversion_started: "bg-sky-500/15 text-sky-600 dark:text-sky-300 border-sky-500/30",
  };
  const cls = styles[name] || "bg-slate-500/15 text-slate-600 dark:text-zinc-300 border-slate-500/30";
  return (
    <span className={`inline-block rounded-md border px-2 py-0.5 font-mono text-[10px] font-medium ${cls}`}>
      {name}
    </span>
  );
}
