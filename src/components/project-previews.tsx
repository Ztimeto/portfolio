"use client";

import { useEffect, useState } from "react";
import { Check, CheckCircle2, Gamepad2, Pause, Play, Star, Terminal } from "lucide-react";
import { copy, type Lang, type Project } from "@/data/portfolio";

const MOTION =
  "transition-[transform,opacity,background-color,border-color] duration-200 ease-out active:scale-[0.98]";

interface PreviewProps {
  lang: Lang;
  interactive?: boolean;
  className?: string;
}

function LobiPreview({ lang, interactive = false, className = "" }: PreviewProps) {
  const p = copy[lang].previews.lobi;
  const [active, setActive] = useState<"order" | "language">("order");

  const prompt = active === "order" ? p.orderPrompt : p.languagePrompt;
  const reply = active === "order" ? p.orderReply : p.languageReply;
  const status = active === "order" ? p.orderStatus : p.languageStatus;

  const quickButton = (id: "order" | "language", label: string) => (
    <button
      type="button"
      aria-pressed={active === id}
      onClick={() => setActive(id)}
      className={`min-h-11 rounded-full border border-line bg-bg-soft px-3.5 text-[12px] font-medium text-ink hover:bg-card aria-pressed:border-transparent aria-pressed:bg-ink aria-pressed:text-bg ${MOTION}`}
    >
      {label}
    </button>
  );

  return (
    <div className={`flex w-full flex-col items-center gap-3 ${className}`}>
      <div className="w-full max-w-[380px] rounded-2xl border border-line bg-card p-3.5 shadow-[0_12px_32px_rgb(0_0_0/0.06)]">
        <div className="flex items-center justify-between gap-3 border-b border-line pb-3">
          <div className="flex items-center gap-2.5">
            <span
              className="flex h-8 w-8 items-center justify-center rounded-full bg-ink text-[11px] font-semibold text-bg"
              aria-hidden="true"
            >
              L
            </span>
            <span>
              <span className="block text-[13px] font-semibold leading-tight tracking-tight">
                {p.agent}
              </span>
              <span className="mt-1 flex items-center gap-1.5 text-[11px] leading-none text-muted">
                <span className="status-dot !h-1.5 !w-1.5" aria-hidden="true" />
                {p.online}
              </span>
            </span>
          </div>
          <span className="rounded-full border border-line px-2 py-1 font-mono text-[10px] font-medium leading-none text-muted">
            ID | EN
          </span>
        </div>

        <div className="flex min-h-[188px] flex-col justify-between gap-3 pt-3.5">
          <div
            className="flex flex-col gap-2.5"
            aria-live={interactive ? "polite" : undefined}
          >
            <div className="flex justify-end">
              <p className="max-w-[86%] rounded-2xl rounded-br-md bg-ink px-3.5 py-2.5 text-[13px] leading-snug text-bg">
                {prompt}
              </p>
            </div>
            <div className="flex items-start gap-2">
              <span
                className="mt-0.5 flex h-6 w-6 flex-none items-center justify-center rounded-full border border-line bg-bg-soft text-[9px] font-semibold"
                aria-hidden="true"
              >
                L
              </span>
              <div className="max-w-[86%]">
                <p className="rounded-2xl rounded-tl-md border border-line bg-bg-soft px-3.5 py-2.5 text-[13px] leading-snug text-ink">
                  {reply}
                </p>
                <span className="mt-1.5 inline-flex items-center gap-1.5 rounded-full border border-line bg-card px-2.5 py-1 text-[11px] font-medium leading-none text-muted">
                  <CheckCircle2 size={12} strokeWidth={1.75} aria-hidden="true" />
                  {status}
                </span>
              </div>
            </div>
          </div>

          {interactive ? (
            <div className="flex flex-wrap gap-2">
              {quickButton("order", p.quickOrder)}
              {quickButton("language", p.quickLanguage)}
            </div>
          ) : null}
        </div>
      </div>

      <div className="flex w-full max-w-[420px] items-center gap-2.5 rounded-xl border border-line bg-card px-3 py-2.5">
        <Terminal size={13} strokeWidth={1.75} className="shrink-0 text-muted" aria-hidden="true" />
        <code className="whitespace-pre-wrap break-words font-mono text-[10.5px] leading-relaxed text-muted sm:text-[11px]">
          {p.snippet}
        </code>
      </div>
    </div>
  );
}

