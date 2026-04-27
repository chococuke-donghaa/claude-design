# Naver Pay — DeFign Design System

Korea's leading mobile payment service, operated by NAVER. This design system covers **결제 (payment)**, **송금 (transfer)**, **자산 (asset management)**, **쇼핑 (shopping checkout)**, and **이벤트 (promotions)** across the Npay mobile app and embedded web surfaces (browser webviews inside Naver app and partner sites).

## Source materials

- **Figma file**: `디자인시스템_테스트용.fig` (mounted as virtual filesystem). Top-level structure:
  - `01_Foundation` — Color, Typography, Radius, Spacing, Icon, Logo
  - `02_Components` — overview
  - `03_Screens` — 15 real product screens (결제 4, 배송 2, 홈 2, 자산 3, 설정 1, 시스템상태 1, 이벤트 2)
  - `04_Writing` — UX writing tone & voice guide
  - `05_Reference`
  - `06_Lib_Icon`, `07_Lib_Button`, `08_Lib_Badge`, `09_Lib_Header`, `10_Lib_Tab`,
    `11_Lib_Chips`, `12_Lib_Layout`, `13_Lib_Input`, `14_Lib_Modal`, `15_Lib_Feedback`
- **Brand assets**: 5 SVG logos provided in `uploads/` and copied to `assets/`.
- **Fonts**: Pretendard (Regular / Medium / Bold) provided as `.woff2` and copied to `fonts/`.

## Index — what's in this folder

```
README.md                   ← this file
SKILL.md                    ← cross-compatible skill definition
colors_and_type.css         ← all CSS tokens (primitive + semantic)
fonts/                      ← Pretendard woff2 files (the ONLY UI font)
assets/                     ← Npay + NAVER logo SVGs
preview/                    ← design-system preview cards (registered for review)
ui_kits/
  npay_mobile/              ← interactive mobile app UI kit (375px base)
    README.md
    index.html              ← clickable prototype: Home → 송금 → 완료
    *.jsx                   ← reusable components
```

---

## CONTENT FUNDAMENTALS — voice & tone

### Vibe
Korean-only, financially careful, and warm. The voice is a **knowledgeable friend who's helping you handle money** — never a bank teller, never a marketing email. Three pillars (from `04_Writing`):
1. **친절 (kind)** — soften without being saccharine
2. **명확 (clear)** — name the thing, the amount, the next step
3. **간결 (concise)** — one sentence is usually enough

### Casing & sentence shape
- **~해요 conversational ending** is the house style. Avoid the more formal `~합니다`/`~되었습니다`.
  - ✅ "송금이 완료됐어요." / "다시 시도해 주세요." / "오늘 하루도 수고 많으셨어요."
  - ❌ "송금이 완료되었습니다." / "재시도하십시오."
- **Active voice over passive.** ✅ "최나현님께 50,000원을 보냈어요." ❌ "송금이 처리되었습니다."
- **Address the user with name + 님** when known ("최나현님께…"). Otherwise no second-person pronoun.
- **Korean only.** Replace English loanwords with native Korean:
  - Send → **보내기**, Charge → **충전**, Skip → **다음에 할게요**, Back → **뒤로**, Cancel → **취소** (always; never 아니오 / 뒤로)
- **CTAs start with a verb and name the action.** ✅ 송금하기 · 결제하기 · 가입 완료. ❌ 확인하기 (too generic when a specific verb fits).

### Status messages — the four canonical patterns
| Status   | Color token            | Pattern                                       | Example                                          |
| -------- | ---------------------- | --------------------------------------------- | ------------------------------------------------ |
| success  | `status/success` green | Past tense + the specific outcome             | `송금이 완료됐어요.` / `최나현님께 50,000원을 보냈어요.` |
| danger   | `status/danger` red    | Describe the **situation**, not the user      | `결제 정보를 불러오지 못했어요. 잠시 후 다시 시도해 주세요.` |
| warning  | `status/warning`       | Be **specific with numbers**                  | `한도가 1,000,000원 남았어요.`                       |
| info     | `status/info` blue     | Neutral fact + what to do                     | `본 거래는 Npay 결제로 이루어집니다.`                  |

