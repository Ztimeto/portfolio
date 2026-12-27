"use client";

import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
} from "react";
import {
  ArrowDown,
  ArrowUp,
  ArrowUpRight,
  BrainCircuit,
  ExternalLink,
  LayoutTemplate,
  Moon,
  Sun,
  Workflow,
} from "lucide-react";
import {
  STORAGE_KEYS,
  copy,
  filters,
  profile,
  projects,
  type Copy,
  type Filter,
  type Lang,
  type Project,
} from "@/data/portfolio";
import { GitHubIcon, LinkedInIcon } from "@/components/brand-icons";
import { CopyEmailButton } from "@/components/copy-email-button";
import { ProjectDialog } from "@/components/project-dialog";
import { ProjectPreview } from "@/components/project-previews";

type SectionId = "work" | "capabilities" | "contact";
type Theme = "light" | "dark";

const MOTION =
  "transition-[transform,opacity,background-color,border-color] duration-200 ease-out active:scale-[0.98]";

const SECTION_IDS: SectionId[] = ["work", "capabilities", "contact"];
const CAPABILITY_ICONS = [LayoutTemplate, BrainCircuit, Workflow] as const;

const CARD_SPAN: Record<Project["id"], string> = {
  lobi: "md:col-span-12",
  flowboard: "md:col-span-7",
  dataclean: "md:col-span-5",
  scrapeflow: "md:col-span-5",
  stockpulse: "md:col-span-7",
  lofi: "md:col-span-7",
  backlog: "md:col-span-5",
};

function cardSpan(project: Project, filter: Filter, visible: Project[]) {
  if (filter === "all") return CARD_SPAN[project.id];
  if (project.featured) return "md:col-span-12";
  const regular = visible.filter((item) => !item.featured);
  const isLast = regular[regular.length - 1]?.id === project.id;
  return regular.length % 2 === 1 && isLast ? "md:col-span-12" : "md:col-span-6";
}

function readStorage(key: string) {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

function writeStorage(key: string, value: string) {
  try {
    window.localStorage.setItem(key, value);
  } catch {
    // Penyimpanan bisa diblokir di mode privat; halaman tetap berjalan.
  }
}

interface ProjectCardProps {
  project: Project;
  lang: Lang;
  t: Copy;
  onOpen: (id: Project["id"]) => void;
  className?: string;
  style?: CSSProperties;
}

function CardMeta({
  project,
  lang,
  t,
}: {
  project: Project;
  lang: Lang;
  t: Copy;
}) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="inline-flex min-h-7 items-center rounded-full border border-line bg-bg-soft px-3 text-[12px] font-medium leading-none text-muted">
        {t.work.filters[project.category]}
      </span>
      {project.featured ? (
        <span className="inline-flex min-h-7 items-center gap-1.5 rounded-full bg-accent-soft px-3 text-[12px] font-medium leading-none text-ink">
          <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
          {t.work.featured}
        </span>
      ) : null}
      <span className="inline-flex min-h-7 items-center rounded-full border border-line bg-card px-3 text-[12px] font-medium leading-none text-ink">
        {project.status[lang]}
      </span>
    </div>
  );
}

function MetricChips({ project, lang }: { project: Project; lang: Lang }) {
  return (
    <ul className="mt-5 flex flex-wrap gap-2">
      {project.metrics[lang].map((metric) => (
        <li
          key={metric}
          className="rounded-full border border-line bg-bg-soft px-2.5 py-1.5 text-[12px] font-medium leading-none tabular-nums text-ink"
        >
          {metric}
        </li>
      ))}
    </ul>
  );
}

