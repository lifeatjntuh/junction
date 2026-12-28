import React from "react";
import { CalendarIcon } from "@solar-icons/react/linear/calendar";
import { ClockCircleIcon } from "@solar-icons/react/linear/clock-circle";
import { MapPointIcon } from "@solar-icons/react/linear/map-point";
import { Demo } from "./Demo";
import { GROTESK, PASTEL, SocialChip, SocialFrame, SocialHandle, u } from "./social-primitives";

function PostFrame({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <figure className="m-0 min-w-0">
      <div className="overflow-hidden rounded-2xl shadow-[0_24px_50px_-28px_rgb(31_18_53/0.45)]">{children}</div>
      <figcaption className="mt-2.5 flex items-baseline justify-between gap-2 font-body text-xs">
        <span className="font-semibold text-ploy-text-primary">{label}</span>
        <span className="text-ploy-text-secondary">1080 × 1080</span>
      </figcaption>
    </figure>
  );
}

export function SocialPostDemo() {
  return (
    <Demo label="Square post templates — force-light canvas at 1080 × 1080">
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <PostFrame label="Club event">
          <SocialFrame format="square" style={{ background: PASTEL.lime }}>
            <div className="absolute inset-0 flex flex-col" style={{ padding: u(72) }}>
              <div className="flex items-center justify-between">
                <SocialHandle />
                <SocialChip tone="dark">Club name</SocialChip>
              </div>
              <h3 className={GROTESK} style={{ fontSize: u(185), marginTop: u(56), color: "#1f1235" }}>
                Open mic night
              </h3>
              <div className="mt-auto flex flex-col items-start" style={{ gap: u(14) }}>
                <SocialChip icon={<CalendarIcon />}>Fri, 14 Nov</SocialChip>
                <SocialChip icon={<ClockCircleIcon />}>5:00 PM</SocialChip>
                <SocialChip icon={<MapPointIcon />}>Venue name</SocialChip>
              </div>
            </div>
          </SocialFrame>
        </PostFrame>

        <PostFrame label="Creator shoutout">
          <SocialFrame format="square" className="bg-[#1f1235] text-white">
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(180deg, rgb(240 32 143 / 0.35) 0%, rgb(31 18 53 / 0.45) 45%, rgb(31 18 53 / 0.95) 100%)",
              }}
            />
            <div className="absolute inset-0 flex flex-col" style={{ padding: u(72) }}>
              <div className="flex items-center justify-between">
                <SocialHandle tone="dark" />
                <SocialChip tone="pink">Creator shoutout</SocialChip>
              </div>
              <div className="mt-auto">
                <h3 className={`${GROTESK} text-white`} style={{ fontSize: u(108) }}>
                  @creator.handle
                </h3>
                <p className="font-body font-medium text-white/85" style={{ fontSize: u(36), marginTop: u(18) }}>
                  Shoots campus events and fests. Go follow.
                </p>
                <p className="font-body text-white/60" style={{ fontSize: u(26), marginTop: u(18) }}>
                  Photo: Anonymous
                </p>
              </div>
            </div>
          </SocialFrame>
        </PostFrame>

        <PostFrame label="Campus memory">
          <SocialFrame format="square" style={{ background: PASTEL.peach }}>
            <div className="absolute" style={{ left: u(72), top: u(72) }}>
              <SocialHandle />
            </div>
            <div
              className="absolute bg-white shadow-[0_30px_60px_-30px_rgb(31_18_53/0.45)]"
              style={{ left: u(190), top: u(190), width: u(700), padding: u(26), borderRadius: u(36), transform: "rotate(-3deg)" }}
            >
              <div
                className="flex w-full items-center justify-center bg-[#c9e0ff] font-body font-semibold text-[#5a4b70]"
                style={{ height: u(480), borderRadius: u(22), fontSize: u(32) }}
              >
                Campus photo
              </div>
              <p className="font-heading font-semibold leading-[1.05] text-[#1f1235]" style={{ fontSize: u(48), marginTop: u(22) }}>
                Golden hour at the main gate
              </p>
              <p className="font-body text-[#5a4b70]" style={{ fontSize: u(26), marginTop: u(8) }}>
                Photo: Harika Jakka
              </p>
            </div>
          </SocialFrame>
        </PostFrame>

        <PostFrame label="Announcement">
          <SocialFrame format="square" className="bg-[#1f1235] text-white">
            <div className="absolute inset-0 flex flex-col" style={{ padding: u(72) }}>
              <SocialHandle tone="dark" />
              <h3 className={`${GROTESK} mt-auto text-white`} style={{ fontSize: u(160) }}>
                We&apos;re on <span className="text-[#f0208f]">WhatsApp</span> now
              </h3>
              <p className="font-body font-medium text-white/80" style={{ fontSize: u(36), marginTop: u(22) }}>
                Every club event and campus drop in one channel.
              </p>
            </div>
          </SocialFrame>
        </PostFrame>

        <PostFrame label="WhatsApp Channel digest">
          <SocialFrame format="square" className="bg-[#fff7ee] text-[#1f1235]">
            <div className="absolute inset-0 flex flex-col" style={{ padding: u(72) }}>
              <div className="flex items-center justify-between">
                <SocialHandle />
                <SocialChip tone="pink">Digest</SocialChip>
              </div>
              <h3 className="font-heading font-bold leading-[0.95] text-[#1f1235]" style={{ fontSize: u(92), marginTop: u(44), color: "#1f1235" }}>
                This week on campus
              </h3>
              <div className="mt-auto flex flex-col" style={{ gap: u(16) }}>
                <div className="bg-[#ffc9e6]" style={{ padding: u(28), borderRadius: u(32), fontSize: u(34) }}>
                  <span className="font-bold">Open mic night</span> · Club name · Fri, 5 PM
                </div>
                <div className="bg-[#dcf58a]" style={{ padding: u(28), borderRadius: u(32), fontSize: u(34) }}>
                  <span className="font-bold">Photo walk</span> · Club name · Sat, 7 AM
                </div>
              </div>
            </div>
          </SocialFrame>
        </PostFrame>

        <PostFrame label="Announcement, pink">
          <SocialFrame format="square" className="bg-[#f0208f] text-white">
            <div className="absolute inset-0 flex flex-col" style={{ padding: u(72) }}>
              <SocialHandle tone="dark" />
              <h3 className={`${GROTESK} mt-auto text-white`} style={{ fontSize: u(175) }}>
                Send us your photos
              </h3>
              <p className="font-body font-medium text-white/90" style={{ fontSize: u(38), marginTop: u(24) }}>
                Got a good campus shot? Send it in and we&apos;ll post it with your name.
              </p>
            </div>
          </SocialFrame>
        </PostFrame>
      </div>
    </Demo>
  );
}
