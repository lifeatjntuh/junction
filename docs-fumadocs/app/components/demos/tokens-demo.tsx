import React from "react";
import { colors, pastels, promptColors, radii, shadows, tokens } from "@lifeatjntuh/junction/tokens";
import { Demo, Stack } from "./Demo";

const LIGHT_HEXES = new Set<string>([
  colors.cream,
  ...Object.values(pastels),
  promptColors.lime,
  promptColors.skyBlue,
  promptColors.lavender,
  promptColors.yellow,
  promptColors.softPink,
]);

function Swatch({ name, hex, use }: { name: string; hex: string; use?: string }) {
  const darkText = LIGHT_HEXES.has(hex);
  const isCream = hex === colors.cream;
  return (
    <div
      style={{
        background: hex,
        color: darkText ? colors.plum : "#fff",
        borderRadius: 32,
        padding: 20,
        display: "flex",
        flexDirection: "column",
        justifyContent: "flex-end",
        aspectRatio: "4 / 3",
        boxShadow: isCream
          ? "inset 0 0 0 2px rgb(31 18 53 / 0.22)"
          : "inset 0 0 0 1px rgb(31 18 53 / 0.08)",
      }}
    >
      <p style={{ fontFamily: "Fredoka, sans-serif", fontSize: 20, fontWeight: 600, margin: 0 }}>{name}</p>
      <p style={{ fontSize: 14, opacity: 0.8, margin: 0 }}>{hex}</p>
      {use ? (
        <p style={{ fontSize: 12, opacity: 0.72, margin: 0 }}>{use}</p>
      ) : null}
    </div>
  );
}

const CORE = [
  { name: "Plum", hex: colors.plum, use: "Text, dark panels" },
  { name: "Cream", hex: colors.cream, use: "Page background" },
  { name: "Hot pink", hex: colors.hotPink, use: "Main buttons, highlights" },
  { name: "Orange", hex: colors.orange, use: "Ticker, second accent" },
  { name: "Violet", hex: colors.violet, use: "Small accents only" },
];

const PROMPT_LIST = [
  { name: "Hot pink", hex: promptColors.hotPink },
  { name: "Orange", hex: promptColors.orange },
  { name: "Lime", hex: promptColors.lime },
  { name: "Sky blue", hex: promptColors.skyBlue },
  { name: "Lavender", hex: promptColors.lavender },
  { name: "Yellow", hex: promptColors.yellow },
  { name: "Soft pink", hex: promptColors.softPink },
];

export function TokensDemo() {
  return (
    <Stack>
      <Demo label={`Core colours — tokens.colors, e.g. tokens.colors.hotPink is ${tokens.colors.hotPink}`}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(140px, 1fr))", gap: 12 }}>
          {CORE.map((c) => (
            <Swatch key={c.name} {...c} />
          ))}
        </div>
      </Demo>
      <Demo label="Pastels — one pastel per panel or post, never two fighting on one surface">
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(140px, 1fr))", gap: 12 }}>
          {(Object.entries(pastels) as [string, string][]).map(([name, hex]) => (
            <Swatch key={name} name={name[0].toUpperCase() + name.slice(1)} hex={hex} />
          ))}
        </div>
      </Demo>
      <Demo label="3D Prompt Palette — tokens.promptColors (max 2 colours per 3D object)">
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(140px, 1fr))", gap: 12 }}>
          {PROMPT_LIST.map((p) => (
            <Swatch key={p.name} {...p} />
          ))}
        </div>
      </Demo>
      <Demo label="Radii & Shadows — tokens.radii and tokens.shadows">
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(150px, 1fr))", gap: 12 }}>
          {(Object.entries(radii) as [string, string][]).map(([name, value]) => (
            <div
              key={name}
              style={{
                background: "#fff",
                color: colors.plum,
                borderRadius: value,
                padding: 16,
                boxShadow: shadows.appMd,
                fontSize: 13,
              }}
            >
              <div style={{ fontWeight: 600 }}>radii.{name}</div>
              <div style={{ opacity: 0.7, fontFamily: "ui-monospace, monospace" }}>{value}</div>
            </div>
          ))}
        </div>
      </Demo>
    </Stack>
  );
}
