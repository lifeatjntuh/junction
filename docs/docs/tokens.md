---
title: Tokens
description: Junction design tokens — core colours, pastels, fonts, radii and shadows, as CSS variables and typed TypeScript constants.
---

import { TokensDemo } from "@site/src/components/demos/tokens-demo";

# Tokens

<TokensDemo />

Tokens are a first-class API: the same values live as CSS variables in
the theme stylesheet and as typed constants in `src/tokens.ts`
(`@lifeatjntuh/junction/tokens`). Consumers never need to copy hex values.

```ts
import { tokens, colors, fonts } from "@lifeatjntuh/junction/tokens";

tokens.colors.hotPink; // "#f0208f"
tokens.fonts.app; // "Lexend"
```

## Core colours

| Token | Value | Use |
| --- | --- | --- |
| Plum | `#1f1235` | Text, dark panels |
| Cream | `#fff7ee` | Page background |
| Hot pink | `#f0208f` | Main buttons, highlights |
| Orange | `#ff6a1f` | Ticker, second accent |
| Violet | `#7b5cff` | Small accents only |

## Pastels

One pastel per panel or post — never two pastels fighting on one surface.

| Token | Value |
| --- | --- |
| Pink | `#ffc9e6` |
| Lime | `#dcf58a` |
| Blue | `#c9e0ff` |
| Yellow | `#fff27a` |
| Lavender | `#ddd2ff` |
| Peach | `#ffd6bd` |

## 3D prompt palette

Seven colours used in the 3D object prompt template (`tokens.promptColors`).

| Token | Value |
| --- | --- |
| `hotPink` | `#FF2E7E` |
| `orange` | `#FF7A2F` |
| `lime` | `#C6F36B` |
| `skyBlue` | `#8EC5FF` |
| `lavender` | `#C9B6FF` |
| `yellow` | `#FFE45C` |
| `softPink` | `#FF8FC0` |

## Fonts

| Token | Typeface | Use |
| --- | --- | --- |
| Heading | Fredoka 600–700 | Website headlines, sentence case |
| Social | Bricolage Grotesque, extra bold, condensed | Social headlines, all caps, under six words |
| Body | Plus Jakarta Sans 400 | Body text; 600–700 for buttons, chips, labels |
| App | Lexend 500–700 | App screens (Event Tracker, Buddy apps) |

## Shapes & Radii

| Token | Value | Use |
| --- | --- | --- |
| `radii.base` | `1.5rem` (24px) | Base radius (`--radius`) |
| `radii.card` | `2rem` (32px) | Panels and cards |
| `radii.photo` | `1.25rem` (20px) | Photos inside cards (16–24px) |
| `radii.pill` | `999px` | Buttons, chips and inputs |
| `radii.app` | `1rem` (16px) | App kit cards (`rounded-app`) |

No thick outlines, no hard offset shadows — soft shadows only.

## Shadows

| Token | Value | Use |
| --- | --- | --- |
| `shadows.appXs` | `0px 2px 10px -2px rgb(31 18 53 / 0.04)` | Subtle app inputs / rows |
| `shadows.appSm` | `0px 4px 20px -2px rgb(31 18 53 / 0.05)` | Secondary app buttons / tab tracks |
| `shadows.appMd` | `0px 4px 20px -2px rgb(31 18 53 / 0.07)` | App cards |
| `shadows.appLg` | `0px 8px 28px -4px rgb(31 18 53 / 0.09)` | Elevated cards |
| `shadows.appXl` | `0px 12px 36px -4px rgb(31 18 53 / 0.12)` | Sheets, popovers, toasts |
| `shadows.glow` | `0px 4px 20px -2px rgb(240 32 143 / 0.28)` | Primary app CTA |
| `shadows.action` | `0px 8px 24px -4px rgb(240 32 143 / 0.4)` | Hover/emphasis on primary app CTA |

## Rules

- One pastel or one solid colour per post; hot pink is the highlight.
- Real campus photos always carry the photographer's credit.
- One 3D object per post at most.
- Sign every post with the @lifeatjntuh pill.
- Don't put text in the top 250px or bottom 300px of a story.
- Don't name admins — LifeOps credit goes to codenames.