function CardCta({ t, className = "" }: { t: Copy; className?: string }) {
  return (
    <div className={`flex items-center gap-2.5 ${className}`}>
      <span className="text-[14px] font-medium underline decoration-transparent underline-offset-4 transition-[text-decoration-color] duration-200 group-hover:decoration-current">
        {t.work.open}
      </span>
      <span
        className="flex h-8 w-8 items-center justify-center rounded-full border border-line bg-bg-soft transition-transform duration-200 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
        aria-hidden="true"
      >
        <ArrowUpRight size={15} strokeWidth={1.75} />
      </span>
    </div>
  );
}

function CardLinks({ project, t }: { project: Project; t: Copy }) {
  const demo = project.demoUrl?.trim();
  const source = project.sourceUrl?.trim();
  if (!demo && !source) return null;

  const linkClass = `pointer-events-auto inline-flex h-11 w-11 items-center justify-center rounded-full border border-line bg-card text-ink hover:border-line-strong hover:bg-bg-soft ${MOTION}`;

  return (
    <div className="pointer-events-auto relative z-30 flex flex-none items-center gap-1.5">
      {demo ? (
        <a
          href={demo}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${t.dialog.liveDemo}: ${project.title}`}
          title={t.dialog.liveDemo}
          className={linkClass}
        >
          <ExternalLink size={16} strokeWidth={1.75} aria-hidden="true" />
        </a>
      ) : null}
      {source ? (
        <a
          href={source}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${t.dialog.sourceCode}: ${project.title}`}
          title={t.dialog.sourceCode}
          className={linkClass}
        >
          <GitHubIcon className="h-4 w-4" />
        </a>
      ) : null}
    </div>
  );
}

function ProjectCard({ project, lang, t, onOpen, className = "", style }: ProjectCardProps) {
  const isWide = project.id === "lobi";
  const isFeatured = project.featured;

  const headline = (
    <h3
      className={`mt-5 font-semibold tracking-tight text-balance ${
        isFeatured
          ? "text-[2.1rem] leading-[1.05] sm:text-4xl lg:text-[2.75rem]"
          : "text-2xl leading-tight sm:text-[1.75rem]"
      }`}
    >
      {project.title}
    </h3>
  );

  return (
    <article
      style={style}
      className={`card-enter group relative h-full rounded-3xl border border-black/[0.06] bg-card shadow-card transition-[transform,opacity,background-color,border-color,box-shadow] duration-200 ease-out hover:-translate-y-0.5 hover:border-black/[0.1] hover:shadow-card-hover active:scale-[0.995] dark:border-white/[0.08] dark:hover:border-white/[0.14] ${className}`}
    >
      <button
        type="button"
        onClick={() => onOpen(project.id)}
        aria-haspopup="dialog"
        aria-label={`${t.work.open}: ${project.title}`}
        className="absolute inset-0 z-20 cursor-pointer rounded-3xl"
      />

      <div className="pointer-events-none flex h-full select-none flex-col overflow-hidden rounded-3xl">
        {isWide ? (
          <div className="grid flex-1 grid-cols-1 lg:grid-cols-12">
            <div className="flex flex-col p-6 sm:p-8 lg:col-span-5 lg:p-8 xl:p-10">
              <CardMeta project={project} lang={lang} t={t} />
              {headline}
              <p className="mt-4 max-w-[48ch] text-[15.5px] leading-relaxed text-muted text-pretty">
                {project.summary[lang]}
              </p>

              {isFeatured ? (
                <ul
                  aria-label={t.dialog.highlights}
                  className="mt-6 grid grid-cols-3 divide-x divide-line border-y border-line"
                >
                  {project.metrics[lang].map((metric) => (
                    <li
                      key={metric}
                      className="px-2 py-3.5 text-[12px] font-semibold leading-tight tracking-tight tabular-nums first:pl-0 last:pr-0 sm:px-3 sm:text-[13px]"
                    >
                      {metric}
                    </li>
                  ))}
                </ul>
              ) : (
                <MetricChips project={project} lang={lang} />
              )}

              {/* Garis bawah CTA mengikuti lebar konten kolom kiri. */}
              <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-8">
                <CardCta t={t} />
                <CardLinks project={project} t={t} />
              </div>
            </div>

            <div className="flex items-center justify-center border-t border-line bg-bg-soft p-5 sm:p-8 lg:col-span-7 lg:border-t-0 lg:border-l lg:p-8 xl:p-10">
              <div aria-hidden="true" className="flex w-full justify-center">
                <ProjectPreview id={project.id} lang={lang} />
              </div>
            </div>
          </div>
        ) : (
          <div className="flex flex-1 flex-col">
            <div className="p-6 sm:p-7">
              <CardMeta project={project} lang={lang} t={t} />
              {headline}
              <p className="mt-3 max-w-[62ch] text-[15px] leading-relaxed text-muted text-pretty">
                {project.summary[lang]}
              </p>
              <MetricChips project={project} lang={lang} />
              <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
                <CardCta t={t} />
                <CardLinks project={project} t={t} />
              </div>
            </div>

            <div className="mt-auto flex flex-1 items-center justify-center border-t border-line bg-bg-soft p-5 sm:p-7">
              <div aria-hidden="true" className="flex w-full justify-center">
                <ProjectPreview id={project.id} lang={lang} />
              </div>
            </div>
          </div>
        )}
      </div>
    </article>
  );
}

