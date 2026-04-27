# Naver Pay — Mobile UI Kit (npay_mobile)

Interactive recreation of the Npay app's core flows at 375×812 mobile base.

## Screens covered
1. **Home (홈)** — balance card, quick actions, transaction list
2. **송금 (Transfer)** — recipient + amount entry
3. **송금 완료 (Transfer success)** — success state
4. **결제 (Pay)** — QR / barcode payment screen
5. **자산 (Assets)** — accounts overview

## Files
- `index.html` — entry; click-thru prototype
- `app.jsx` — screen state machine
- `components.jsx` — Header, BottomTab, Button, Input, ListRow, Toast, BottomSheet
- `screens.jsx` — Home / Transfer / Success / Pay / Assets
- `device.jsx` — iOS-style frame using the starter component

## Notes
- All copy is Korean and uses `~해요` tone per the writing guide.
- Brand color `#00DE5A` for primary actions; `#03C75A` reserved for NAVER login (shown on Assets screen).
- Icons are Lucide (CDN substitute for the real Npay icon set in `/06_Lib_Icon`).