### Empty states
State + next action. ✅ "아직 거래 내역이 없어요. 송금하면 여기에 표시돼요."

### Numbers, dates, times
- **Money**: `1,000원` / `1,234,567원` — comma every 3 digits, **한글 "원"** (not ₩, never KRW).
- **Date (relative, ≤7 days)**: `방금 · 3분 전 · 어제 · 3일 전`
- **Date (absolute, >7 days)**: `2026년 4월 24일 오후 3:42` for prose, or `2026. 1. 26.(월) 14:30` for tables/timestamps.
- **24-hour time** in tables; AM/PM (`오후`) prose-style only when natural.

### Emoji
Used **only inside the Writing guide itself** (💡 for tips). **Never in product UI.** No emoji decorations on cards, buttons, or labels.

---

## VISUAL FOUNDATIONS

### Aesthetic — strict flat, dense, Korean-financial
This is **not** Material 3 and **not** iOS spacious. The look is **flat surfaces separated by hairline 1px borders**, with high information density typical of Korean financial apps. Specifically:

- **No gradients.** Anywhere. Brand chips are flat fills.
- **No card drop-shadows.** Elevation is communicated by `--color-background-elevated` (#F6F8FA) and a `1px solid #EDEFF2` hairline.
- **No Material 3 surface tints** (#f2fded, #ecf7e7 — auto-tinted brand surfaces are forbidden).
- **No colored circular backgrounds behind icons** (no "icon coin" tropes).

### Color
**Two greens, never merged.** `npay-green #00DE5A` is the subsidiary brand and the **only** color allowed for primary CTAs and brand surfaces inside Npay. `naver-green #03C75A` is the parent NAVER brand and is reserved for surfaces that reference NAVER as a parent — Naver login button, "NAVER 회원혜택" links, NAVER ecosystem badges. They visually appear similar; that's the point. Do not pick whichever is convenient.

Status colors are saturated and used sparingly — body backgrounds stay white.

### Typography
**Pretendard exclusively.** Three weights: 400 / 500 / 700. Semantic scale: 32 / 24 / 20 / 16 / 14 / 13 / 12. Body default is **14px Regular** (the Korean financial-app norm — denser than iOS 17, denser than Material). Korean text gets a small negative letter-spacing (`-0.01em`) to tighten the reading rhythm.

### Spacing — 4pt base
`xs 4 · s 8 · m 12 · l 16 · xl 24 · 2xl 32 · 3xl 40`. Inside cards, prefer `m 12` between rows and `l 16` for section padding. Screen edges are `l 16`. Tap targets are 44px+ but **buttons themselves can be 36px tall** (small button) — the touch zone extends invisibly via padding.

### Backgrounds
Predominantly white (`#FFFFFF`). Elevated cards use `#F6F8FA`. **No imagery as background.** Promotional banners use a flat colored block + product imagery; never gradients across the screen. **No repeating patterns, no textures, no hand-drawn illustrations.** Photography (when present in 이벤트) is product-focused and lightly cool-toned but appears inside a contained card, never full-bleed under text.

### Borders
The single most important separation device. Hairline **1px solid #EDEFF2** between rows, between cards, and around inputs. Stronger borders (`#C8CACC`) only when an input is focused or a control is selected. Brand-colored borders (`#00DE5A`) appear on focused-and-valid inputs and selected primary chips.

### Corner radii — conservative
- **6px** — button (only)
- **8px** — card, input field
- **12px** — modal, large content card
- **16px** — large modal corners (top of bottom-sheet)
- **999px** — pill chip / capsule **only**

Do **not** default to 12–16px on every surface. A list row has **no radius**. A standalone card has 8px.

### Shadows / elevation
The system is **flat**. Two shadows exist for **transient overlays only**:
- `--shadow-overlay` (0 4px 16px rgba(0,0,0,0.08)) — toasts, tooltips
- `--shadow-modal` (0 8px 24px rgba(0,0,0,0.12)) — center modal cards floating over a dimmed scrim

Cards, list items, and headers **never** carry shadows.

### Animation & motion
Subtle and quick. Korean financial UI privileges **trust over delight** — bounces feel cheap when money is on screen. Defaults:
- **Press / tap**: 80ms scale to 0.97 + opacity to 0.85 (no color flash)
- **Page transitions**: 240ms ease-out slide-from-right (mobile native)
- **Bottom sheet**: 280ms cubic-bezier(0.32, 0.72, 0, 1) slide-up
- **Toast**: 200ms fade-in, 2400ms hold, 200ms fade-out
- **Loading**: skeleton blocks (NOT spinners) using a 1.4s gentle shimmer between `#F3F5F7` → `#EDEFF2` → `#F3F5F7`

### Interaction states
- **Hover** (web): background darkens by ~4% (`#F6F8FA` → `#EDEFF2`). No outlines.
- **Press**: scale 0.97 + 85% opacity. Text color does not shift.
- **Focus**: 2px outline in `--color-border-brand` for keyboard focus. Inputs also flip border to brand.
- **Disabled**: text → `#BBBBBD`; background → `#F6F8FA`; border stays default. **No** strikethrough, **no** italic.
- **Loading button**: keeps width fixed; replaces label with a 16px spinner in the same text color.

### Transparency & blur
Used very sparingly. **Modal scrim** is `rgba(0,0,0,0.6)` flat (no blur). Sticky headers under scroll **do** get a 20px backdrop-blur with `rgba(255,255,255,0.92)` — this is the only place blur is allowed.

### Layout rules (mobile)
- **375px base** (393px allowed, never narrower than 360px design width).
- **Screen padding**: 16px left/right.
- **Sticky top header**: 56px.
- **Sticky bottom CTA bar**: 88px (CTA 56px + 16px top + 16px home indicator).
- **Bottom tab bar** (when present): 56px.

---

## ICONOGRAPHY

### Brand marks — the 5 SVGs in `assets/`
- `IcNewNpayLogo.svg` — full Npay wordmark, default green on white
- `IcNewNpayLogo-brand.svg` — full Npay wordmark on brand-green surface (white)
- `IcNewNpayN.svg` — "N" mark only (square avatar, app icon contexts)
- `IcNewNpayPay.svg` — "Pay" wordmark (used in compositions where N is supplied separately)
- `IcNFLogo.svg` — Naver Financial corporate logo (footer / legal contexts only)

These are the **canonical marks**. Never recreate, recolor (except the supplied two-tone), or place on a colored background other than white or `--color-brand-primary`.

### UI icons
The Figma file ships an internal icon set — `IcSearch`, `IcClose`, `IcPlusThin`, `IcPlusBold`, `IcQMark`, `IcInputDelete`, `IcTopBack`, etc. (visible in METADATA component counts). They are **monochrome stroke icons, 1.5–2px stroke, 24px artboard, no colored backgrounds, no fills**. We have not extracted every UI-icon SVG into this skill; for prototype work, use a **CDN-hosted match** with the same visual properties — **Lucide** is the closest substitute (1.5px stroke, monochrome, 24px). Load from `https://unpkg.com/lucide@latest/dist/umd/lucide.js` or use the `lucide-static` SVG sprites.

> **⚠ Substitution flagged:** UI icons in this skill are rendered with **Lucide** as the closest CDN-available match. The real Npay icons live in `06_Lib_Icon` of the Figma file. If pixel parity matters, ask the user to export the icons from Figma and we'll swap them in.

**Forbidden icon systems** (non-negotiable for Npay work): Material Symbols, Material Icons, Heroicons, Font Awesome, emoji-as-icons.

### Emoji & unicode glyphs
**Not used in product UI.** Emoji appear only inside the internal Writing guide as authoring tips (💡). Unicode symbols (✓, ✕, →) are also avoided — use SVG icons instead so stroke weight stays consistent.

---

## A note on substitutions

| Asset       | Status                      |
| ----------- | --------------------------- |
| Pretendard  | ✅ Real woff2 supplied       |
| Brand logos | ✅ 5 SVGs supplied           |
| UI icons    | ⚠ Lucide substituted (CDN)  |
| Photography | ⚠ None — placeholders used  |

If you have the Npay icon SVGs or banner imagery, drop them into `assets/` and we'll re-link.
