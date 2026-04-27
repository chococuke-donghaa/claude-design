// ─────────────────────────────────────────────────────────────────────────────
// SpendReport — 소비리포트
//   V1 Snapshot  — overview: total + donut + category breakdown + month delta
//   V2 Story     — swipeable story cards (Instagram-style insights)
//   V3 Insight   — feed-of-cards: anomalies, peer comparison, savings nudges
// ─────────────────────────────────────────────────────────────────────────────

// ── Sub-brand header — Npay logo + "소비리포트" wordmark
function SpendReportHeader({ onBack, label = '소비리포트' }) {
  const logoSrc = (typeof window !== 'undefined' && window.__resources && window.__resources.npayLogo) || '../../assets/IcNewNpayLogo.svg';
  return (
    <div style={{
      height: 52, padding: '0 8px 0 4px', display: 'flex', alignItems: 'center', gap: 8,
      background: T.bg, position: 'sticky', top: 0, zIndex: 10,
    }}>
      <button onClick={onBack} style={{
        width: 44, height: 44, border: 0, background: 'transparent', cursor: 'pointer',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
      }} aria-label="뒤로">
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
          <path d="M12.5 4L6.5 10L12.5 16" stroke="#1E1E23" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </button>
      <img src={logoSrc} alt="Npay" style={{ height: 18, transform: 'translateY(1px)' }}/>
      <span style={{ fontSize: 15, fontWeight: 700, color: T.textPri, letterSpacing: '-0.01em' }}>{label}</span>
      <div style={{ flex: 1 }}/>
      <button style={{
        width: 44, height: 44, border: 0, background: 'transparent', cursor: 'pointer',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
      }} aria-label="공유">
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
          <path d="M10 13V3M10 3l-4 4M10 3l4 4M3 13v3a1 1 0 001 1h12a1 1 0 001-1v-3" stroke="#1E1E23" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </button>
    </div>
  );
}

// ── Shared spend data
const SPEND = {
  total: 1842300,
  prev:  2105400,           // last month
  budget: 2000000,
  byCat: [
    { id: 'food',   label: '음식점',   amount: 528400, count: 42, color: '#FF8A65', icon: '🍽️' },
    { id: 'cafe',   label: '카페·간식', amount: 184200, count: 31, color: '#FFCB3D', icon: '☕' },
    { id: 'mart',   label: '편의점·마트', amount: 312900, count: 28, color: '#7AC74F', icon: '🛒' },
    { id: 'shop',   label: '쇼핑',     amount: 421000, count: 14, color: '#7B61FF', icon: '🛍️' },
    { id: 'mob',    label: '교통',     amount: 142800, count: 38, color: '#4A9EFF', icon: '🚇' },
    { id: 'sub',    label: '구독·OTT', amount: 89000,  count: 6,  color: '#FF6F91', icon: '📺' },
    { id: 'etc',    label: '기타',     amount: 164000, count: 11, color: '#A8AEB5', icon: '✦'   },
  ],
};
const KRW = (n) => n.toLocaleString('ko-KR') + '원';
const KRWshort = (n) => {
  if (n >= 10000) return Math.round(n / 1000) / 10 + '만';
  if (n >= 1000)  return (n / 1000).toFixed(1) + '천';
  return n.toString();
};

