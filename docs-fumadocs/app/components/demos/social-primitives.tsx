import React from "react";
import { cn } from "@lifeatjntuh/junction";

export const u = (n: number) => `calc(var(--u) * ${n})`;

export const GROTESK =
  "font-display font-extrabold uppercase [font-stretch:75%] leading-[0.86] tracking-[-0.02em]";

export const PASTEL = {
  pink: "var(--panel-pink)",
  lime: "var(--panel-lime)",
  blue: "var(--panel-blue)",
  yellow: "var(--panel-yellow)",
  lavender: "var(--panel-lavender)",
  peach: "var(--panel-peach)",
} as const;

export type Pastel = keyof typeof PASTEL;

const FORMATS = {
  square: { w: 1080, h: 1080 },
  portrait: { w: 1080, h: 1350 },
  story: { w: 1080, h: 1920 },
} as const;

export function SocialFrame({
  format,
  className,
  style,
  children,
}: {
  format: keyof typeof FORMATS;
  className?: string;
  style?: React.CSSProperties;
  children: React.ReactNode;
}) {
  const f = FORMATS[format];
  return (
    <div
      className={cn("force-light relative w-full overflow-hidden leading-[1.2] text-[#1f1235]", className)}
      style={{ aspectRatio: `${f.w} / ${f.h}`, containerType: "inline-size", ...style }}
    >
      <div className="absolute inset-0" style={{ ["--u" as string]: "calc(100cqw / 1080)" }}>
        {children}
      </div>
    </div>
  );
}

export function SocialHandle({ tone = "light" }: { tone?: "light" | "dark" }) {
  return (
    <div
      className={cn(
        "inline-flex w-fit items-center rounded-full leading-none",
        tone === "dark" ? "bg-white/15 text-white backdrop-blur" : "bg-white/85 text-[#1f1235]",
      )}
      style={{ gap: u(14), padding: `${u(10)} ${u(28)} ${u(10)} ${u(10)}` }}
    >
      <span
        className="flex shrink-0 items-center justify-center rounded-full bg-[#f0208f] font-heading font-bold leading-none text-white"
        style={{ width: u(56), height: u(56), fontSize: u(30) }}
      >
        @
      </span>
      <span className="font-heading font-semibold leading-none" style={{ fontSize: u(34) }}>
        <span className="text-[#f0208f]">@</span>lifeatjntuh
      </span>
    </div>
  );
}

type ChipTone = "white" | "dark" | "pink" | "glass";

export function SocialChip({
  tone = "white",
  icon,
  children,
}: {
  tone?: ChipTone;
  icon?: React.ReactNode;
  children: React.ReactNode;
}) {
  const tones: Record<ChipTone, string> = {
    white: "bg-white text-[#1f1235]",
    dark: "bg-[#1f1235] text-white",
    pink: "bg-[#f0208f] text-white",
    glass: "bg-white/20 text-white backdrop-blur",
  };
  return (
    <span
      className={cn("inline-flex items-center whitespace-nowrap rounded-full font-body font-bold leading-none", tones[tone])}
      style={{ gap: u(12), fontSize: u(30), padding: `${u(16)} ${u(28)}` }}
    >
      {icon ? (
        <span className="inline-flex shrink-0" style={{ width: u(34), height: u(34) }}>
          {icon}
        </span>
      ) : null}
      {children}
    </span>
  );
}

export function SocialStickerSlot({
  kind = "link",
  label,
  tone = "light",
}: {
  kind?: "link" | "question";
  label: string;
  tone?: "light" | "dark";
}) {
  const dims =
    kind === "question"
      ? { width: u(640), height: u(260), borderRadius: u(48) }
      : { width: u(420), height: u(100), borderRadius: "999px" };
  return (
    <div
      className={cn(
        "flex items-center justify-center border-dashed font-body font-semibold",
        tone === "dark" ? "border-white/40 text-white/70" : "border-[#1f1235]/25 text-[#1f1235]/55",
      )}
      style={{ ...dims, borderWidth: u(3), fontSize: u(kind === "question" ? 28 : 26) }}
    >
      {label}
    </div>
  );
}
