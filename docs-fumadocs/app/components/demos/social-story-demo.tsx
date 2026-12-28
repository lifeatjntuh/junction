import React from "react";
import { CalendarIcon } from "@solar-icons/react/linear/calendar";
import { MapPointIcon } from "@solar-icons/react/linear/map-point";
import { EyeClosedIcon } from "@solar-icons/react/linear/eye-closed";
import { MedalRibbonIcon } from "@solar-icons/react/linear/medal-ribbon";
import { ClockCircleIcon } from "@solar-icons/react/linear/clock-circle";
import { Demo } from "./Demo";
import { GROTESK, PASTEL, SocialChip, SocialFrame, SocialHandle, SocialStickerSlot, u } from "./social-primitives";

const SAFE = { top: 250, bottom: 300, x: 80 };

function StoryFrame({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <figure className="m-0 min-w-0">
      <div className="overflow-hidden rounded-2xl shadow-[0_24px_50px_-28px_rgb(31_18_53/0.45)]">{children}</div>
      <figcaption className="mt-2.5 flex items-baseline justify-between gap-2 font-body text-xs">
        <span className="font-semibold text-ploy-text-primary">{label}</span>
        <span className="text-ploy-text-secondary">1080 × 1920</span>
      </figcaption>
    </figure>
  );
}

export function SocialStoryDemo() {
  return (
    <Demo label="Story templates — 250px top & 300px bottom safe zones, dashed sticker slots">
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <StoryFrame label="Event">
          <SocialFrame format="story" style={{ background: PASTEL.blue }}>
            <div className="absolute inset-0 flex flex-col" style={{ padding: `${u(SAFE.top)} ${u(SAFE.x)} ${u(SAFE.bottom)}` }}>
              <div className="flex items-center justify-between">
                <SocialHandle />
                <SocialChip tone="dark">Club name</SocialChip>
              </div>
              <h3 className={GROTESK} style={{ fontSize: u(200), marginTop: u(120), color: "#1f1235" }}>
                Photo walk
              </h3>
              <div className="flex flex-wrap" style={{ gap: u(14), marginTop: u(44) }}>
                <SocialChip icon={<CalendarIcon />}>Sat, 7 AM</SocialChip>
                <SocialChip icon={<MapPointIcon />}>Venue name</SocialChip>
              </div>
              <div className="mt-auto" style={{ paddingTop: u(40) }}>
                <SocialStickerSlot label="Link sticker" />
              </div>
            </div>
          </SocialFrame>
        </StoryFrame>

        <StoryFrame label="Photo of the day">
          <SocialFrame format="story" className="bg-[#1f1235]">
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(180deg, rgb(31 18 53 / 0.5) 0%, rgb(123 92 255 / 0.25) 50%, rgb(31 18 53 / 0.7) 100%)",
              }}
            />
            <div className="absolute inset-0 flex flex-col" style={{ padding: `${u(SAFE.top)} ${u(SAFE.x)} ${u(SAFE.bottom)}` }}>
              <SocialHandle tone="dark" />
              <div className="mt-auto bg-white text-[#1f1235]" style={{ padding: u(48), borderRadius: u(56) }}>
                <SocialChip tone="pink">Photo of the day</SocialChip>
                <p className="font-heading font-bold leading-[0.98]" style={{ fontSize: u(76), marginTop: u(28) }}>
                  Look up once in a while.
                </p>
                <p className="font-body text-[#5a4b70]" style={{ fontSize: u(30), marginTop: u(16) }}>
                  Photo: Anonymous
                </p>
              </div>
            </div>
          </SocialFrame>
        </StoryFrame>

        <StoryFrame label="Question">
          <SocialFrame format="story" style={{ background: PASTEL.lime }}>
            <div className="absolute inset-0 flex flex-col" style={{ padding: `${u(SAFE.top)} ${u(SAFE.x)} ${u(SAFE.bottom)}` }}>
              <SocialHandle />
              <h3 className={GROTESK} style={{ fontSize: u(190), marginTop: u(100), color: "#1f1235" }}>
                Best chai on campus?
              </h3>
              <p className="font-body font-medium text-[#1f1235]" style={{ fontSize: u(38), marginTop: u(32) }}>
                Drop your pick. We&apos;ll share the top answers.
              </p>
              <div className="mt-auto" style={{ paddingTop: u(40) }}>
                <SocialStickerSlot kind="question" label="Question sticker" />
              </div>
            </div>
          </SocialFrame>
        </StoryFrame>

        <StoryFrame label="LifeOps role call">
          <SocialFrame format="story" className="bg-[#1f1235] text-white">
            <div className="absolute inset-0 flex flex-col" style={{ padding: `${u(SAFE.top)} ${u(SAFE.x)} ${u(SAFE.bottom)}` }}>
              <div className="flex items-center justify-between">
                <SocialHandle tone="dark" />
                <SocialChip tone="pink">Curate</SocialChip>
              </div>
              <h3 className={GROTESK} style={{ fontSize: u(155), marginTop: u(56), color: "#fff" }}>
                Join LifeOps
              </h3>
              <p className="font-heading font-semibold text-[#ffc9e6]" style={{ fontSize: u(52), marginTop: u(14) }}>
                Media Correspondent
              </p>
              <div className="mt-auto flex flex-col" style={{ gap: u(16), paddingTop: u(28) }}>
                <div className="flex items-start text-white/85" style={{ gap: u(16), fontSize: u(28) }}>
                  <EyeClosedIcon className="shrink-0" style={{ width: u(34), height: u(34) }} />
                  <span>Credit goes to a codename like LifeOps #07.</span>
                </div>
                <div className="flex items-start text-white/85" style={{ gap: u(16), fontSize: u(28) }}>
                  <MedalRibbonIcon className="shrink-0" style={{ width: u(34), height: u(34) }} />
                  <span>Certifier.io certificate for your work.</span>
                </div>
                <div className="flex items-start text-white/85" style={{ gap: u(16), fontSize: u(28) }}>
                  <ClockCircleIcon className="shrink-0" style={{ width: u(34), height: u(34) }} />
                  <span>Flexible. Do what you can, when you can.</span>
                </div>
                <div style={{ paddingTop: u(16) }}>
                  <SocialStickerSlot tone="dark" label="Link: Admin Arc" />
                </div>
              </div>
            </div>
          </SocialFrame>
        </StoryFrame>
      </div>
    </Demo>
  );
}
