---
name: naver-pay-design
description: Use this skill to generate well-branded interfaces and assets for Naver Pay (Npay), either for production or throwaway prototypes/mocks/etc. Contains essential design guidelines, colors, type, fonts, assets, and UI kit components for prototyping. Korean-only UI, Pretendard font, ~해요 tone, flat surfaces with hairline borders.
user-invocable: true
---

Read the README.md file within this skill, and explore the other available files.

If creating visual artifacts (slides, mocks, throwaway prototypes, etc), copy assets out and create static HTML files for the user to view. If working on production code, you can copy assets and read the rules here to become an expert in designing with this brand.

Critical rules (non-negotiable):
- Korean only. ~해요 conversational ending. Never English loanwords.
- Pretendard exclusively (woff2 in `fonts/`). Never fall back to Inter/Roboto/system-ui.
- Flat surfaces only. NO gradients, NO card drop-shadows, NO Material 3 surface tints.
- Separation = hairline 1px `#EDEFF2` borders. Card elevation = `#F6F8FA` background + hairline.
- Two greens, never merged: `#00DE5A` (npay-green, all primary CTAs) vs `#03C75A` (naver-green, ONLY for NAVER parent ecosystem context).
- Conservative radii: 6 (button) / 8 (card+input) / 12 (modal) / 16 (large modal) / 999 (pill chip only).
- Money: `1,000원` with comma + 한글 "원". Dates: `방금 / 3분 전` (≤7d) else `2026년 4월 24일 오후 3:42`.
- No emoji in product UI. Brand marks come from `assets/` SVGs only.

If the user invokes this skill without any other guidance, ask them what they want to build or design, ask some questions, and act as an expert designer who outputs HTML artifacts _or_ production code, depending on the need.
