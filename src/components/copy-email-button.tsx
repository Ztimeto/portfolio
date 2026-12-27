"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Copy, TriangleAlert } from "lucide-react";
import { profile } from "@/data/portfolio";

const MOTION =
  "transition-[transform,opacity,background-color,border-color] duration-200 ease-out active:scale-[0.98]";

type CopyState = "idle" | "copied" | "failed";

interface CopyEmailButtonProps {
  labels: {
    copyEmail: string;
    copied: string;
    copyFailed: string;
    copyManual: string;
  };
  tone?: "primary" | "secondary";
  size?: "md" | "lg";
  className?: string;
}

async function writeClipboard(value: string): Promise<boolean> {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(value);
      return true;
    }
  } catch {
    // Clipboard API ditolak (misalnya halaman HTTP); pakai fallback di bawah.
  }

  try {
    const area = document.createElement("textarea");
    area.value = value;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.top = "-9999px";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.select();
    area.setSelectionRange(0, value.length);
    const ok = document.execCommand("copy");
    area.remove();
    return ok;
  } catch {
    return false;
  }
}

const toneClasses = {
  primary: "bg-accent text-accent-ink hover:bg-accent-hover",
  secondary:
    "border border-black/[0.08] bg-card text-ink hover:border-black/[0.14] hover:bg-bg-soft dark:border-white/[0.1] dark:hover:border-white/[0.16] dark:hover:bg-white/[0.04]",
};

const sizeClasses = {
  md: "min-h-12 px-6 text-[15px]",
  lg: "min-h-14 px-7 text-base",
};

export function CopyEmailButton({
  labels,
  tone = "secondary",
  size = "md",
  className = "",
}: CopyEmailButtonProps) {
  const [state, setState] = useState<CopyState>("idle");
  const timer = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timer.current !== null) window.clearTimeout(timer.current);
    };
  }, []);

  async function handleCopy() {
    const ok = await writeClipboard(profile.email);
    if (timer.current !== null) window.clearTimeout(timer.current);

    if (ok) {
      setState("copied");
      timer.current = window.setTimeout(() => setState("idle"), 2200);
    } else {
      setState("failed");
    }
  }

  const label =
    state === "copied" ? labels.copied : state === "failed" ? labels.copyFailed : labels.copyEmail;
  const statusText =
    state === "copied"
      ? `${labels.copied} ${profile.email}`
      : state === "failed"
        ? `${labels.copyFailed}. ${labels.copyManual} ${profile.email}`
        : "";

  return (
    <span className={`inline-flex flex-col ${className}`}>
      <button
        type="button"
        onClick={handleCopy}
        className={`inline-flex min-h-12 w-full min-w-[11.5rem] items-center justify-center gap-2 whitespace-nowrap rounded-full font-medium ${MOTION} ${toneClasses[tone]} ${sizeClasses[size]}`}
      >
        {state === "copied" ? (
          <Check size={18} strokeWidth={1.75} aria-hidden="true" />
        ) : state === "failed" ? (
          <TriangleAlert size={18} strokeWidth={1.75} aria-hidden="true" />
        ) : (
          <Copy size={17} strokeWidth={1.75} aria-hidden="true" />
        )}
        <span>{label}</span>
      </button>
      <span className="sr-only" role="status" aria-live="polite">
        {statusText}
      </span>
      {state === "failed" ? (
        <span
          aria-hidden="true"
          className="mt-2 text-center text-[12.5px] leading-snug text-muted sm:text-left"
        >
          {labels.copyManual}{" "}
          <span className="font-medium text-ink">{profile.email}</span>
        </span>
      ) : null}
    </span>
  );
}