// ── Donut chart (SVG, no deps)
function Donut({ size = 200, stroke = 28, segments }) {
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const total = segments.reduce((s, x) => s + x.value, 0);
  let offset = 0;
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} style={{ display: 'block' }}>
      <circle cx={size/2} cy={size/2} r={r} fill="none" stroke="#F2F4F7" strokeWidth={stroke}/>
      {segments.map((s, i) => {
        const dash = (s.value / total) * c;
        const dashArr = `${dash} ${c - dash}`;
        const dashOff = -offset;
        offset += dash;
        return (
          <circle key={i} cx={size/2} cy={size/2} r={r} fill="none"
            stroke={s.color} strokeWidth={stroke} strokeDasharray={dashArr} strokeDashoffset={dashOff}
            transform={`rotate(-90 ${size/2} ${size/2})`}
            strokeLinecap="butt"/>
        );
      })}
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// V1 — SNAPSHOT: month picker · donut · breakdown · month delta · top merchants
// ─────────────────────────────────────────────────────────────────────────────
function SnapshotVariant({ go }) {
  const delta = SPEND.total - SPEND.prev; // negative = saved
  const deltaPct = Math.round((delta / SPEND.prev) * 100);
  const savedAbs = Math.abs(delta);
  const isSaved = delta < 0;
  const budgetUsed = Math.min(100, Math.round((SPEND.total / SPEND.budget) * 100));
  const segments = SPEND.byCat.map(c => ({ value: c.amount, color: c.color }));

  return (
    <div style={{ background: T.bg, paddingBottom: 32 }}>
      {/* Month picker */}
      <div style={{ padding: '8px 16px 0', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 14 }}>
        <button style={{ width: 32, height: 32, border: 0, background: 'transparent', cursor: 'pointer', color: T.textTer, fontSize: 18 }}>‹</button>
        <span style={{ fontSize: 15, fontWeight: 700, color: T.textPri, letterSpacing: '-0.01em' }}>2026년 4월</span>
        <button style={{ width: 32, height: 32, border: 0, background: 'transparent', cursor: 'pointer', color: T.textTer, fontSize: 18 }}>›</button>
      </div>

      {/* Hero — total + donut */}
      <div style={{ marginTop: 10, padding: '24px 20px 28px', textAlign: 'center' }}>
        <div style={{ fontSize: 12, color: T.textSec, letterSpacing: '-0.01em' }}>이번 달 총 지출</div>
        <div style={{ marginTop: 6, fontSize: 32, fontWeight: 800, color: T.textPri, letterSpacing: '-0.03em' }}>{KRW(SPEND.total)}</div>
        <div style={{
          marginTop: 8, display: 'inline-flex', alignItems: 'center', gap: 4,
          padding: '4px 10px', borderRadius: 999, background: isSaved ? T.successBg : '#FFEAEB',
          fontSize: 12, fontWeight: 700, color: isSaved ? T.textBrand : T.danger,
        }}>
          <span style={{ fontSize: 11 }}>{isSaved ? '▼' : '▲'}</span>
          지난 달 대비 {KRW(savedAbs)} {isSaved ? '덜 썼어요' : '더 썼어요'} ({Math.abs(deltaPct)}%)
        </div>

        <div style={{ marginTop: 22, position: 'relative', display: 'flex', justifyContent: 'center' }}>
          <Donut size={200} stroke={26} segments={segments}/>
          <div style={{
            position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column',
            alignItems: 'center', justifyContent: 'center',
          }}>
            <span style={{ fontSize: 11, color: T.textSec }}>가장 많이 쓴 곳</span>
            <span style={{ marginTop: 2, fontSize: 18, fontWeight: 800, color: T.textPri, letterSpacing: '-0.01em' }}>음식점</span>
            <span style={{ marginTop: 2, fontSize: 12, color: T.textSec }}>28.7%</span>
          </div>
        </div>
      </div>

      {/* Budget bar */}
      <div style={{ margin: '0 16px', padding: '14px 16px', borderRadius: 12, background: T.bgElev, border: `1px solid ${T.border}` }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
          <span style={{ fontSize: 13, fontWeight: 700, color: T.textPri }}>이번 달 예산</span>
          <span style={{ fontSize: 12, color: T.textSec }}>{KRW(SPEND.total)} / {KRW(SPEND.budget)}</span>
        </div>
        <div style={{ marginTop: 10, height: 8, borderRadius: 4, background: '#E5E8EC', overflow: 'hidden', position: 'relative' }}>
          <div style={{ width: `${budgetUsed}%`, height: '100%', background: budgetUsed > 90 ? T.danger : T.npay, borderRadius: 4 }}/>
        </div>
        <div style={{ marginTop: 8, fontSize: 11, color: T.textSec }}>
          예산까지 <span style={{ color: T.textPri, fontWeight: 700 }}>{KRW(SPEND.budget - SPEND.total)}</span> 남았어요
        </div>
      </div>

      {/* Category breakdown */}
      <div style={{ padding: '24px 16px 0' }}>
        <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between' }}>
          <h3 style={{ margin: 0, fontSize: 15, fontWeight: 800, color: T.textPri, letterSpacing: '-0.01em' }}>카테고리별</h3>
          <span style={{ fontSize: 12, color: T.textSec }}>금액순 ↓</span>
        </div>
        <div style={{ marginTop: 12, display: 'flex', flexDirection: 'column' }}>
          {SPEND.byCat.map((c, i) => {
            const pct = (c.amount / SPEND.total) * 100;
            return (
              <div key={c.id} style={{
                padding: '14px 0', borderBottom: i < SPEND.byCat.length - 1 ? `1px solid ${T.border}` : 'none',
                display: 'flex', alignItems: 'center', gap: 12,
              }}>
                <div style={{
                  width: 36, height: 36, borderRadius: 10, background: c.color + '22',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16, flexShrink: 0,
                }}>{c.icon}</div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                    <span style={{ fontSize: 14, fontWeight: 700, color: T.textPri, letterSpacing: '-0.01em' }}>{c.label}</span>
                    <span style={{ fontSize: 14, fontWeight: 700, color: T.textPri, fontVariantNumeric: 'tabular-nums' }}>{KRW(c.amount)}</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 4 }}>
                    <div style={{ flex: 1, height: 4, borderRadius: 2, background: '#F2F4F7', overflow: 'hidden' }}>
                      <div style={{ width: `${pct}%`, height: '100%', background: c.color, borderRadius: 2 }}/>
                    </div>
                    <span style={{ fontSize: 11, color: T.textSec, minWidth: 36, textAlign: 'right' }}>{pct.toFixed(1)}%</span>
                  </div>
                  <div style={{ marginTop: 3, fontSize: 11, color: T.textTer }}>{c.count}건</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Top merchants */}
      <div style={{ padding: '28px 16px 0' }}>
        <h3 style={{ margin: 0, fontSize: 15, fontWeight: 800, color: T.textPri, letterSpacing: '-0.01em' }}>가장 많이 간 곳</h3>
        <div style={{ marginTop: 12, display: 'flex', flexDirection: 'column', gap: 10 }}>
          {[
            { rank: 1, name: '스타벅스 강남R점', cat: '카페·간식', amount: 87600, count: 14 },
            { rank: 2, name: '쿠팡',           cat: '쇼핑',     amount: 248000, count: 6  },
            { rank: 3, name: 'CU 역삼점',       cat: '편의점',   amount: 64200,  count: 18 },
          ].map(m => (
            <div key={m.rank} style={{
              padding: '12px 14px', borderRadius: 12, background: T.bgElev, border: `1px solid ${T.border}`,
              display: 'flex', alignItems: 'center', gap: 12,
            }}>
              <div style={{
                width: 32, height: 32, borderRadius: 8, background: T.textPri, color: '#fff',
                fontSize: 13, fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
              }}>{m.rank}</div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 14, fontWeight: 700, color: T.textPri, letterSpacing: '-0.01em', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{m.name}</div>
                <div style={{ fontSize: 11, color: T.textSec, marginTop: 2 }}>{m.cat} · {m.count}회 결제</div>
              </div>
              <div style={{ fontSize: 14, fontWeight: 800, color: T.textPri, fontVariantNumeric: 'tabular-nums' }}>{KRW(m.amount)}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// V2 — STORY: swipeable horizontal story cards (Instagram-stories style)
// ─────────────────────────────────────────────────────────────────────────────
function StoryVariant({ go }) {
  const [idx, setIdx] = React.useState(0);
  const stories = [
    { kind: 'cover',     bg: 'linear-gradient(165deg, #1E1E23 0%, #3A2E5A 100%)' },
    { kind: 'highlight', bg: 'linear-gradient(165deg, #FFCB3D 0%, #FF8A65 100%)' },
    { kind: 'topcat',    bg: 'linear-gradient(165deg, #03C75A 0%, #1AC88A 100%)' },
    { kind: 'delta',     bg: 'linear-gradient(165deg, #4A9EFF 0%, #7B61FF 100%)' },
    { kind: 'nudge',     bg: 'linear-gradient(165deg, #FFFFFF 0%, #F2F4F7 100%)' },
  ];
  const total = stories.length;
  const next = () => setIdx(i => Math.min(total - 1, i + 1));
  const prev = () => setIdx(i => Math.max(0, i - 1));
  const cur = stories[idx];
  const isLight = cur.kind === 'nudge';
  const ink = isLight ? '#1E1E23' : '#fff';
  const inkSec = isLight ? T.textSec : 'rgba(255,255,255,0.8)';

  return (
    <div style={{ background: T.bg, padding: '12px 16px 24px' }}>
      {/* Story frame */}
      <div style={{ position: 'relative', borderRadius: 20, overflow: 'hidden', height: 580, background: cur.bg }}>
        {/* Progress bars */}
        <div style={{ position: 'absolute', top: 12, left: 12, right: 12, display: 'flex', gap: 4, zIndex: 5 }}>
          {stories.map((_, i) => (
            <div key={i} style={{ flex: 1, height: 3, borderRadius: 2, background: 'rgba(255,255,255,0.25)', overflow: 'hidden' }}>
              <div style={{
                width: i < idx ? '100%' : i === idx ? '60%' : '0%',
                height: '100%', background: '#fff', transition: 'width 200ms',
              }}/>
            </div>
          ))}
        </div>

        {/* Tap zones */}
        <button onClick={prev} style={{ position: 'absolute', top: 0, bottom: 0, left: 0, width: '35%', border: 0, background: 'transparent', cursor: 'pointer', zIndex: 4 }} aria-label="이전"/>
        <button onClick={next} style={{ position: 'absolute', top: 0, bottom: 0, right: 0, width: '65%', border: 0, background: 'transparent', cursor: 'pointer', zIndex: 4 }} aria-label="다음"/>

        {/* Story content */}
        <div style={{ position: 'absolute', inset: 0, padding: '52px 28px 28px', display: 'flex', flexDirection: 'column', color: ink, zIndex: 1 }}>
          {cur.kind === 'cover' && (
            <>
              <div style={{ fontSize: 12, fontWeight: 800, color: T.npay, letterSpacing: '0.06em' }}>2026 · 4월호</div>
              <div style={{ marginTop: 14, fontSize: 32, fontWeight: 800, letterSpacing: '-0.03em', lineHeight: 1.15 }}>
                민수님의<br/>4월 소비<br/>리포트
              </div>
              <div style={{ marginTop: 18, fontSize: 14, color: inkSec, letterSpacing: '-0.01em' }}>
                5장의 카드로 한 달을<br/>요약했어요
              </div>
              <div style={{ flex: 1 }}/>
              <div style={{ fontSize: 12, color: inkSec }}>탭하면 다음 카드 →</div>
            </>
          )}
          {cur.kind === 'highlight' && (
            <>
              <div style={{ fontSize: 12, fontWeight: 800, letterSpacing: '0.06em', opacity: 0.85 }}>HIGHLIGHT</div>
              <div style={{ marginTop: 12, fontSize: 18, fontWeight: 700, letterSpacing: '-0.01em' }}>이번 달 발견</div>
              <div style={{ marginTop: 18, fontSize: 30, fontWeight: 800, letterSpacing: '-0.03em', lineHeight: 1.2 }}>
                커피값으로<br/>{KRWshort(SPEND.byCat[1].amount)}원<br/>썼어요 ☕
              </div>
              <div style={{ marginTop: 18, fontSize: 14, color: inkSec, lineHeight: 1.5 }}>
                31번 결제 · 평균 5,940원<br/>지난 달보다 12% 늘었어요
              </div>
              <div style={{ flex: 1 }}/>
              <div style={{
                padding: '14px 16px', background: 'rgba(255,255,255,0.18)', borderRadius: 14,
                display: 'flex', alignItems: 'center', gap: 12, backdropFilter: 'blur(8px)',
              }}>
                <span style={{ fontSize: 28 }}>☕</span>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 12, opacity: 0.85 }}>가장 자주 간 곳</div>
                  <div style={{ fontSize: 15, fontWeight: 700, marginTop: 2 }}>스타벅스 강남R점 · 14회</div>
                </div>
              </div>
            </>
          )}
          {cur.kind === 'topcat' && (
            <>
              <div style={{ fontSize: 12, fontWeight: 800, letterSpacing: '0.06em', opacity: 0.85 }}>TOP CATEGORY</div>
              <div style={{ marginTop: 12, fontSize: 18, fontWeight: 700, letterSpacing: '-0.01em' }}>가장 많이 쓴 곳</div>
              <div style={{ marginTop: 16, display: 'flex', alignItems: 'baseline', gap: 8 }}>
                <span style={{ fontSize: 56 }}>🍽️</span>
                <div>
                  <div style={{ fontSize: 32, fontWeight: 800, letterSpacing: '-0.03em', lineHeight: 1.1 }}>음식점</div>
                  <div style={{ fontSize: 18, fontWeight: 700, marginTop: 4 }}>{KRW(SPEND.byCat[0].amount)}</div>
                </div>
              </div>
              <div style={{ marginTop: 16, fontSize: 14, color: inkSec, lineHeight: 1.5 }}>
                전체의 <b style={{ color: '#fff' }}>28.7%</b><br/>42번 외식했어요
              </div>
              <div style={{ flex: 1 }}/>
              {/* Mini bar comparison */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {SPEND.byCat.slice(0, 3).map((c, i) => (
                  <div key={c.id} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <span style={{ width: 80, fontSize: 13 }}>{c.icon} {c.label}</span>
                    <div style={{ flex: 1, height: 8, borderRadius: 4, background: 'rgba(255,255,255,0.25)', overflow: 'hidden' }}>
                      <div style={{ width: `${(c.amount / SPEND.byCat[0].amount) * 100}%`, height: '100%', background: '#fff', borderRadius: 4 }}/>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}
          {cur.kind === 'delta' && (
            <>
              <div style={{ fontSize: 12, fontWeight: 800, letterSpacing: '0.06em', opacity: 0.85 }}>VS LAST MONTH</div>
              <div style={{ marginTop: 12, fontSize: 18, fontWeight: 700, letterSpacing: '-0.01em' }}>지난 달보다</div>
              <div style={{ marginTop: 28, fontSize: 80, fontWeight: 800, letterSpacing: '-0.04em', lineHeight: 1 }}>
                ▼12.5%
              </div>
              <div style={{ marginTop: 14, fontSize: 18, fontWeight: 700, letterSpacing: '-0.01em' }}>
                {KRW(Math.abs(SPEND.total - SPEND.prev))} 덜 썼어요 👏
              </div>
              <div style={{ marginTop: 12, fontSize: 14, color: inkSec, lineHeight: 1.5 }}>
                특히 쇼핑이 36% 줄었어요<br/>잘하고 있어요!
              </div>
              <div style={{ flex: 1 }}/>
            </>
          )}
          {cur.kind === 'nudge' && (
            <>
              <div style={{ fontSize: 12, fontWeight: 800, color: T.textBrand, letterSpacing: '0.06em' }}>다음 달 예측</div>
              <div style={{ marginTop: 12, fontSize: 28, fontWeight: 800, letterSpacing: '-0.03em', lineHeight: 1.2 }}>
                이대로면 5월엔<br/>약 175만원
              </div>
              <div style={{ marginTop: 14, fontSize: 14, color: inkSec, lineHeight: 1.5 }}>
                구독 6개 중 2개를 정리하면<br/><b style={{ color: T.textPri }}>월 18,000원</b> 더 절약할 수 있어요
              </div>
              <div style={{ flex: 1 }}/>
              <button style={{
                width: '100%', height: 52, borderRadius: 10, background: T.npay, border: 0,
                fontSize: 16, fontWeight: 800, color: T.textPri, fontFamily: T.font, cursor: 'pointer',
              }}>구독 정리하러 가기</button>
              <button style={{
                marginTop: 8, width: '100%', height: 44, borderRadius: 10, background: 'transparent', border: 0,
                fontSize: 13, fontWeight: 600, color: T.textSec, fontFamily: T.font, cursor: 'pointer',
              }}>리포트 전체 보기</button>
            </>
          )}
        </div>
      </div>

      {/* Page hint */}
      <div style={{ marginTop: 14, textAlign: 'center', fontSize: 12, color: T.textSec }}>
        {idx + 1} / {total}
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// V3 — INSIGHT: AI cards feed (anomaly · peer · saving)
// ─────────────────────────────────────────────────────────────────────────────
function InsightVariant({ go }) {
  return (
    <div style={{ background: T.bg, paddingBottom: 32 }}>
      {/* Compact total + sparkline */}
      <div style={{ padding: '8px 16px 0' }}>
        <div style={{
          padding: '18px 18px', borderRadius: 16, background: T.textPri, color: '#fff',
          display: 'flex', alignItems: 'center', gap: 16,
        }}>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 11, opacity: 0.7, letterSpacing: '0.04em', fontWeight: 700 }}>4월 지출</div>
            <div style={{ marginTop: 6, fontSize: 24, fontWeight: 800, letterSpacing: '-0.02em' }}>{KRW(SPEND.total)}</div>
            <div style={{ marginTop: 4, fontSize: 12, color: T.npay, fontWeight: 700 }}>▼ 지난 달보다 26.3만원</div>
          </div>
          {/* Mini sparkline */}
          <svg width="80" height="44" viewBox="0 0 80 44" fill="none" style={{ flexShrink: 0 }}>
            <polyline points="2,30 14,22 26,28 38,16 50,20 62,12 74,18" stroke="#03C75A" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
            <polyline points="2,30 14,22 26,28 38,16 50,20 62,12 74,18 74,42 2,42" fill="#03C75A" fillOpacity="0.18" stroke="none"/>
            <circle cx="74" cy="18" r="3" fill="#03C75A"/>
          </svg>
        </div>
      </div>

      {/* Insight feed */}
      <div style={{ padding: '20px 16px 0' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 11, fontWeight: 800, color: T.textBrand, letterSpacing: '0.06em' }}>
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
            <path d="M6 1l1.5 3.5L11 6l-3.5 1.5L6 11 4.5 7.5 1 6l3.5-1.5z" fill="#009E3F"/>
          </svg>
          AI 인사이트
        </div>
        <h3 style={{ margin: '6px 0 0', fontSize: 18, fontWeight: 800, color: T.textPri, letterSpacing: '-0.02em' }}>
          이번 달 발견 7가지
        </h3>

        <div style={{ marginTop: 14, display: 'flex', flexDirection: 'column', gap: 10 }}>
          {/* Anomaly card */}
          <div style={{
            padding: 16, borderRadius: 14, background: '#FFF6E5', border: '1px solid #FFD480',
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 11, fontWeight: 800, color: '#B35900', letterSpacing: '0.04em' }}>
              <span>⚠</span> ANOMALY
            </div>
            <div style={{ marginTop: 6, fontSize: 16, fontWeight: 800, color: T.textPri, letterSpacing: '-0.02em', lineHeight: 1.3 }}>
              구독 6개에서 18,000원이<br/>중복으로 빠지고 있어요
            </div>
            <div style={{ marginTop: 8, fontSize: 12, color: T.textSec, lineHeight: 1.5 }}>
              넷플릭스 · 디즈니+ · 왓챠 — OTT 3개를 동시에 사용 중
            </div>
            <div style={{ marginTop: 12, display: 'flex', gap: 8 }}>
              <button style={{
                padding: '8px 14px', borderRadius: 8, background: T.textPri, color: '#fff',
                border: 0, fontSize: 13, fontWeight: 700, fontFamily: T.font, cursor: 'pointer',
              }}>구독 정리하기</button>
              <button style={{
                padding: '8px 14px', borderRadius: 8, background: 'transparent', color: T.textSec,
                border: 0, fontSize: 13, fontWeight: 600, fontFamily: T.font, cursor: 'pointer',
              }}>나중에</button>
            </div>
          </div>

          {/* Peer comparison */}
          <div style={{ padding: 16, borderRadius: 14, background: T.bgElev, border: `1px solid ${T.border}` }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 11, fontWeight: 800, color: T.textBrand, letterSpacing: '0.04em' }}>
              <span>👥</span> PEER
            </div>
            <div style={{ marginTop: 6, fontSize: 16, fontWeight: 800, color: T.textPri, letterSpacing: '-0.02em', lineHeight: 1.3 }}>
              또래 평균보다 카페에<br/>2.4배 더 쓰고 있어요
            </div>
            <div style={{ marginTop: 10, display: 'flex', alignItems: 'center', gap: 12 }}>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 11, color: T.textSec, marginBottom: 4 }}>나</div>
                <div style={{ height: 8, borderRadius: 4, background: '#E5E8EC', overflow: 'hidden' }}>
                  <div style={{ width: '90%', height: '100%', background: T.npay }}/>
                </div>
                <div style={{ marginTop: 4, fontSize: 12, fontWeight: 700, color: T.textPri }}>184,200원</div>
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 11, color: T.textSec, marginBottom: 4 }}>또래 평균 (27세)</div>
                <div style={{ height: 8, borderRadius: 4, background: '#E5E8EC', overflow: 'hidden' }}>
                  <div style={{ width: '38%', height: '100%', background: T.textTer }}/>
                </div>
                <div style={{ marginTop: 4, fontSize: 12, fontWeight: 700, color: T.textSec }}>76,800원</div>
              </div>
            </div>
          </div>

          {/* Saving streak */}
          <div style={{
            padding: 16, borderRadius: 14, background: T.successBg, border: '1px solid #91F2AD',
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 11, fontWeight: 800, color: T.textBrand, letterSpacing: '0.04em' }}>
              <span>🔥</span> STREAK
            </div>
            <div style={{ marginTop: 6, fontSize: 16, fontWeight: 800, color: T.textPri, letterSpacing: '-0.02em', lineHeight: 1.3 }}>
              3개월 연속 예산 안에서<br/>지출 중이에요
            </div>
            <div style={{ marginTop: 10, display: 'flex', gap: 6 }}>
              {['2월', '3월', '4월'].map((m, i) => (
                <div key={i} style={{
                  flex: 1, padding: '8px 0', borderRadius: 8, background: '#fff',
                  textAlign: 'center', fontSize: 11, fontWeight: 700, color: T.textBrand,
                  border: `1px solid #91F2AD`,
                }}>✓ {m}</div>
              ))}
            </div>
          </div>

          {/* Goal progress */}
          <div style={{ padding: 16, borderRadius: 14, background: T.bgElev, border: `1px solid ${T.border}` }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 11, fontWeight: 800, color: '#7B61FF', letterSpacing: '0.04em' }}>
              <span>🎯</span> GOAL
            </div>
            <div style={{ marginTop: 6, fontSize: 16, fontWeight: 800, color: T.textPri, letterSpacing: '-0.02em', lineHeight: 1.3 }}>
              여행 자금 목표 달성률 <span style={{ color: '#7B61FF' }}>68%</span>
            </div>
            <div style={{ marginTop: 12, height: 10, borderRadius: 5, background: '#E5E8EC', overflow: 'hidden' }}>
              <div style={{ width: '68%', height: '100%', background: 'linear-gradient(90deg, #7B61FF, #4A9EFF)', borderRadius: 5 }}/>
            </div>
            <div style={{ marginTop: 8, display: 'flex', justifyContent: 'space-between', fontSize: 12, color: T.textSec }}>
              <span><b style={{ color: T.textPri }}>2,040,000원</b> / 3,000,000원</span>
              <span>11월까지</span>
            </div>
          </div>

          {/* Show more */}
          <button style={{
            marginTop: 4, padding: '14px', borderRadius: 12, background: 'transparent',
            border: `1px solid ${T.border}`, fontSize: 13, fontWeight: 700, color: T.textPri,
            fontFamily: T.font, cursor: 'pointer',
          }}>인사이트 3개 더 보기</button>
        </div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
function SpendReportScreen({ go, variant = 'snapshot' }) {
  let body;
  if      (variant === 'story')   body = <StoryVariant   go={go}/>;
  else if (variant === 'insight') body = <InsightVariant go={go}/>;
  else                            body = <SnapshotVariant go={go}/>;

  return (
    <div style={{ background: T.bg, minHeight: '100%' }}>
      <SpendReportHeader onBack={() => go('pay')} label="소비리포트"/>
      {body}
    </div>
  );
}

Object.assign(window, { SpendReportScreen });