export function Portfolio({ initialLang = "id" }: { initialLang?: Lang }) {
  const [prefs, setPrefs] = useState<{ lang: Lang; theme: Theme; ready: boolean }>({
    lang: initialLang,
    theme: "light",
    ready: false,
  });
  const [filter, setFilter] = useState<Filter>("all");
  const [selectedId, setSelectedId] = useState<Project["id"] | null>(null);
  const [nav, setNav] = useState<{ visible: boolean; active: SectionId | null }>({
    visible: false,
    active: null,
  });
  const frame = useRef(0);
  const pushedHistory = useRef(false);

  const { lang, theme, ready } = prefs;
  const t = copy[lang];

  useEffect(() => {
    const storedLang = readStorage(STORAGE_KEYS.language);
    const nextLang: Lang =
      storedLang === "en" || storedLang === "id" ? storedLang : initialLang;
    const storedTheme = readStorage(STORAGE_KEYS.theme);
    const systemDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const nextTheme: Theme =
      storedTheme === "dark" || storedTheme === "light"
        ? storedTheme
        : systemDark
          ? "dark"
          : "light";

    document.documentElement.classList.toggle("dark", nextTheme === "dark");
    document.documentElement.style.colorScheme = nextTheme;

    // Preferensi dibaca setelah hydration supaya markup server dan klien tetap sama.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setPrefs({ lang: nextLang, theme: nextTheme, ready: true });
  }, [initialLang]);

  useEffect(() => {
    if (!ready) return;

    const root = document.documentElement;
    root.lang = lang;
    root.classList.toggle("dark", theme === "dark");
    root.style.colorScheme = theme;

    const meta = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
    if (meta) meta.content = theme === "dark" ? "#09090B" : "#FAFAFA";

    writeStorage(STORAGE_KEYS.language, lang);
    writeStorage(STORAGE_KEYS.theme, theme);
    document.cookie = `${STORAGE_KEYS.language}=${lang}; path=/; max-age=31536000; samesite=lax`;
  }, [ready, lang, theme]);

  useEffect(() => {
    function compute() {
      frame.current = 0;

      const scrollY = window.scrollY;
      const viewport = window.innerHeight;
      const documentHeight = document.documentElement.scrollHeight;
      const visible = scrollY > 140;
      const probe = scrollY + viewport * 0.42;

      let active: SectionId | null = null;
      for (const id of SECTION_IDS) {
        const element = document.getElementById(id);
        if (!element) continue;
        const top = element.getBoundingClientRect().top + scrollY;
        if (probe >= top) active = id;
      }

      if (scrollY + viewport >= documentHeight - 4) active = "contact";

      setNav((previous) =>
        previous.visible === visible && previous.active === active
          ? previous
          : { visible, active },
      );
    }

    function schedule() {
      if (frame.current === 0) frame.current = window.requestAnimationFrame(compute);
    }

    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);

    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      if (frame.current !== 0) window.cancelAnimationFrame(frame.current);
    };
  }, []);

  useEffect(() => {
    function syncFromUrl() {
      const url = new URL(window.location.href);
      const id = url.searchParams.get("project");
      const match = projects.find((project) => project.id === id);
      if (id && !match) {
        url.searchParams.delete("project");
        window.history.replaceState(window.history.state, "", url);
      }
      if (!match) pushedHistory.current = false;
      setSelectedId(match ? match.id : null);
    }

    syncFromUrl();
    window.addEventListener("popstate", syncFromUrl);
    return () => window.removeEventListener("popstate", syncFromUrl);
  }, []);

  const visibleProjects = useMemo(
    () => (filter === "all" ? projects : projects.filter((project) => project.category === filter)),
    [filter],
  );

  const selected = selectedId
    ? (projects.find((project) => project.id === selectedId) ?? null)
    : null;

  const openProject = useCallback((id: Project["id"]) => {
    const url = new URL(window.location.href);
    url.searchParams.set("project", id);
    window.history.pushState({ project: id }, "", url);
    pushedHistory.current = true;
    setSelectedId(id);
  }, []);

  const closeProject = useCallback(() => {
    if (pushedHistory.current) {
      pushedHistory.current = false;
      window.history.back();
      return;
    }
    const url = new URL(window.location.href);
    if (url.searchParams.has("project")) {
      url.searchParams.delete("project");
      window.history.replaceState(window.history.state, "", url);
    }
    setSelectedId(null);
  }, []);

  const setLanguage = (next: Lang) => setPrefs((previous) => ({ ...previous, lang: next }));
  const toggleTheme = () =>
    setPrefs((previous) => ({
      ...previous,
      theme: previous.theme === "dark" ? "light" : "dark",
    }));

  const navItems: { id: SectionId; label: string; href: string }[] = [
    { id: "work", label: t.nav.work, href: "#work" },
    { id: "capabilities", label: t.nav.capabilities, href: "#capabilities" },
    { id: "contact", label: t.nav.contact, href: "#contact" },
  ];

  const themeLabel = theme === "dark" ? t.nav.switchToLight : t.nav.switchToDark;

  return (
    <div className="relative min-h-screen bg-bg text-ink">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:rounded-full focus:bg-ink focus:px-5 focus:py-3 focus:text-sm focus:font-medium focus:text-bg"
      >
        {t.skipToContent}
      </a>

      <div className="pointer-events-none fixed inset-x-0 top-3 z-40 flex justify-center px-3 sm:top-4">
        <nav
          aria-label={t.nav.primary}
          className="nav-pill pointer-events-auto flex max-w-[calc(100vw-1.5rem)] items-center gap-0.5 rounded-full border border-black/[0.06] p-1 backdrop-blur-md dark:border-white/[0.08]"
        >
          {nav.visible ? (
            navItems.map((item) => {
              const active = nav.active === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  aria-current={active ? "location" : undefined}
                  className={`inline-flex min-h-11 items-center rounded-full px-2 text-[12.5px] font-medium whitespace-nowrap sm:px-3.5 sm:text-[13px] ${MOTION} ${
                    active
                      ? "text-accent"
                      : "text-muted hover:bg-black/[0.04] hover:text-ink dark:hover:bg-white/[0.06]"
                  }`}
                >
                  {item.label}
                </a>
              );
            })
          ) : (
            <a
              href="#top"
              className={`inline-flex min-h-11 items-center gap-2 rounded-full pr-2.5 pl-1.5 text-[13px] font-semibold tracking-tight text-ink hover:bg-black/[0.04] dark:hover:bg-white/[0.06] ${MOTION}`}
            >
              <span
                className="flex h-7 w-7 flex-none items-center justify-center rounded-full bg-ink text-[11px] font-semibold text-bg"
                aria-hidden="true"
              >
                {profile.name.slice(0, 1)}
              </span>
              {profile.name}
            </a>
          )}

          <span className="mx-0.5 hidden h-5 w-px bg-line sm:mx-1 sm:block" aria-hidden="true" />

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={themeLabel}
            title={themeLabel}
            className={`inline-flex h-11 w-11 flex-none items-center justify-center rounded-full text-ink hover:bg-black/[0.04] dark:hover:bg-white/[0.06] ${MOTION}`}
          >
            {theme === "dark" ? (
              <Sun size={17} strokeWidth={1.75} aria-hidden="true" />
            ) : (
              <Moon size={17} strokeWidth={1.75} aria-hidden="true" />
            )}
          </button>

          <div
            role="group"
            aria-label={t.nav.language}
            className="flex flex-none items-center rounded-full bg-black/[0.045] p-0.5 dark:bg-white/[0.06]"
          >
            {(["id", "en"] as const).map((code) => {
              const active = lang === code;
              return (
                <button
                  key={code}
                  type="button"
                  lang={code}
                  onClick={() => setLanguage(code)}
                  aria-pressed={active}
                  className={`inline-flex min-h-11 min-w-11 items-center justify-center rounded-full px-2.5 text-[12px] font-semibold tracking-[0.04em] uppercase ${MOTION} ${
                    active
                      ? "bg-card text-accent shadow-sm"
                      : "text-muted hover:text-ink"
                  }`}
                >
                  {code}
                </button>
              );
            })}
          </div>
        </nav>
      </div>

      <main id="main">
        <section id="top" className="relative overflow-hidden">
          <div className="hero-glow pointer-events-none absolute inset-0" aria-hidden="true" />
          <div className="hero-grid pointer-events-none absolute inset-0" aria-hidden="true" />

          <div className="relative mx-auto flex min-h-[100svh] max-w-6xl flex-col justify-center px-5 pt-24 pb-20 sm:px-6 sm:pt-28 md:pt-32 md:pb-28">
            <div className="rise inline-flex w-fit items-center gap-2.5 rounded-full border border-line bg-card px-3.5 py-2 text-[13px] font-medium leading-none text-ink shadow-[0_1px_2px_rgb(0_0_0/0.03)]">
              <span className="status-dot" aria-hidden="true" />
              {t.hero.badge}
            </div>

            <h1
              className="rise mt-7 max-w-5xl text-5xl leading-[1.05] font-semibold tracking-tight text-balance md:text-7xl"
              style={{ animationDelay: "70ms" }}
            >
              {t.hero.title.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </h1>

            <p
              className="rise mt-7 max-w-[40rem] text-[17px] leading-relaxed text-muted text-pretty sm:text-lg md:text-xl md:leading-relaxed"
              style={{ animationDelay: "140ms" }}
            >
              {t.hero.subtitle}
            </p>

            <div
              className="rise mt-9 flex flex-col gap-3 sm:flex-row sm:items-center"
              style={{ animationDelay: "210ms" }}
            >
              <a
                href="#work"
                className={`inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-accent px-6 text-[15px] font-medium text-accent-ink hover:bg-accent-hover sm:w-auto sm:min-w-[172px] ${MOTION}`}
              >
                {t.hero.viewWork}
                <ArrowDown size={17} strokeWidth={1.75} aria-hidden="true" />
              </a>
              <CopyEmailButton
                labels={t.hero}
                tone="secondary"
                className="w-full sm:w-auto"
              />
            </div>
          </div>
        </section>

        <section id="work" className="scroll-mt-28 py-8 md:py-12">
          <div className="mx-auto max-w-6xl px-5 sm:px-6">
            <div className="flex flex-col gap-7 lg:flex-row lg:items-end lg:justify-between lg:gap-10">
              <div className="max-w-3xl">
                <h2 className="text-3xl leading-[1.1] font-semibold tracking-tight text-balance sm:text-4xl md:text-[3.25rem] md:leading-[1.08]">
                  {t.work.title}
                </h2>
                <p className="mt-4 max-w-[52ch] text-base leading-relaxed text-muted text-pretty sm:text-[17px]">
                  {t.work.subtitle}
                </p>
              </div>

              <div
                role="group"
                aria-label={t.work.filterLabel}
                className="flex w-full flex-none items-center rounded-full border border-line bg-bg-soft p-1.5 lg:w-auto"
              >
                {filters.map((item) => {
                  const active = filter === item;
                  return (
                    <button
                      key={item}
                      type="button"
                      onClick={() => setFilter(item)}
                      aria-pressed={active}
                      className={`min-h-11 flex-1 rounded-full px-2 text-[13px] font-medium whitespace-nowrap lg:flex-none lg:px-4 ${MOTION} ${
                        active
                          ? "bg-card text-accent shadow-sm"
                          : "text-muted hover:text-ink"
                      }`}
                    >
                      {t.work.filters[item]}
                    </button>
                  );
                })}
              </div>
            </div>

            <p className="sr-only" role="status" aria-live="polite">
              {lang === "id"
                ? `${visibleProjects.length} proyek ditampilkan`
                : `${visibleProjects.length} ${visibleProjects.length === 1 ? "project" : "projects"} shown`}
            </p>

            <div className="mt-10 grid grid-cols-1 gap-4 md:mt-12 md:grid-cols-12 md:gap-5">
              {visibleProjects.map((project, index) => (
                <ProjectCard
                  key={`${filter}-${project.id}`}
                  project={project}
                  lang={lang}
                  t={t}
                  onOpen={openProject}
                  className={cardSpan(project, filter, visibleProjects)}
                  style={{ animationDelay: `${index * 55}ms` }}
                />
              ))}
            </div>
          </div>
        </section>

        <section
          id="capabilities"
          className="mt-24 scroll-mt-24 border-y border-line bg-bg-soft py-24 md:mt-32 md:py-32"
        >
          <div className="mx-auto max-w-6xl px-5 sm:px-6">
            <div className="max-w-2xl">
              <h2 className="text-3xl leading-[1.1] font-semibold tracking-tight text-balance sm:text-4xl md:text-[3rem] md:leading-[1.08]">
                {t.capabilities.title}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-muted sm:text-[17px]">
                {t.capabilities.subtitle}
              </p>
            </div>

            <div className="mt-12 grid gap-4 md:grid-cols-3 md:gap-5">
              {t.capabilities.items.map((item, index) => {
                const Icon = CAPABILITY_ICONS[index] ?? LayoutTemplate;
                return (
                  <article
                    key={item.title}
                    className="flex h-full flex-col rounded-3xl border border-black/[0.06] bg-card p-6 shadow-card sm:p-7 dark:border-white/[0.08]"
                  >
                    <span
                      className="flex h-11 w-11 items-center justify-center rounded-2xl border border-line bg-bg-soft text-ink"
                      aria-hidden="true"
                    >
                      <Icon size={20} strokeWidth={1.75} />
                    </span>
                    <h3 className="mt-6 text-[21px] leading-tight font-semibold tracking-tight">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-[15px] leading-relaxed text-muted text-pretty">{item.body}</p>

                    <div className="mt-auto pt-6">
                      <ul className="flex flex-wrap gap-2 border-t border-line pt-5">
                        {item.tags.map((tag) => (
                          <li
                            key={tag}
                            className="rounded-full border border-line bg-bg-soft px-2.5 py-1.5 text-[12px] font-medium leading-none text-ink"
                          >
                            {tag}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section id="contact" className="scroll-mt-24 py-24 md:py-32">
          <div className="mx-auto max-w-6xl px-5 sm:px-6">
            <div className="rounded-3xl border border-black/[0.06] bg-card p-6 shadow-card sm:p-10 md:p-12 lg:p-14 dark:border-white/[0.08]">
              <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-end lg:gap-16">
                <div>
                  <div className="inline-flex w-fit items-center gap-2.5 rounded-full border border-line bg-bg-soft px-3.5 py-2 text-[13px] leading-none font-medium text-ink">
                    <span className="status-dot" aria-hidden="true" />
                    {profile.availability[lang]}
                  </div>
                  <h2 className="mt-6 max-w-[16ch] text-3xl leading-[1.08] font-semibold tracking-tight text-balance sm:text-4xl md:text-[3.1rem]">
                    {t.contact.title}
                  </h2>
                  <p className="mt-5 max-w-[52ch] text-base leading-relaxed text-muted sm:text-[17px]">
                    {t.contact.body}
                  </p>
                </div>

                <div>
                  <p className="text-[12px] font-semibold tracking-[0.1em] text-muted uppercase">
                    {t.contact.emailLabel}
                  </p>
                  <a
                    href={`mailto:${profile.email}`}
                    className={`mt-1 inline-flex min-h-11 items-center rounded-sm text-xl font-semibold tracking-tight break-all text-ink underline decoration-line-strong underline-offset-[6px] hover:decoration-ink sm:text-2xl ${MOTION}`}
                  >
                    {profile.email}
                  </a>

                  <div className="mt-6">
                    <CopyEmailButton
                      labels={t.contact}
                      tone="primary"
                      size="lg"
                      className="w-full sm:w-auto"
                    />
                  </div>

                  <div className="mt-8 border-t border-line pt-5">
                    <p className="text-[13px] leading-none text-muted">{t.contact.elsewhere}</p>
                    <div className="mt-2 -ml-3 flex flex-wrap items-center gap-1">
                      {profile.github ? (
                        <a
                          href={profile.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`inline-flex min-h-11 items-center gap-2 rounded-full px-3 text-[14px] font-medium text-ink hover:bg-bg-soft ${MOTION}`}
                        >
                          <GitHubIcon className="h-[17px] w-[17px]" />
                          {t.contact.githubLabel}
                          <ArrowUpRight
                            size={15}
                            strokeWidth={1.75}
                            className="text-muted"
                            aria-hidden="true"
                          />
                        </a>
                      ) : null}
                      {profile.linkedin ? (
                        <a
                          href={profile.linkedin}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`inline-flex min-h-11 items-center gap-2 rounded-full px-3 text-[14px] font-medium text-ink hover:bg-bg-soft ${MOTION}`}
                        >
                          <LinkedInIcon className="h-[17px] w-[17px]" />
                          {t.contact.linkedinLabel}
                          <ArrowUpRight
                            size={15}
                            strokeWidth={1.75}
                            className="text-muted"
                            aria-hidden="true"
                          />
                        </a>
                      ) : null}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-line">
        <div className="mx-auto flex max-w-6xl flex-col gap-1 px-5 py-5 text-[12.5px] leading-relaxed text-muted sm:flex-row sm:items-center sm:justify-between sm:gap-6 sm:px-6">
          <p>{t.footer.line}</p>
          <a
            href="#top"
            className={`inline-flex min-h-11 w-fit flex-none items-center gap-1.5 rounded-full px-2 text-[12.5px] font-medium text-ink hover:bg-bg-soft sm:-mr-2 ${MOTION}`}
          >
            <ArrowUp size={14} strokeWidth={1.75} aria-hidden="true" />
            {t.footer.top}
          </a>
        </div>
      </footer>

      {selected ? <ProjectDialog project={selected} lang={lang} onClose={closeProject} /> : null}
    </div>
  );
}
