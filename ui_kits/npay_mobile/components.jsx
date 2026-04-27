// components.jsx — Naver Pay UI primitives
// Pretendard, flat surfaces, hairline borders, conservative radii.

const T = {
  // Color
  bg: '#FFFFFF',
  bgElev: '#F6F8FA',
  bgSubtle: '#F3F5F7',
  textPri: '#1E1E23',
  textSec: '#767678',
  textTer: '#AAAAAC',
  textDis: '#BBBBBD',
  textBrand: '#09AB49',
  textDanger: '#F73631',
  textLink: '#007EFF',
  border: '#EDEFF2',
  borderStrong: '#C8CACC',
  borderBrand: '#00DE5A',
  npay: '#00DE5A',
  naver: '#03C75A',
  successBg: '#DEFAE4',
  dangerBg: '#FFEAEB',
  // Type
  font: 'Pretendard, -apple-system, "Apple SD Gothic Neo", sans-serif',
};

// ── Header — sticky top bar, 56h, hairline divider
function Header({ title, onBack, right }) {
  return (
    <div style={{
      height: 56, padding: '0 8px 0 4px', display: 'flex', alignItems: 'center',
      borderBottom: `1px solid ${T.border}`, background: T.bg, position: 'sticky', top: 0, zIndex: 10,
    }}>
      <button onClick={onBack} style={{
        width: 44, height: 44, border: 0, background: 'transparent', cursor: onBack ? 'pointer' : 'default',
        display: 'flex', alignItems: 'center', justifyContent: 'center', visibility: onBack ? 'visible' : 'hidden',
      }} aria-label="뒤로">
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
          <path d="M12.5 4L6.5 10L12.5 16" stroke="#1E1E23" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </button>
      <div style={{ flex: 1, fontSize: 17, fontWeight: 700, color: T.textPri, letterSpacing: '-0.01em', textAlign: 'center', marginRight: onBack ? 44 : 0 }}>{title}</div>
      {right}
    </div>
  );
}

// ── BrandHeader — main-tab top bar: "Npay {tab}" wordmark + bell/more (52h)
function BrandHeader({ tab, assetBase = '../../assets' }) {
  const logoSrc = (typeof window !== 'undefined' && window.__resources && window.__resources.npayLogo) || `${assetBase}/IcNewNpayLogo.svg`;
  return (
    <div style={{
      height: 52, padding: '0 16px', display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      background: T.bg, position: 'sticky', top: 0, zIndex: 10,
    }}>
      <div style={{ display: 'flex', alignItems: 'baseline', gap: 6 }}>
        <img src={logoSrc} alt="Naver Pay" style={{ height: 20, transform: 'translateY(2px)' }}/>
        {tab && <span style={{ fontSize: 18, fontWeight: 700, color: T.textPri, letterSpacing: '-0.02em' }}>{tab}</span>}
      </div>
      <div style={{ display: 'flex', gap: 14 }}>
        <Icon name="bell"/>
        <Icon name="more"/>
      </div>
    </div>
  );
}

// ── Button — primary fill (npay-green) or stroke
function Button({ children, kind = 'fill', size = 'large', disabled, onClick, full, brand = 'npay' }) {
  const heights = { large: 56, medium: 48, small: 36 };
  const fontSizes = { large: 16, medium: 15, small: 13 };
  const padX = { large: 24, medium: 20, small: 12 };
  const fillColor = brand === 'naver' ? T.naver : T.npay;
  const fillText = brand === 'naver' ? '#fff' : T.textPri;
  let bg, color, border = 'none';
  if (kind === 'fill') {
    bg = disabled ? T.bgSubtle : fillColor;
    color = disabled ? T.textDis : fillText;
  } else {
    bg = disabled ? T.bgElev : T.bg;
    color = disabled ? T.textTer : T.textPri;
    border = `1px solid ${disabled ? T.border : T.borderStrong}`;
  }
  return (
    <button onClick={disabled ? undefined : onClick} disabled={disabled} style={{
      height: heights[size], padding: `0 ${padX[size]}px`, fontSize: fontSizes[size],
      fontWeight: 700, fontFamily: T.font, letterSpacing: '-0.01em',
      background: bg, color, border, borderRadius: 6,
      cursor: disabled ? 'default' : 'pointer', width: full ? '100%' : 'auto',
      display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 6,
      transition: 'transform 80ms, opacity 80ms',
    }}
    onMouseDown={e => !disabled && (e.currentTarget.style.transform = 'scale(0.97)', e.currentTarget.style.opacity = '0.85')}
    onMouseUp={e => (e.currentTarget.style.transform = '', e.currentTarget.style.opacity = '')}
    onMouseLeave={e => (e.currentTarget.style.transform = '', e.currentTarget.style.opacity = '')}
    >{children}</button>
  );
}

