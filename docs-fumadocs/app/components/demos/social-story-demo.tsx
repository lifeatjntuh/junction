import React from "react";
import { CalendarIcon } from "@solar-icons/react/linear/calendar";
import { MapPointIcon } from "@solar-icons/react/linear/map-point";
import { EyeClosedIcon } from "@solar-icons/react/linear/eye-closed";
import { MedalRibbonIcon } from "@solar-icons/react/linear/medal-ribbon";
import { ClockCircleIcon } from "@solar-icons/react/linear/clock-circle";
import { Demo } from "./Demo";
import { GROTESK, MEDIA, PASTEL, SocialChip, SocialFrame, SocialHandle, SocialStickerSlot, u } from "./social-primitives";

const SAFE = { top: 250, bottom: 300, x: 80 };

function StoryFrame({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <figure className="m-0 w-[205px] shrink-0 snap-start sm:w-[220px]">
      <div className="overflow-hidden rounded-2xl shadow-[0_24px_50px_-28px_rgb(31_18_53/0.45)]">{children}</div>
      <figcaption className="mt-2.5 flex items-baseline justify-between gap-2 font-body text-xs">
        <span className="font-semibold text-ploy-text-primary">{label}</span>
        <span className="text-ploy-text-secondary">1080 × 1920</span>
      </figcaption>
    </figure>
  );
}

const PERKS = [
  { Icon: EyeClosedIcon, text: "Your name stays private. Credit goes to a codename like LifeOps #07." },
  { Icon: MedalRibbonIcon, text: "Get a certifier.io certificate for the work you did." },
  { Icon: ClockCircleIcon, text: "Flexible. Do what you can, when you can." },
];

export function SocialStoryDemo() {
  return (
    <Demo label="Story templates — 250px top & 300px bottom safe zones, dashed sticker slots">
      <div className="flex snap-x gap-4 overflow-x-auto pb-3">
        <StoryFrame label="Event">
          <SocialFrame format="story" style={{ background: PASTEL.blue }}>
            <div className="absolute inset-0 flex flex-col" style={{ padding: `${u(SAFE.top)} ${u(SAFE.x)} ${u(SAFE.bottom)}` }}>
              <div className="flex items-center justify-between">
                <SocialHandle />
                <SocialChip tone="dark">Club name</SocialChip>
              </div>
              <img src={MEDIA.obj3dCamera} alt="" className="self-center" style={{ width: u(440), marginTop: u(50) }} />
              <h3 className={GROTESK} style={{ fontSize: u(230), marginTop: u(40), color: "#1f1235" }}>
                Photo walk
              </h3>
              <div className="flex flex-wrap" style={{ gap: u(14), marginTop: u(44) }}>
                <SocialChip icon={<CalendarIcon />}>Sat, 7 AM</SocialChip>
                <SocialChip icon={<MapPointIcon />}>Venue name</SocialChip>
              </div>
              <div className="mt-auto" style={{ paddingTop: u(60) }}>
                <SocialStickerSlot label="Link sticker" />
              </div>
            </div>
          </SocialFrame>
        </StoryFrame>

        <StoryFrame label="Photo of the day">
          <SocialFrame format="story" className="bg-[#1f1235]">
            <img src={MEDIA.photoDome} alt="" className="absolute inset-0 size-full object-cover" />
            <div
              className="absolute inset-0"
              style={{
                background: "linear-gradient(180deg, rgb(31 18 53 / 0.45) 0%, transparent 25%, transparent 60%, rgb(31 18 53 / 0.55) 100%)",
              }}
            />
            <div className="absolute inset-0 flex flex-col" style={{ padding: `${u(SAFE.top)} ${u(SAFE.x)} ${u(SAFE.bottom)}` }}>
              <div>
                <SocialHandle tone="dark" />
              </div>
              <div className="mt-auto bg-white" style={{ padding: u(48), borderRadius: u(56) }}>
                <SocialChip tone="pink">Photo of the day</SocialChip>
                <p className="font-heading font-bold leading-[0.98]" style={{ fontSize: u(80), marginTop: u(28), color: "#1f1235" }}>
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
              <h3 className={GROTESK} style={{ fontSize: u(210), marginTop: u(110), color: "#1f1235" }}>
                Best chai on campus?
              </h3>
              <p className="font-body font-medium" style={{ fontSize: u(40), marginTop: u(36), maxWidth: u(820), color: "#1f1235" }}>
                Drop your pick. We&apos;ll share the top answers.
              </p>
              <div style={{ marginTop: u(80) }}>
                <SocialStickerSlot kind="question" label="Question sticker" />
              </div>
              <img src={MEDIA.obj3dBooks} alt="" className="mt-auto self-end" style={{ width: u(420) }} />
            </div>
          </SocialFrame>
        </StoryFrame>

        <StoryFrame label="LifeOps role call">
          <SocialFrame format="story" className="bg-[#1f1235] text-white">
            <img src={MEDIA.obj3dAt} alt="" className="absolute" style={{ right: u(-80), top: u(330), width: u(460) }} />
            <div className="absolute inset-0 flex flex-col" style={{ padding: `${u(SAFE.top)} ${u(SAFE.x)} ${u(SAFE.bottom)}` }}>
              <SocialHandle tone="dark" />
              <h3 className={GROTESK} style={{ fontSize: u(185), marginTop: u(80), color: "#fff" }}>
                Join LifeOps
              </h3>
              <div className="flex flex-wrap" style={{ gap: u(14), marginTop: u(44) }}>
                <SocialChip tone="pink">Media Correspondent</SocialChip>
                <SocialChip tone="glass">Curate</SocialChip>
              </div>
              <div className="flex flex-col" style={{ gap: u(22), marginTop: u(56) }}>
                {PERKS.map(({ Icon, text }) => (
                  <div key={text} className="flex items-start" style={{ gap: u(22) }}>
                    <Icon className="shrink-0 text-[#f0208f]" style={{ width: u(44), height: u(44), marginTop: u(4) }} />
                    <p className="m-0 font-body text-white/85" style={{ fontSize: u(34), lineHeight: 1.35 }}>
                      {text}
                    </p>
                  </div>
                ))}
              </div>
              <div className="mt-auto" style={{ paddingTop: u(40) }}>
                <SocialStickerSlot tone="dark" label="Link: Admin Arc" />
              </div>
            </div>
          </SocialFrame>
        </StoryFrame>
      </div>
    </Demo>
  );
}
