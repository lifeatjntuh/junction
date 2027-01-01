import React from "react";
import { CalendarIcon } from "@solar-icons/react/linear/calendar";
import { ClockCircleIcon } from "@solar-icons/react/linear/clock-circle";
import { MapPointIcon } from "@solar-icons/react/linear/map-point";
import { Demo } from "./Demo";
import { GROTESK, MEDIA, PASTEL, SocialChip, SocialFrame, SocialHandle, u } from "./social-primitives";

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

const DIGEST_ITEMS = [
  { title: "Open mic night", meta: "Club name · Fri, 5 PM", color: "pink" as const },
  { title: "Photo walk", meta: "Club name · Sat, 7 AM", color: "lime" as const },
  { title: "Coding contest", meta: "Club name · Sun, 10 AM", color: "blue" as const },
];

export function SocialPostDemo() {
  return (
    <Demo label="Square post templates — force-light canvas at 1080 × 1080">
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <PostFrame label="Club event">
          <SocialFrame format="square" style={{ background: PASTEL.lime }}>
            <img src={MEDIA.obj3dMic} alt="" className="absolute" style={{ right: u(30), bottom: u(70), width: u(380) }} />
            <div className="absolute inset-0 flex flex-col" style={{ padding: u(72) }}>
              <div className="flex items-center justify-between">
                <SocialHandle />
                <SocialChip tone="dark">Club name</SocialChip>
              </div>
              <h3 className={GROTESK} style={{ fontSize: u(200), marginTop: u(70), color: "#1f1235" }}>
                Open mic night
              </h3>
              <div className="mt-auto flex flex-col items-start" style={{ gap: u(14) }}>
                <SocialChip icon={<CalendarIcon />}>Fri, 14 Nov</SocialChip>
                <SocialChip icon={<ClockCircleIcon />}>5 PM</SocialChip>
                <SocialChip icon={<MapPointIcon />}>Venue name</SocialChip>
              </div>
            </div>
          </SocialFrame>
        </PostFrame>

        <PostFrame label="Creator shoutout">
          <SocialFrame format="square" className="bg-[#1f1235] text-white">
            <img src={MEDIA.photoFlashMob} alt="" className="absolute inset-0 size-full object-cover" />
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(180deg, rgb(240 32 143 / 0.25) 0%, rgb(31 18 53 / 0.2) 40%, rgb(31 18 53 / 0.9) 100%)",
              }}
            />
            <div className="absolute inset-0 flex flex-col" style={{ padding: u(72) }}>
              <div className="flex items-center justify-between">
                <SocialHandle tone="dark" />
                <SocialChip tone="pink">Creator shoutout</SocialChip>
              </div>
              <div className="mt-auto">
                <h3 className={`${GROTESK} break-words text-white`} style={{ fontSize: u(120), color: "#fff" }}>
                  @creator.handle
                </h3>
                <p className="font-body font-medium text-white/85" style={{ fontSize: u(38), marginTop: u(24), maxWidth: u(760) }}>
                  Shoots campus events and fests. Go follow.
                </p>
                <p className="font-body text-white/60" style={{ fontSize: u(26), marginTop: u(24) }}>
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
              style={{ left: u(200), top: u(190), width: u(680), padding: u(26), borderRadius: u(36), transform: "rotate(-3deg)" }}
            >
              <img
                src={MEDIA.photoILoveJntuh}
                alt=""
                className="w-full object-cover"
                style={{ height: u(560), borderRadius: u(22) }}
              />
              <p className="font-heading font-semibold leading-[1.05]" style={{ fontSize: u(52), marginTop: u(26), color: "#1f1235" }}>
                Between lectures
              </p>
              <p className="font-body text-[#5a4b70]" style={{ fontSize: u(26), marginTop: u(10) }}>
                Photo: Harika Jakka
              </p>
            </div>
          </SocialFrame>
        </PostFrame>

        <PostFrame label="Announcement">
          <SocialFrame format="square" className="bg-[#1f1235] text-white">
            <img src={MEDIA.obj3dAt} alt="" className="absolute" style={{ right: u(-60), top: u(-40), width: u(380) }} />
            <div className="absolute inset-0 flex flex-col" style={{ padding: u(72) }}>
              <SocialHandle tone="dark" />
              <h3 className={GROTESK} style={{ fontSize: u(190), marginTop: "auto", color: "#fff" }}>
                <span className="block">We&apos;re on</span>
                <span className="block text-[#f0208f]">WhatsApp</span>
                <span className="block">now</span>
              </h3>
              <p className="font-body font-medium text-white/80" style={{ fontSize: u(38), marginTop: u(36), maxWidth: u(820) }}>
                Every club event, campus photo and fest update in one channel.
              </p>
            </div>
          </SocialFrame>
        </PostFrame>

        <PostFrame label="WhatsApp Channel digest">
          <SocialFrame format="square" className="bg-[#fff7ee] text-[#1f1235]">
            <div className="absolute inset-0 flex flex-col" style={{ padding: u(72) }}>
              <SocialHandle />
              <h3 className="font-heading font-bold leading-[0.95]" style={{ fontSize: u(104), marginTop: u(44), color: "#1f1235" }}>
                This week on campus
              </h3>
              <div className="flex flex-col" style={{ gap: u(16), marginTop: u(40) }}>
                {DIGEST_ITEMS.map((item) => (
                  <div
                    key={item.title}
                    className="flex items-center bg-white"
                    style={{ gap: u(26), padding: `${u(24)} ${u(30)}`, borderRadius: u(36) }}
                  >
                    <span className="shrink-0 rounded-full" style={{ width: u(56), height: u(56), background: PASTEL[item.color] }} />
                    <div>
                      <p className="m-0 font-heading font-semibold leading-none" style={{ fontSize: u(42), color: "#1f1235" }}>
                        {item.title}
                      </p>
                      <p className="m-0 font-body text-[#5a4b70]" style={{ fontSize: u(28), marginTop: u(8) }}>
                        {item.meta}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
              <p className="mt-auto font-body font-semibold text-[#f0208f]" style={{ fontSize: u(30) }}>
                Forward this to friends who aren&apos;t on Instagram.
              </p>
            </div>
          </SocialFrame>
        </PostFrame>

        <PostFrame label="Announcement, pink">
          <SocialFrame format="square" className="bg-[#f0208f] text-white">
            <img src={MEDIA.obj3dAt} alt="" className="absolute" style={{ right: u(-60), top: u(-40), width: u(380) }} />
            <div className="absolute inset-0 flex flex-col" style={{ padding: u(72) }}>
              <SocialHandle tone="dark" />
              <h3 className={GROTESK} style={{ fontSize: u(190), marginTop: "auto", color: "#fff" }}>
                <span className="block">Send us</span>
                <span className="block">your</span>
                <span className="block text-[#1f1235]">photos</span>
              </h3>
              <p className="font-body font-medium text-white/80" style={{ fontSize: u(38), marginTop: u(36), maxWidth: u(820) }}>
                Got a good campus shot? Send it in and we&apos;ll post it with your name.
              </p>
            </div>
          </SocialFrame>
        </PostFrame>
      </div>
    </Demo>
  );
}
