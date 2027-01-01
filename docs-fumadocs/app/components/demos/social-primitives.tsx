import React from "react";
import { cn } from "@lifeatjntuh/junction";

const ASSET_BASE = "https://lifeatjntuh.web.app";

export const MEDIA = {
  logoMark: `${ASSET_BASE}/media/28ed035e-rbkmgxchanaqyhqcwnf0avldwk.webp`,
  photoFlashMob: `${ASSET_BASE}/media/2c78d6f2-ylxzgzor17aat3jguzljyr2qnc.webp`,
  photoILoveJntuh: `${ASSET_BASE}/media/bc1fe05f-kreg7houfitn3twkxbq2et2c.webp`,
  photoGoldenJubilee: `${ASSET_BASE}/media/f8fa00d3-zhqwj7svm4axlo27tvbmpifom.webp`,
  photoDome: `${ASSET_BASE}/media/2d4b2ed1-otmakhlo1edzfjpfaggemaqqpla.webp`,
  photoTreeHang: `${ASSET_BASE}/media/2daa30b3-tgxwu41uat6vxob6v8x8cc33my.webp`,
  obj3dAt: `${ASSET_BASE}/media/ai-3-d-at-sign-pink-261025115042.webp`,
  obj3dClover: `${ASSET_BASE}/media/ai-3-d-clover-lime-261025115040.webp`,
  obj3dCamera: `${ASSET_BASE}/media/ai-3-d-camera-orange-261025115045.webp`,
  obj3dMic: `${ASSET_BASE}/media/ai-3-d-mic-blue-261025115044.webp`,
  obj3dBooks: `${ASSET_BASE}/media/ai-3-d-books-stack-261025115048.webp`,
} as const;

export const u = (n: number) => `${n}px`;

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

/**
 * Renders at the true 1080px export canvas size and scales uniformly via CSS
 * transform so typography, radii, and pills match the website pixel-for-pixel
 * without browser minimum-font-size distortion.
 */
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
  const ref = React.useRef<HTMLDivElement>(null);
  const [scale, setScale] = React.useState(240 / 1080);

  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const update = () => {
      if (el.clientWidth > 0) setScale(el.clientWidth / f.w);
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, [f.w]);

  return (
    <div ref={ref} className="not-prose relative w-full overflow-hidden" style={{ aspectRatio: `${f.w} / ${f.h}` }}>
      <div
        className={cn("force-light absolute left-0 top-0 overflow-hidden leading-[1.2] text-[#1f1235]", className)}
        style={{
          width: f.w,
          height: f.h,
          transformOrigin: "top left",
          transform: `scale(${scale})`,
          ...style,
        }}
      >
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
      <img
        src={MEDIA.logoMark}
        alt=""
        className="rounded-full bg-white"
        style={{ width: u(56), height: u(56), padding: u(3) }}
      />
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
      style={{ gap: u(12), fontSize: u(32), padding: `${u(16)} ${u(30)}` }}
    >
      {icon ? (
        <span className="inline-flex shrink-0 items-center justify-center [&>svg]:size-full" style={{ width: u(34), height: u(34) }}>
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
      ? { width: u(640), height: u(300), borderRadius: u(48) }
      : { width: u(420), height: u(100), borderRadius: "999px" };
  return (
    <div
      className={cn(
        "flex items-center justify-center border-dashed font-body font-semibold",
        tone === "dark" ? "border-white/40 text-white/60" : "border-[#1f1235]/25 text-[#1f1235]/50",
      )}
      style={{ ...dims, borderWidth: u(3), fontSize: u(kind === "question" ? 28 : 26) }}
    >
      {label}
    </div>
  );
}