function formatTime(totalSeconds: number) {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}

function LofiPreview({ lang, interactive = false, className = "" }: PreviewProps) {
  const p = copy[lang].previews.lofi;
  const [source, setSource] = useState<"radio" | "audius">("radio");
  const [playing, setPlaying] = useState(() => {
    if (!interactive) return true;
    if (typeof window === "undefined") return false;
    return !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  });
  const [elapsed, setElapsed] = useState(84);
  const total = 228;

  useEffect(() => {
    if (!interactive || !playing) return;
    const timer = window.setInterval(() => {
      setElapsed((value) => (value + 1) % total);
    }, 1000);
    return () => window.clearInterval(timer);
  }, [interactive, playing, total]);

  const isLive = source === "radio";
  const title = isLive ? p.radioTitle : p.audiusTitle;
  const artist = isLive ? p.radioArtist : p.audiusArtist;
  const progress = Math.min(100, (elapsed / total) * 100);

  const sourceOption = (id: "radio" | "audius", label: string) => {
    const activeClass = source === id ? "bg-card text-ink shadow-sm" : "text-muted hover:text-ink";
    const classes = `min-h-11 rounded-full px-3 text-[11.5px] font-medium ${activeClass} ${MOTION}`;
    if (interactive) {
      return (
        <button
          key={id}
          type="button"
          aria-pressed={source === id}
          onClick={() => setSource(id)}
          className={classes}
        >
          {label}
        </button>
      );
    }
    return (
      <span key={id} aria-hidden="true" className={classes}>
        {label}
      </span>
    );
  };

  return (
    <div
      className={`mx-auto w-full max-w-[420px] rounded-2xl border border-line bg-card p-4 shadow-[0_12px_32px_rgb(0_0_0/0.06)] sm:p-5 ${className}`}
    >
      <div className="flex items-start gap-4">
        <div
          className={`lofi-art relative h-[84px] w-[84px] shrink-0 overflow-hidden rounded-2xl border border-white/10 ${playing ? "" : "saturate-[0.65]"}`}
          aria-hidden="true"
        />
        <div className="min-w-0 flex-1 pt-0.5">
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-bg-soft px-2.5 py-1 text-[10px] font-semibold uppercase leading-none tracking-[0.08em] text-muted">
              {isLive ? (
                <span className="status-dot !h-1.5 !w-1.5 !bg-accent" aria-hidden="true" />
              ) : null}
              {isLive ? p.live : "AUDIUS"}
            </span>
            <div
              className={`flex h-4 items-end gap-[3px] ${playing ? "" : "eq-paused"}`}
              aria-hidden="true"
            >
              <span className="eq-bar h-4 w-[3px] rounded-full bg-accent" />
              <span className="eq-bar h-4 w-[3px] rounded-full bg-accent" />
              <span className="eq-bar h-4 w-[3px] rounded-full bg-accent" />
            </div>
          </div>
          <p className="mt-3 truncate text-[15px] font-semibold leading-tight tracking-tight">
            {title}
          </p>
          <p className="mt-1 truncate text-[12px] text-muted">{artist}</p>
        </div>
      </div>

      <div className="mt-4">
        <div className="h-1 overflow-hidden rounded-full bg-ink/10">
          <div
            className="h-full rounded-full bg-accent"
            style={{ width: `${progress}%` }}
          />
        </div>
        <div className="mt-2 flex items-center justify-between text-[11px] leading-none tabular-nums text-muted">
          <span>{formatTime(elapsed)}</span>
          <span>{formatTime(total)}</span>
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between gap-3">
        {interactive ? (
          <button
            type="button"
            onClick={() => setPlaying((value) => !value)}
            aria-label={playing ? p.pause : p.play}
            className={`flex h-11 w-11 flex-none items-center justify-center rounded-full bg-ink text-bg hover:opacity-90 ${MOTION}`}
          >
            {playing ? (
              <Pause size={17} strokeWidth={1.75} aria-hidden="true" />
            ) : (
              <Play size={17} strokeWidth={1.75} className="translate-x-px" aria-hidden="true" />
            )}
          </button>
        ) : (
          <span
            aria-hidden="true"
            className="flex h-11 w-11 flex-none items-center justify-center rounded-full bg-ink text-bg"
          >
            <Pause size={17} strokeWidth={1.75} />
          </span>
        )}

        <div
          className="flex items-center rounded-full border border-line bg-bg-soft p-1"
          role={interactive ? "group" : undefined}
          aria-label={interactive ? p.sourceLabel : undefined}
        >
          {sourceOption("audius", p.audius)}
          {sourceOption("radio", p.radio)}
        </div>
      </div>
    </div>
  );
}

