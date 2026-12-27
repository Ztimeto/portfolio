"use client";

import { useEffect, useRef } from "react";
import { ArrowUpRight, Check, ExternalLink, X } from "lucide-react";
import { copy, type Lang, type Project } from "@/data/portfolio";
import { GitHubIcon } from "@/components/brand-icons";
import { ProjectPreview } from "@/components/project-previews";

const MOTION =
  "transition-[transform,opacity,background-color,border-color] duration-200 ease-out active:scale-[0.98]";

const FOCUSABLE =
  'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

interface ProjectDialogProps {
  project: Project;
  lang: Lang;
  onClose: () => void;
}

export function ProjectDialog({ project, lang, onClose }: ProjectDialogProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const t = copy[lang];
  const d = t.dialog;
  const category = t.work.filters[project.category];
  const interactivePreview = project.id === "lobi" || project.id === "lofi";

  useEffect(() => {
    const previouslyFocused =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    const previousPadding = document.body.style.paddingRight;
    const container = containerRef.current;
    const parent = container?.parentElement;
    const background = parent
      ? Array.from(parent.children).filter(
          (element): element is HTMLElement =>
            element instanceof HTMLElement && element !== container,
        )
      : [];

    background.forEach((element) => {
      element.inert = true;
    });
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key !== "Tab") return;

      const panel = panelRef.current;
      if (!panel) return;

      const items = Array.from(panel.querySelectorAll<HTMLElement>(FOCUSABLE)).filter(
        (item) => item.getClientRects().length > 0,
      );

      if (items.length === 0) {
        event.preventDefault();
        panel.focus();
        return;
      }

      const first = items[0];
      const last = items[items.length - 1];
      const current = document.activeElement;

      if (event.shiftKey) {
        if (current === first || !panel.contains(current)) {
          event.preventDefault();
          last.focus();
        }
      } else if (current === last || !panel.contains(current)) {
        event.preventDefault();
        first.focus();
      }
    }

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
      document.body.style.paddingRight = previousPadding;
      background.forEach((element) => {
        element.inert = false;
      });
      previouslyFocused?.focus({ preventScroll: true });
    };
  }, [onClose]);

  const narrative = [
    { label: d.problem, body: project.problem[lang] },
    { label: d.solution, body: project.solution[lang] },
    { label: d.result, body: project.result[lang] },
  ];

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-50 flex items-end justify-center sm:items-center sm:p-6"
    >
      <div
        className="sheet-scrim absolute inset-0 bg-scrim"
        aria-hidden="true"
        onMouseDown={onClose}
      />

      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-dialog-title"
        aria-describedby="project-dialog-summary"
        tabIndex={-1}
        className="sheet-panel relative flex max-h-[92dvh] w-full flex-col overflow-hidden rounded-t-[28px] border border-black/[0.08] bg-card shadow-sheet outline-none sm:max-h-[88dvh] sm:max-w-[780px] sm:rounded-3xl dark:border-white/[0.1]"
      >
        <header className="flex flex-none items-center justify-between gap-4 border-b border-line px-5 py-3 sm:px-7">
          <div className="flex min-w-0 flex-wrap items-center gap-2">
            <span className="truncate rounded-full border border-line bg-bg-soft px-3 py-1.5 text-[12px] font-medium leading-none text-muted">
              {category}
            </span>
            {project.featured ? (
              <span className="flex-none rounded-full bg-accent-soft px-3 py-1.5 text-[12px] font-medium leading-none text-ink">
                {t.work.featured}
              </span>
            ) : null}
            <span className="flex-none rounded-full border border-line bg-card px-3 py-1.5 text-[12px] font-medium leading-none text-ink">
              {project.status[lang]}
            </span>
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label={d.close}
            className={`flex h-11 w-11 flex-none items-center justify-center rounded-full border border-line bg-bg-soft text-ink hover:bg-card dark:hover:bg-white/[0.06] ${MOTION}`}
          >
            <X size={18} strokeWidth={1.75} aria-hidden="true" />
          </button>
        </header>

        <div className="sheet-body overflow-y-auto overscroll-contain px-5 pt-6 pb-[calc(1.75rem+env(safe-area-inset-bottom))] sm:px-7 sm:pt-7 sm:pb-9">
          <h2
            id="project-dialog-title"
            className="pr-2 text-3xl font-semibold leading-[1.08] tracking-tight text-balance sm:text-4xl"
          >
            {project.title}
          </h2>
          <p
            id="project-dialog-summary"
            className="mt-3 max-w-[64ch] text-[16px] leading-relaxed text-muted sm:text-[17px]"
          >
            {project.summary[lang]}
          </p>
          <p className="mt-2 text-[13px] leading-relaxed text-muted">
            {project.context[lang]}
          </p>

          <ul className="mt-5 flex flex-wrap gap-2" aria-label={d.highlights}>
            {project.metrics[lang].map((metric) => (
              <li
                key={metric}
                className="rounded-full border border-line bg-bg-soft px-3 py-1.5 text-[12.5px] font-medium leading-none tabular-nums text-ink"
              >
                {metric}
              </li>
            ))}
          </ul>

          <div className="mt-6 rounded-2xl border border-line bg-bg-soft p-4 sm:p-6">
            {interactivePreview ? (
              <div
                role="group"
                aria-label={
                  project.id === "lobi"
                    ? t.previews.lobi.conversationLabel
                    : t.previews.lofi.playerLabel
                }
              >
                <ProjectPreview id={project.id} lang={lang} interactive />
              </div>
            ) : (
              <div aria-hidden="true">
                <ProjectPreview id={project.id} lang={lang} />
              </div>
            )}
          </div>

          <dl className="mt-7 border-t border-line">
            {narrative.map((item) => (
              <div
                key={item.label}
                className="grid gap-2 border-b border-line py-5 sm:grid-cols-[118px_1fr] sm:gap-6"
              >
                <dt className="text-[12px] font-semibold uppercase tracking-[0.08em] text-muted">
                  {item.label}
                </dt>
                <dd className="text-[15.5px] leading-relaxed text-ink text-pretty">
                  {item.body}
                </dd>
              </div>
            ))}
          </dl>

          <div className="mt-7">
            <h3 className="text-[13px] font-semibold tracking-tight text-ink">
              {d.features}
            </h3>
            <ul className="mt-4 grid gap-x-6 gap-y-3 sm:grid-cols-2">
              {project.features[lang].map((feature) => (
                <li key={feature} className="flex items-start gap-2.5 text-[14.5px] leading-snug">
                  <Check
                    size={16}
                    strokeWidth={1.75}
                    className="mt-0.5 flex-none text-muted"
                    aria-hidden="true"
                  />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-7">
            <h3 className="text-[13px] font-semibold tracking-tight text-ink">{d.stack}</h3>
            <ul className="mt-3 flex flex-wrap gap-2">
              {project.tech.map((item) => (
                <li
                  key={item}
                  className="rounded-full border border-line bg-bg-soft px-3 py-1.5 text-[12.5px] font-medium leading-none text-ink"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {project.demoUrl || project.sourceUrl ? (
            <div className="mt-8 flex flex-col gap-3 border-t border-line pt-6 sm:flex-row sm:items-center">
              {project.demoUrl ? (
                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-accent px-6 text-[15px] font-medium text-accent-ink hover:bg-accent-hover sm:w-auto ${MOTION}`}
                >
                  {d.liveDemo}
                  <ArrowUpRight size={17} strokeWidth={1.75} aria-hidden="true" />
                </a>
              ) : null}
              {project.sourceUrl ? (
                <a
                  href={project.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full border border-black/[0.08] bg-card px-6 text-[15px] font-medium text-ink hover:border-black/[0.14] hover:bg-bg-soft sm:w-auto dark:border-white/[0.1] dark:hover:border-white/[0.16] dark:hover:bg-white/[0.04] ${MOTION}`}
                >
                  <GitHubIcon className="h-[17px] w-[17px]" />
                  {d.sourceCode}
                  <ExternalLink size={14} strokeWidth={1.75} className="text-muted" aria-hidden="true" />
                </a>
              ) : null}
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}