// ── Input — 48h, 8px radius, brand border on focus
function Input({ value, onChange, placeholder, suffix, error, autoFocus, type = 'text', align = 'left', big }) {
  const [focused, setFocused] = React.useState(false);
  return (
    <div>
      <div style={{
        height: 48, padding: '0 14px', borderRadius: 8,
        border: `${focused ? 1.5 : 1}px solid ${error ? T.textDanger : focused ? T.borderBrand : T.borderStrong}`,
        background: T.bg, display: 'flex', alignItems: 'center', gap: 6,
      }}>
        <input
          type={type} value={value} onChange={e => onChange?.(e.target.value)}
          placeholder={placeholder} autoFocus={autoFocus}
          onFocus={() => setFocused(true)} onBlur={() => setFocused(false)}
          style={{
            flex: 1, border: 0, outline: 'none', background: 'transparent',
            fontFamily: T.font, fontSize: big ? 22 : 15, fontWeight: big ? 700 : 400,
            color: T.textPri, letterSpacing: '-0.01em', textAlign: align, minWidth: 0, padding: 0,
          }}
        />
        {suffix && <span style={{ fontSize: 14, color: T.textSec, fontWeight: 400 }}>{suffix}</span>}
      </div>
      {error && <div style={{ fontSize: 12, color: T.textDanger, marginTop: 6 }}>{error}</div>}
    </div>
  );
}

// ── ListRow — transaction / contact row with hairline
function ListRow({ avatar, avatarBg = T.bgSubtle, title, subtitle, amount, amountColor, sub, onClick, last }) {
  return (
    <div onClick={onClick} style={{
      display: 'flex', alignItems: 'center', gap: 12, padding: '14px 16px',
      borderBottom: last ? 0 : `1px solid ${T.border}`, cursor: onClick ? 'pointer' : 'default', background: T.bg,
    }}>
      <div style={{
        width: 36, height: 36, borderRadius: '50%', background: avatarBg, color: T.textSec,
        display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: 13, flexShrink: 0,
      }}>{avatar}</div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontSize: 14, fontWeight: 500, color: T.textPri, letterSpacing: '-0.01em', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{title}</div>
        {subtitle && <div style={{ fontSize: 12, color: T.textSec, marginTop: 2 }}>{subtitle}</div>}
      </div>
      {amount !== undefined && (
        <div style={{ textAlign: 'right' }}>
          <div style={{ fontSize: 15, fontWeight: 700, color: amountColor || T.textPri, letterSpacing: '-0.01em' }}>{amount}</div>
          {sub && <div style={{ fontSize: 11, color: T.textTer, marginTop: 2 }}>{sub}</div>}
        </div>
      )}
    </div>
  );
}