function BacklogPreview({ lang }: { lang: Lang }) {
  const p = copy[lang].previews.backlog;

  return (
    <div className="mx-auto w-full max-w-[344px]">
      <div className="rounded-2xl border border-line bg-card p-3.5 shadow-[0_12px_32px_rgb(0_0_0/0.06)] sm:p-4">
        <div className="flex gap-3.5">
          <div
            className="backlog-cover relative flex h-[96px] w-[74px] shrink-0 items-center justify-center overflow-hidden rounded-xl border border-white/10 text-white"
            aria-hidden="true"
          >
            <Gamepad2 size={26} strokeWidth={1.75} />
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0">
                <p className="truncate text-[15px] font-semibold leading-tight tracking-tight">
                  {p.title}
                </p>
                <p className="mt-1 text-[11.5px] leading-none text-muted">{p.store}</p>
              </div>
              <span className="shrink-0 rounded-lg bg-ink px-2 py-1 text-[12px] font-semibold leading-none tabular-nums text-bg">
                {p.discount}
              </span>
            </div>

            <div className="mt-3 flex items-center gap-1" role="img" aria-label={p.ratingLabel}>
              {[0, 1, 2, 3, 4].map((index) => (
                <Star
                  key={index}
                  size={13}
                  strokeWidth={1.75}
                  aria-hidden="true"
                  className={index < 4 ? "fill-ink text-ink" : "text-muted/50"}
                />
              ))}
              <span className="ml-1 text-[11.5px] font-medium leading-none tabular-nums text-muted">
                {p.rating}
              </span>
            </div>

            <div className="mt-2.5 flex items-baseline gap-2">
              <span className="text-[19px] font-semibold leading-none tracking-tight tabular-nums">
                {p.price}
              </span>
              <span className="text-[12px] leading-none tabular-nums text-muted line-through decoration-muted/60">
                {p.oldPrice}
              </span>
            </div>
          </div>
        </div>

        <div className="mt-3.5 flex items-center justify-between gap-3 border-t border-line pt-3">
          <span className="text-[11.5px] font-medium leading-none text-muted">{p.status}</span>
          <span className="text-[11.5px] font-medium leading-none tabular-nums text-ink">
            {p.progress}
          </span>
        </div>
      </div>
    </div>
  );
}

