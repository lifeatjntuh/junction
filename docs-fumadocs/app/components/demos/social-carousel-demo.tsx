import React from "react";
import { CameraIcon } from "@solar-icons/react/linear/camera";
import { SendSquareIcon } from "@solar-icons/react/linear/send-square";
import { MentionCircleIcon } from "@solar-icons/react/linear/mention-circle";
import { Demo } from "./Demo";
import { GROTESK, MEDIA, PASTEL, SocialChip, SocialFrame, SocialHandle, u } from "./social-primitives";

function Slide({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <figure className="m-0 w-[225px] shrink-0 snap-start sm:w-[240px]">
      <div className="overflow-hidden rounded-2xl shadow-[0_24px_50px_-28px_rgb(31_18_53/0.45)]">{children}</div>
      <figcaption className="mt-2.5 flex items-baseline justify-between gap-2 font-body text-xs">
        <span className="font-semibold text-ploy-text-primary">{label}</span>
        <span className="text-ploy-text-secondary">1080 × 1350</span>
      </figcaption>
    </figure>
  );
}

const STEPS = [
  { Icon: CameraIcon, text: "Send your photos through our form" },
  { Icon: SendSquareIcon, text: "DM us your club's event" },
  { Icon: MentionCircleIcon, text: "Tag @lifeatjntuh in your post" },
];

export function SocialCarouselDemo() {
  return (
    <Demo label="A four-slide carousel — cover, feature, steps, end">
      <div className="flex snap-x gap-4 overflow-x-auto pb-3">
        <Slide label="Cover">
          <SocialFrame format="portrait" className="bg-[#f0208f] text-white">
            <img src={MEDIA.obj3dClover} alt="" className="absolute" style={{ right: u(-40), top: u(170), width: u(440) }} />
            <div className="absolute inset-0 flex flex-col" style={{ padding: u(72) }}>
              <div className="flex items-center justify-between">
                <SocialHandle tone="dark" />
                <SocialChip tone="glass">1/4</SocialChip>
              </div>
              <h3 className={GROTESK} style={{ fontSize: u(220), marginTop: "auto", color: "#fff" }}>
                Clubs to know this sem
              </h3>
              <div style={{ marginTop: u(44) }}>
                <SocialChip tone="white">Swipe to see more</SocialChip>
              </div>
            </div>
          </SocialFrame>
        </Slide>

        <Slide label="Feature slide">
          <SocialFrame format="portrait" style={{ background: PASTEL.lavender }}>
            <div className="absolute inset-0 flex flex-col" style={{ padding: u(72) }}>
              <div className="flex items-center justify-between">
                <SocialHandle />
                <SocialChip tone="white">2/4</SocialChip>
              </div>
              <img
                src={MEDIA.photoGoldenJubilee}
                alt=""
                className="w-full object-cover"
                style={{ height: u(560), borderRadius: u(48), marginTop: u(48) }}
              />
              <h3 className="font-heading font-bold leading-[0.95]" style={{ fontSize: u(96), marginTop: u(48), color: "#1f1235" }}>
                Club name
              </h3>
              <p className="font-body text-[#5a4b70]" style={{ fontSize: u(36), marginTop: u(20) }}>
                One or two lines on what they do and when they meet.
              </p>
              <div className="mt-auto flex flex-wrap" style={{ gap: u(12) }}>
                <SocialChip tone="white">Weekly meets</SocialChip>
                <SocialChip tone="white">Open to all</SocialChip>
              </div>
            </div>
          </SocialFrame>
        </Slide>

        <Slide label="Steps slide">
          <SocialFrame format="portrait" style={{ background: PASTEL.yellow }}>
            <div className="absolute inset-0 flex flex-col" style={{ padding: u(72) }}>
              <div className="flex items-center justify-between">
                <SocialHandle />
                <SocialChip tone="white">3/4</SocialChip>
              </div>
              <h3 className={GROTESK} style={{ fontSize: u(170), marginTop: u(64), color: "#1f1235" }}>
                How to get featured
              </h3>
              <div className="mt-auto flex flex-col" style={{ gap: u(18) }}>
                {STEPS.map(({ Icon, text }) => (
                  <div
                    key={text}
                    className="flex items-center bg-white text-[#1f1235]"
                    style={{ gap: u(28), padding: u(28), borderRadius: u(40) }}
                  >
                    <span
                      className="flex shrink-0 items-center justify-center rounded-full bg-[#f0208f] text-white"
                      style={{ width: u(88), height: u(88) }}
                    >
                      <Icon style={{ width: u(44), height: u(44) }} />
                    </span>
                    <p className="m-0 font-body font-semibold leading-snug" style={{ fontSize: u(36) }}>
                      {text}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </SocialFrame>
        </Slide>

        <Slide label="End slide">
          <SocialFrame format="portrait" className="bg-[#1f1235] text-white">
            <img src={MEDIA.obj3dAt} alt="" className="absolute" style={{ right: u(60), top: u(220), width: u(420) }} />
            <div className="absolute inset-0 flex flex-col" style={{ padding: u(72) }}>
              <div className="flex items-center justify-between">
                <SocialHandle tone="dark" />
                <SocialChip tone="glass">4/4</SocialChip>
              </div>
              <h3 className="font-heading font-bold leading-[0.92]" style={{ fontSize: u(130), marginTop: "auto", color: "#fff" }}>
                Don&apos;t miss the next one
              </h3>
              <div className="flex flex-col items-start" style={{ gap: u(16), marginTop: u(48) }}>
                <SocialChip tone="pink">Follow @lifeatjntuh</SocialChip>
                <SocialChip tone="white">Join our WhatsApp Channel. Link in bio</SocialChip>
              </div>
            </div>
          </SocialFrame>
        </Slide>
      </div>
    </Demo>
  );
}