// ── BottomTab — canonical 5-slot Naver Pay bottom nav (Pay/Point/Stock/Finance/Estate)
//    Uses Figma-exported tab SVGs (icon + Korean label baked in, 42×43 native).
//    `assetBase` defaults to '../../assets' for ui_kits use; pass '../assets' from preview/.
function BottomTab({ active = 'pay', onChange = () => {}, assetBase = '../../assets' }) {
  const tabs = [
    { id: 'pay',     name: 'Pay' },
    { id: 'point',   name: 'Point' },
    { id: 'stock',   name: 'Stock' },
    { id: 'finance', name: 'Finance' },
    { id: 'estate',  name: 'Estate' },
  ];
  return (
    <div role="tablist" aria-label="Naver Pay primary nav" style={{
      height: 64, background: T.bg, borderTop: `1px solid ${T.border}`,
      display: 'flex', alignItems: 'center', justifyContent: 'space-around',
      padding: '6px 4px', flexShrink: 0,
    }}>
      {tabs.map(t => {
        const isActive = active === t.id;
        const state = isActive ? 'active' : 'inactive';
        const resKey = `tab${t.name}${isActive ? 'A' : 'I'}`;
        const src = (typeof window !== 'undefined' && window.__resources && window.__resources[resKey]) || `${assetBase}/tab/${t.name}-${state}.svg`;
        return (
          <button
            key={t.id}
            role="tab"
            aria-selected={isActive}
            aria-label={t.name}
            onClick={() => onChange(t.id)}
            style={{
              flex: 1, height: '100%', background: 'transparent', border: 0, padding: 0, cursor: 'pointer',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}
          >
            <img src={src} alt="" style={{ width: 50, height: 51, display: 'block', pointerEvents: 'none' }}/>
          </button>
        );
      })}
    </div>
  );
}

// ── Toast — dark pill, auto-dismisses
function Toast({ message, action, onAction, visible }) {
  if (!visible) return null;
  return (
    <div style={{
      position: 'absolute', left: 16, right: 16, bottom: 80, zIndex: 100,
      background: '#1E1E23', color: '#fff', padding: '14px 16px', borderRadius: 8,
      fontSize: 14, fontWeight: 500, letterSpacing: '-0.01em',
      display: 'flex', alignItems: 'center', gap: 10,
      boxShadow: '0 4px 16px rgba(0,0,0,0.18)',
    }}>
      <span style={{ flex: 1 }}>{message}</span>
      {action && <button onClick={onAction} style={{ background: 'transparent', border: 0, color: '#91F2AD', fontWeight: 700, fontSize: 14, cursor: 'pointer' }}>{action}</button>}
    </div>
  );
}

// ── Card — flat elevated surface
function Card({ children, style }) {
  return (
    <div style={{
      background: T.bgElev, borderRadius: 8, border: `1px solid ${T.border}`, padding: 16, ...style,
    }}>{children}</div>
  );
}

// ── Chip — pill, selectable
function Chip({ children, selected, onClick }) {
  return (
    <span onClick={onClick} style={{
      padding: '7px 14px', fontSize: 13, fontWeight: selected ? 700 : 500,
      borderRadius: 999, border: `1px solid ${selected ? T.npay : T.borderStrong}`,
      background: selected ? T.npay : T.bg, color: T.textPri,
      cursor: 'pointer', userSelect: 'none', whiteSpace: 'nowrap',
    }}>{children}</span>
  );
}

// ── Badge — small, dense
function Badge({ children, kind = 'npay' }) {
  const styles = {
    npay:   { bg: T.npay,    fg: T.textPri },
    naver:  { bg: T.naver,   fg: '#fff' },
    danger: { bg: T.dangerBg, fg: '#E61E19' },
    new:    { bg: T.textDanger, fg: '#fff' },
    dark:   { bg: '#1E1E23', fg: '#fff' },
  }[kind];
  return <span style={{
    padding: '3px 8px', fontSize: 11, fontWeight: 700, borderRadius: 4, lineHeight: 1.2,
    background: styles.bg, color: styles.fg, letterSpacing: '-0.01em',
  }}>{children}</span>;
}

Object.assign(window, { T, Header, BrandHeader, Button, Input, ListRow, BottomTab, Toast, Card, Chip, Badge });