function FlowboardPreview({ lang }: { lang: Lang }) {
  const p = copy[lang].previews.flowboard;

  return (
    <div className="mx-auto w-full max-w-[380px] rounded-2xl border border-line bg-card p-3.5 shadow-[0_12px_32px_rgb(0_0_0/0.06)] sm:p-4">
      <div className="flex items-center justify-between gap-2.5">
        <div className="min-w-0 flex-1">
          <p className="truncate text-[12.5px] font-semibold leading-tight tracking-tight">
            {p.board}
          </p>
          <p className="mt-1 text-[10.5px] leading-none text-muted">{p.workspace}</p>
        </div>
        <span className="inline-flex flex-none items-center gap-1.5 rounded-full border border-line bg-bg-soft px-2 py-1 text-[9.5px] font-medium leading-none text-muted">
          <span className="status-dot !h-1.5 !w-1.5" aria-hidden="true" />
          {p.presence}
        </span>
      </div>

      <div className="mt-3 grid grid-cols-3 gap-2">
        {p.columns.map((column, index) => (
          <div
            key={column}
            className={`min-w-0 rounded-xl border border-line bg-bg-soft p-2 ${
              index === 1 ? "ring-1 ring-accent/20" : ""
            }`}
          >
            <div className="flex items-center justify-between gap-1">
              <span className="truncate text-[9px] font-semibold uppercase leading-none tracking-[0.05em] text-muted">
                {column}
              </span>
              <span className="flex-none text-[9.5px] leading-none tabular-nums text-muted">
                {p.counts[index]}
              </span>
            </div>
            <div
              className={`mt-2 rounded-lg border bg-card p-2 shadow-sm ${
                index === 1 ? "border-accent/40" : "border-line"
              }`}
            >
              <p className="text-[11px] font-medium leading-snug text-ink text-pretty">
                {p.cards[index]}
              </p>
              <span
                className={`mt-2 inline-flex items-center gap-1 rounded-full px-1.5 py-0.5 text-[9px] font-medium leading-none ${
                  index === 2 ? "bg-accent-soft text-accent" : "bg-bg-soft text-muted"
                }`}
              >
                {index === 2 ? (
                  <Check size={9} strokeWidth={2} aria-hidden="true" />
                ) : (
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${
                      index === 1 ? "bg-accent" : "bg-muted/50"
                    }`}
                    aria-hidden="true"
                  />
                )}
                {p.tags[index]}
              </span>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-3 flex justify-center">
        <span className="inline-flex max-w-full items-center gap-2 rounded-full bg-ink px-3 py-2 text-[10.5px] font-medium leading-none text-bg">
          <span className="status-dot !h-1.5 !w-1.5" aria-hidden="true" />
          <span className="truncate">{p.moved}</span>
        </span>
      </div>
    </div>
  );
}

function DataCleanPreview({ lang }: { lang: Lang }) {
  const p = copy[lang].previews.dataclean;

  return (
    <div className="mx-auto w-full max-w-[360px] rounded-2xl border border-line bg-card p-4 shadow-[0_12px_32px_rgb(0_0_0/0.06)]">
      <div className="flex items-center justify-between gap-2">
        <span className="truncate font-mono text-[11px] leading-none text-ink">{p.file}</span>
        <span className="flex-none rounded-full border border-line bg-bg-soft px-2 py-1 font-mono text-[9px] uppercase leading-none tracking-[0.05em] text-muted">
          {p.fileType}
        </span>
      </div>

      <div className="mt-4 flex items-baseline justify-between gap-3">
        <span className="text-[11.5px] font-medium leading-none text-muted">{p.scoreLabel}</span>
        <span className="flex items-baseline gap-1.5 leading-none tabular-nums">
          <span className="text-[12px] text-muted">{p.before}</span>
          <span className="text-[11px] text-muted/60" aria-hidden="true">
            →
          </span>
          <span className="text-[16px] font-semibold tracking-tight text-ink">{p.after}</span>
        </span>
      </div>

      <div className="mt-2.5 space-y-2">
        <div>
          <div className="flex items-center justify-between text-[10px] leading-none text-muted">
            <span>{p.beforeLabel}</span>
            <span className="tabular-nums">{p.before}</span>
          </div>
          <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-ink/10">
            <div
              className="h-full rounded-full bg-muted/45"
              style={{ width: `${p.before}%` }}
            />
          </div>
        </div>
        <div>
          <div className="flex items-center justify-between text-[10px] leading-none">
            <span className="font-medium text-ink">{p.afterLabel}</span>
            <span className="font-semibold tabular-nums text-accent">{p.after}</span>
          </div>
          <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-ink/10">
            <div className="h-full rounded-full bg-accent" style={{ width: `${p.after}%` }} />
          </div>
        </div>
      </div>

      <ul className="mt-3.5 space-y-1.5 border-t border-line pt-3">
        {p.rules.map((rule) => (
          <li key={rule} className="flex items-start gap-2 text-[11.5px] leading-snug text-ink">
            <CheckCircle2
              size={13}
              strokeWidth={1.75}
              className="mt-px flex-none text-accent"
              aria-hidden="true"
            />
            {rule}
          </li>
        ))}
      </ul>
    </div>
  );
}

function ScrapeFlowPreview({ lang }: { lang: Lang }) {
  const p = copy[lang].previews.scrapeflow;
  const maxBar = Math.max(...p.bars.map((bar) => bar.value));

  return (
    <div className="mx-auto w-full max-w-[380px] rounded-2xl border border-line bg-card p-3.5 shadow-[0_12px_32px_rgb(0_0_0/0.06)] sm:p-4">
      <div className="flex items-center justify-between gap-2">
        <span className="flex min-w-0 items-center gap-2 font-mono text-[10.5px] leading-none text-muted">
          <span className="h-1.5 w-1.5 flex-none rounded-full bg-accent" aria-hidden="true" />
          <span className="truncate">{p.source}</span>
        </span>
        <span className="flex-none rounded-full border border-line bg-bg-soft px-2 py-1 text-[9.5px] font-medium leading-none text-muted">
          {p.pages}
        </span>
      </div>

      <div className="mt-3.5 grid grid-cols-3 gap-2">
        {p.kpis.map((kpi) => (
          <div
            key={kpi.label}
            className="flex min-h-[54px] min-w-0 flex-col justify-between gap-1.5 rounded-xl border border-line bg-bg-soft px-2.5 py-2"
          >
            <span className="text-[9.5px] leading-tight text-muted">{kpi.label}</span>
            <span className="text-[14px] font-semibold leading-none tracking-tight tabular-nums text-ink">
              {kpi.value}
            </span>
          </div>
        ))}
      </div>

      <div className="mt-3.5 border-t border-line pt-3">
        <div className="flex items-center justify-between gap-2">
          <span className="text-[9.5px] font-semibold uppercase leading-none tracking-[0.06em] text-muted">
            {p.chartLabel}
          </span>
          <span className="font-mono text-[9.5px] leading-none text-muted">1-5</span>
        </div>
        <div className="mt-2 flex h-[58px] items-stretch gap-1.5" aria-hidden="true">
          {p.bars.map((bar) => (
            <div
              key={bar.label}
              className="flex h-full min-w-0 flex-1 flex-col items-center justify-end gap-1"
            >
              <div
                className={`w-full rounded-t-[3px] ${
                  bar.value === maxBar ? "bg-accent" : "bg-accent/25"
                }`}
                style={{ height: `${Math.max(14, (bar.value / maxBar) * 76)}%` }}
              />
              <span className="text-[9px] leading-none tabular-nums text-muted">{bar.label}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-3 flex items-center justify-between gap-2 border-t border-line pt-2.5 text-[10px] leading-none">
        <span className="text-muted">{p.exportLabel}</span>
        <span className="font-medium text-ink">{p.exports}</span>
      </div>
    </div>
  );
}

function StockPulsePreview({ lang }: { lang: Lang }) {
  const p = copy[lang].previews.stockpulse;

  return (
    <div className="mx-auto w-full max-w-[400px] overflow-hidden rounded-2xl border border-line bg-card shadow-[0_12px_32px_rgb(0_0_0/0.06)]">
      <div className="flex items-center justify-between gap-2 border-b border-line bg-bg-soft px-3.5 py-2.5">
        <span className="flex min-w-0 items-center gap-2">
          <span className="flex-none rounded-md bg-accent-soft px-1.5 py-1 font-mono text-[9px] font-semibold leading-none text-accent">
            {p.method}
          </span>
          <span className="truncate font-mono text-[10.5px] leading-none text-ink">
            {p.endpoint}
          </span>
        </span>
        <span className="inline-flex flex-none items-center gap-1.5 font-mono text-[9.5px] leading-none text-muted">
          <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
          {p.status}
        </span>
      </div>

      <pre className="overflow-x-auto px-3.5 py-3 font-mono text-[10.5px] leading-relaxed text-muted sm:text-[11px]">
        {p.lines.map((line) => {
          const split = line.indexOf(": ");
          return (
            <span key={line} className="block">
              {split === -1 ? (
                line
              ) : (
                <>
                  {line.slice(0, split)}:{" "}
                  <span className="font-semibold text-ink">{line.slice(split + 2)}</span>
                </>
              )}
            </span>
          );
        })}
      </pre>

      <div className="flex items-center justify-between gap-2 border-t border-line px-3.5 py-2.5 text-[10px] leading-none">
        <span className="truncate text-muted">{p.footer}</span>
        <span className="flex-none font-mono text-[9.5px] leading-none text-muted">{p.auth}</span>
      </div>
    </div>
  );
}

export function ProjectPreview({
  id,
  lang,
  interactive = false,
  className = "",
}: {
  id: Project["id"];
  lang: Lang;
  interactive?: boolean;
  className?: string;
}) {
  switch (id) {
    case "lobi":
      return <LobiPreview lang={lang} interactive={interactive} className={className} />;
    case "flowboard":
      return <FlowboardPreview lang={lang} />;
    case "dataclean":
      return <DataCleanPreview lang={lang} />;
    case "scrapeflow":
      return <ScrapeFlowPreview lang={lang} />;
    case "stockpulse":
      return <StockPulsePreview lang={lang} />;
    case "lofi":
      return <LofiPreview lang={lang} interactive={interactive} className={className} />;
    case "backlog":
      return <BacklogPreview lang={lang} />;
  }
}
