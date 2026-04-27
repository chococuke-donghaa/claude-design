// ─────────────────────────────────────────────────────────────────────────────
// Insurance — 보험비교 hub (general, not auto-specific)
//   V1 Hub        — discovery-first: persona row + savings stat + category grid + popular carousel
//   V2 Wizard     — 30초 추천: quiz-style picker, recommended products w/ savings, social proof
//   V3 Editorial  — magazine-style: cover story + topic articles + sticky bottom CTA
// ─────────────────────────────────────────────────────────────────────────────

// ── Sub-brand header — Npay logo + "보험" wordmark + page label
function InsuranceHeader({ onBack, label = '보험비교' }) {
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
      <span style={{ fontSize: 16, fontWeight: 700, color: T.textPri, letterSpacing: '-0.01em' }}>보험</span>
      <div style={{ width: 1, height: 14, background: T.border }}/>
      <span style={{ fontSize: 15, fontWeight: 600, color: T.textPri, letterSpacing: '-0.01em' }}>{label}</span>
      <div style={{ flex: 1 }}/>
      <button style={{
        width: 44, height: 44, border: 0, background: 'transparent', cursor: 'pointer',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
      }} aria-label="검색">
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
          <circle cx="9" cy="9" r="5.5" stroke="#1E1E23" strokeWidth="1.6"/>
          <path d="M13 13l4 4" stroke="#1E1E23" strokeWidth="1.6" strokeLinecap="round"/>
        </svg>
      </button>
    </div>
  );
}

// ── Mascot — round friendly bell-bot
function Mascot({ size = 44 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 44 44" fill="none">
      <path d="M22 6c-5 0-9 4-9 9v8.5l-2.5 4.5h23L31 23.5V15c0-5-4-9-9-9z" fill="#FFCB3D" stroke="#1E1E23" strokeWidth="1.4" strokeLinejoin="round"/>
      <path d="M19 31a3 3 0 006 0" fill="#FFCB3D" stroke="#1E1E23" strokeWidth="1.4"/>
      <ellipse cx="18.5" cy="18" rx="1.4" ry="1.8" fill="#1E1E23"/>
      <ellipse cx="25.5" cy="18" rx="1.4" ry="1.8" fill="#1E1E23"/>
      <path d="M19 22.5c.8 1 2 1.5 3 1.5s2.2-.5 3-1.5" stroke="#1E1E23" strokeWidth="1.3" strokeLinecap="round"/>
      <circle cx="16.5" cy="22" r="1.2" fill="#FF8A8A" opacity="0.6"/>
      <circle cx="27.5" cy="22" r="1.2" fill="#FF8A8A" opacity="0.6"/>
      <path d="M35 8l1.2 2.5L38.5 12l-2.3 1.2L35 15.5l-1.2-2.3L31.5 12l2.3-1.2z" fill="#03C75A"/>
    </svg>
  );
}

// ── Mascot banner — branded promo nudge
function MascotBanner({ title = '도움되는 보험 꿀팁을 알려드릴까요?', cta = '보험 소식 알림 받기' }) {
  return (
    <div style={{
      margin: '0 16px', padding: '12px 14px', borderRadius: 12, background: T.bgElev,
      border: `1px solid ${T.border}`, display: 'flex', alignItems: 'center', gap: 10,
    }}>
      <Mascot size={40}/>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontSize: 12, color: T.textSec, letterSpacing: '-0.01em' }}>{title}</div>
        <div style={{ fontSize: 14, fontWeight: 700, color: T.textPri, marginTop: 2, display: 'flex', alignItems: 'center', gap: 4 }}>
          {cta} <span style={{ color: T.textTer }}>›</span>
        </div>
      </div>
      <button aria-label="닫기" style={{
        width: 28, height: 28, border: 0, background: 'transparent', cursor: 'pointer',
        color: T.textTer, fontSize: 18, lineHeight: 1, padding: 0,
      }}>×</button>
    </div>
  );
}

// Shared category data (used across variants in different forms)
const CATEGORIES = [
  { id: 'auto',     icon: '🚗', label: '자동차',    sub: '월 65,800원~',  hot: true  },
  { id: 'medical',  icon: '🏥', label: '실손의료',  sub: '월 12,400원~',  hot: true  },
  { id: 'pet',      icon: '🐶', label: '반려동물',  sub: '월 14,200원~'              },
  { id: 'travel',   icon: '✈️', label: '여행자',    sub: '하루 1,500원~'             },
  { id: 'driver',   icon: '🛡️', label: '운전자',    sub: '연 12,000원~'              },
  { id: 'cancer',   icon: '🎗️', label: '암보험',    sub: '월 18,900원~'              },
  { id: 'dental',   icon: '🦷', label: '치아',      sub: '월 9,800원~'   ,  isNew: true },
  { id: 'micro',    icon: '✨', label: '소액·단기', sub: '하루 300원~'   ,  isNew: true },
];

// ─────────────────────────────────────────────────────────────────────────────
// V1 — HUB: persona row · savings stat · category grid · popular carousel · saved
// ─────────────────────────────────────────────────────────────────────────────
function HubVariant({ go }) {
  return (
    <div style={{ background: T.bg, paddingBottom: 32 }}>
      {/* Persona row */}
      <div style={{ padding: '8px 16px 0', display: 'flex', alignItems: 'center', gap: 10 }}>
        <div style={{
          width: 36, height: 36, borderRadius: '50%', background: T.successBg, color: T.textBrand,
          display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: 14, flexShrink: 0,
        }}>민</div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontSize: 13, color: T.textSec, letterSpacing: '-0.01em' }}>김민수님께 추천하는 보험</div>
          <div style={{ fontSize: 14, fontWeight: 700, color: T.textPri, marginTop: 1 }}>
            27세 · 1인 가구 · 운전 시작 <span style={{ color: T.textTer, fontWeight: 400, marginLeft: 4 }}>편집 ›</span>
          </div>
        </div>
      </div>

      {/* Savings stat — soft hero */}
      <div style={{ margin: '14px 16px 0', padding: '20px 18px', borderRadius: 18, background: 'linear-gradient(135deg, #F3FFF7 0%, #ECF7FF 100%)', border: `1px solid #C4F0D4` }}>
        <div style={{ fontSize: 12, fontWeight: 700, color: T.textBrand, letterSpacing: '0.04em' }}>WELCOME BACK</div>
        <div style={{ marginTop: 6, fontSize: 22, fontWeight: 800, color: T.textPri, letterSpacing: '-0.02em', lineHeight: 1.25 }}>
          비교만 해도<br/><span style={{ color: T.textBrand }}>평균 18.4만원</span> 아껴요
        </div>
        <div style={{ marginTop: 12, display: 'flex', gap: 16, fontSize: 12, color: T.textSec }}>
          <div><span style={{ color: T.textPri, fontWeight: 700 }}>11</span>개 보험사</div>
          <div><span style={{ color: T.textPri, fontWeight: 700 }}>284만</span>명이 비교</div>
          <div><span style={{ color: T.textPri, fontWeight: 700 }}>1분</span> 소요</div>
        </div>
      </div>

      {/* Category grid */}
      <div style={{ padding: '24px 16px 0' }}>
        <h3 style={{ margin: 0, fontSize: 15, fontWeight: 800, color: T.textPri, letterSpacing: '-0.01em' }}>어떤 보험이 궁금하세요?</h3>
        <div style={{ marginTop: 14, display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 8 }}>
          {CATEGORIES.map(c => (
            <div key={c.id} style={{
              padding: '12px 6px 10px', borderRadius: 12, background: T.bgElev, border: `1px solid ${T.border}`,
              display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6, cursor: 'pointer', position: 'relative',
            }}>
              {c.hot && <div style={{ position: 'absolute', top: 6, right: 6, fontSize: 9, fontWeight: 800, color: '#fff', background: '#F76A6A', padding: '2px 5px', borderRadius: 4, letterSpacing: '0.02em' }}>HOT</div>}
              {c.isNew && <div style={{ position: 'absolute', top: 6, right: 6, fontSize: 9, fontWeight: 800, color: T.textBrand, background: T.successBg, padding: '2px 5px', borderRadius: 4 }}>NEW</div>}
              <span style={{ fontSize: 22 }}>{c.icon}</span>
              <span style={{ fontSize: 12, fontWeight: 700, color: T.textPri, letterSpacing: '-0.01em' }}>{c.label}</span>
              <span style={{ fontSize: 10, color: T.textSec }}>{c.sub}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Popular comparisons carousel */}
      <div style={{ padding: '28px 0 0' }}>
        <div style={{ padding: '0 16px 12px', display: 'flex', alignItems: 'baseline', justifyContent: 'space-between' }}>
          <h3 style={{ margin: 0, fontSize: 15, fontWeight: 800, color: T.textPri, letterSpacing: '-0.01em' }}>지금 인기 비교</h3>
          <span style={{ fontSize: 12, color: T.textSec }}>전체 →</span>
        </div>
        <div style={{ display: 'flex', gap: 10, overflowX: 'auto', padding: '0 16px 4px', scrollbarWidth: 'none' }}>
          {[
            { tag: '실손의료', title: '월 8,400원\n절약했어요', body: '동일 보장, 보험사만 바꿔도 OK', stat: '오늘 4,283명 비교 중', tone: '#FFF6E5' },
            { tag: '자동차',   title: '평균 26만원\n절약', body: '11개사 실시간 견적', stat: '오늘 12,940명 비교 중', tone: '#E8F4FF' },
            { tag: '펫보험',   title: '강아지 월\n14,200원~', body: '치료비 70%까지 보장', stat: '오늘 1,128명 비교 중', tone: '#F4ECFF' },
          ].map((p, i) => (
            <div key={i} style={{
              minWidth: 240, padding: 16, borderRadius: 14, background: p.tone, flexShrink: 0,
            }}>
              <div style={{ fontSize: 11, fontWeight: 700, color: T.textBrand, background: 'rgba(255,255,255,0.7)', padding: '3px 8px', borderRadius: 999, display: 'inline-block' }}>{p.tag}</div>
              <div style={{ marginTop: 10, fontSize: 18, fontWeight: 800, color: T.textPri, letterSpacing: '-0.02em', lineHeight: 1.25, whiteSpace: 'pre-line' }}>{p.title}</div>
              <div style={{ marginTop: 6, fontSize: 12, color: T.textSec, lineHeight: 1.4 }}>{p.body}</div>
              <div style={{ marginTop: 14, fontSize: 11, color: T.textTer, display: 'flex', alignItems: 'center', gap: 4 }}>
                <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#F76A6A', display: 'inline-block' }}/>
                {p.stat}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Saved comparisons */}
      <div style={{ padding: '28px 16px 0' }}>
        <h3 style={{ margin: 0, fontSize: 15, fontWeight: 800, color: T.textPri, letterSpacing: '-0.01em' }}>이어서 비교하기</h3>
        <div style={{ marginTop: 12, padding: '14px', borderRadius: 12, border: `1px dashed ${T.borderStrong}`, display: 'flex', alignItems: 'center', gap: 12 }}>
          <div style={{ width: 36, height: 36, borderRadius: 10, background: '#FFF6E5', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18, flexShrink: 0 }}>🏥</div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: 13, fontWeight: 700, color: T.textPri }}>실손의료보험</div>
            <div style={{ fontSize: 11, color: T.textSec, marginTop: 2 }}>3일 전 · 4개사 비교 중</div>
          </div>
          <span style={{ fontSize: 12, color: T.textBrand, fontWeight: 700 }}>이어보기 →</span>
        </div>
      </div>

      <div style={{ marginTop: 20 }}>
        <MascotBanner/>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// V2 — WIZARD: situation chips → recommend cards → social proof
// ─────────────────────────────────────────────────────────────────────────────
function WizardVariant({ go }) {
  const [picked, setPicked] = React.useState(['driver']);
  const toggle = (id) => setPicked(p => p.includes(id) ? p.filter(x => x !== id) : [...p, id]);
  const situations = [
    { id: 'driver',  label: '운전 시작',  icon: '🚗' },
    { id: 'pet',     label: '반려동물 입양', icon: '🐶' },
    { id: 'travel',  label: '해외여행',   icon: '✈️' },
    { id: 'health',  label: '건강 관리',  icon: '💚' },
    { id: 'family',  label: '가족 생김',  icon: '👶' },
    { id: 'rent',    label: '독립·이사',  icon: '🏠' },
  ];

  return (
    <div style={{ background: T.bg, paddingBottom: 32 }}>
      {/* Quiz hero */}
      <div style={{ padding: '8px 16px 0' }}>
        <div style={{
          padding: '24px 20px', borderRadius: 18, background: '#F2F4F7', border: `1px solid ${T.border}`,
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 11, fontWeight: 700, color: T.textBrand, letterSpacing: '0.06em' }}>
            <span style={{ width: 6, height: 6, borderRadius: '50%', background: T.npay }}/>
            STEP 1 OF 3
          </div>
          <div style={{ marginTop: 10, fontSize: 22, fontWeight: 800, color: T.textPri, letterSpacing: '-0.02em', lineHeight: 1.25 }}>
            요즘 어떤 변화가<br/>있으셨나요?
          </div>
          <div style={{ marginTop: 6, fontSize: 13, color: T.textSec }}>여러 개 선택할 수 있어요</div>

          <div style={{ marginTop: 18, display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            {situations.map(s => {
              const on = picked.includes(s.id);
              return (
                <button key={s.id} onClick={() => toggle(s.id)} style={{
                  padding: '10px 14px', borderRadius: 999, fontFamily: T.font, fontSize: 13, fontWeight: 600, cursor: 'pointer',
                  background: on ? T.textPri : T.bg,
                  color:      on ? '#fff'    : T.textPri,
                  border: `1px solid ${on ? T.textPri : T.border}`,
                  display: 'inline-flex', alignItems: 'center', gap: 6, transition: 'all 100ms',
                }}>
                  <span>{s.icon}</span>{s.label}
                </button>
              );
            })}
          </div>

          {/* Progress */}
          <div style={{ marginTop: 20, height: 4, borderRadius: 2, background: '#E5E8EC', overflow: 'hidden' }}>
            <div style={{ width: '33%', height: '100%', background: T.npay, borderRadius: 2 }}/>
          </div>

          <button style={{
            marginTop: 16, width: '100%', height: 52, borderRadius: 10, background: T.npay, border: 0,
            fontSize: 16, fontWeight: 800, color: T.textPri, fontFamily: T.font, cursor: 'pointer',
          }}>다음 ({picked.length}개 선택됨)</button>
        </div>
      </div>

      {/* Recommended preview */}
      <div style={{ padding: '32px 16px 0' }}>
        <h3 style={{ margin: 0, fontSize: 15, fontWeight: 800, color: T.textPri, letterSpacing: '-0.01em' }}>비슷한 분들의 추천 보험</h3>
        <div style={{ fontSize: 12, color: T.textSec, marginTop: 4 }}>27세 · 1인 가구가 가장 많이 가입한 순</div>

        <div style={{ marginTop: 14, display: 'flex', flexDirection: 'column', gap: 10 }}>
          {[
            { rank: 1, icon: '🛡️', title: '운전자보험',   savings: '연 1.8만원 절약', detail: '11개사 평균 대비', score: 4.8, scoreCount: '2,841' },
            { rank: 2, icon: '🏥', title: '실손의료보험', savings: '월 4,200원 절약', detail: '동일 보장 기준',    score: 4.7, scoreCount: '1,920' },
            { rank: 3, icon: '✈️', title: '해외여행자',   savings: '하루 1,500원~',  detail: '7박 8일 기준',     score: 4.6, scoreCount: '912'  },
          ].map(r => (
            <div key={r.rank} style={{
              padding: '14px', borderRadius: 14, background: T.bg, border: `1px solid ${T.border}`,
              display: 'flex', alignItems: 'center', gap: 12, cursor: 'pointer',
            }}>
              <div style={{
                width: 44, height: 44, borderRadius: 12, background: T.bgElev,
                display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 22, flexShrink: 0, position: 'relative',
              }}>
                {r.icon}
                <div style={{
                  position: 'absolute', top: -6, left: -6, width: 20, height: 20, borderRadius: '50%',
                  background: T.textPri, color: '#fff', fontSize: 11, fontWeight: 800,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>{r.rank}</div>
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 14, fontWeight: 700, color: T.textPri, letterSpacing: '-0.01em' }}>{r.title}</div>
                <div style={{ fontSize: 12, color: T.textBrand, fontWeight: 700, marginTop: 2 }}>{r.savings} <span style={{ color: T.textSec, fontWeight: 400 }}>· {r.detail}</span></div>
                <div style={{ fontSize: 11, color: T.textTer, marginTop: 4 }}>
                  <span style={{ color: '#FFB800' }}>★</span> {r.score.toFixed(1)} · 후기 {r.scoreCount}
                </div>
              </div>
              <span style={{ color: T.textTer, fontSize: 18 }}>›</span>
            </div>
          ))}
        </div>
      </div>

      <div style={{ marginTop: 24 }}>
        <MascotBanner title="추천이 더 정확해지고 있어요" cta="알림 받고 매월 새 추천 받기"/>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// V3 — EDITORIAL: dark cover · article cards · sticky bottom CTA
// ─────────────────────────────────────────────────────────────────────────────
function EditorialVariant({ go }) {
  return (
    <div style={{ background: T.bg, paddingBottom: 96 }}>
      {/* Cover */}
      <div style={{ padding: '0', background: '#1E1E23', color: '#fff', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: -60, right: -40, width: 220, height: 220, borderRadius: '50%', background: T.npay, opacity: 0.18 }}/>
        <div style={{ position: 'absolute', bottom: -50, left: -30, width: 140, height: 140, borderRadius: '50%', background: '#7B61FF', opacity: 0.15 }}/>
        <div style={{ position: 'relative', zIndex: 1, padding: '24px 20px 28px' }}>
          <div style={{ fontSize: 11, fontWeight: 800, color: T.npay, letterSpacing: '0.08em' }}>VOL.34 · 5월호</div>
          <div style={{ marginTop: 12, fontSize: 28, fontWeight: 800, letterSpacing: '-0.03em', lineHeight: 1.15 }}>
            내 보험,<br/>너무 비싸진<br/>않을까?
          </div>
          <div style={{ marginTop: 14, fontSize: 13, color: '#C4C9D0', letterSpacing: '-0.01em' }}>
            10명 중 7명이 같은 보장에 더 적게 내고 있어요
          </div>
          <div style={{ marginTop: 22, display: 'flex', alignItems: 'center', gap: 10, fontSize: 12, color: '#9CA3AB' }}>
            <span>5분 읽기</span>
            <span>·</span>
            <span>284만 명이 본 글</span>
          </div>
        </div>
      </div>

      {/* TOC / chapter index */}
      <div style={{ padding: '20px 16px 0' }}>
        <div style={{ fontSize: 11, fontWeight: 800, color: T.textBrand, letterSpacing: '0.06em' }}>이번 주 인사이트</div>
        <div style={{ marginTop: 14, display: 'flex', flexDirection: 'column', gap: 16 }}>
          {[
            { num: '01', tag: '20대',   title: '독립한 1인 가구가\n꼭 알아야 할 5가지', meta: '실손 · 운전자 · 화재 · …', read: '4분', cover: 'linear-gradient(135deg, #FFE89A 0%, #FFB347 100%)' },
            { num: '02', tag: '환급',   title: '이번 달 캐시백\nTOP — 실손 vs 자동차',   meta: '최대 8만원 돌려받기',     read: '3분', cover: 'linear-gradient(135deg, #C4F0D4 0%, #03C75A 100%)' },
            { num: '03', tag: '체크',   title: '펫보험 가입 전\n반드시 보는 체크리스트',  meta: '치료비 70% 보장 받으려면', read: '6분', cover: 'linear-gradient(135deg, #E2D6FF 0%, #7B61FF 100%)' },
          ].map((a, i) => (
            <div key={i} style={{ display: 'flex', gap: 14, cursor: 'pointer' }}>
              <div style={{ width: 96, height: 120, borderRadius: 10, background: a.cover, flexShrink: 0, position: 'relative', overflow: 'hidden' }}>
                <div style={{ position: 'absolute', top: 8, left: 10, fontSize: 10, fontWeight: 800, color: 'rgba(30,30,35,0.55)', letterSpacing: '0.06em' }}>{a.num}</div>
              </div>
              <div style={{ flex: 1, minWidth: 0, paddingTop: 4 }}>
                <div style={{ fontSize: 11, fontWeight: 700, color: T.textBrand, letterSpacing: '0.04em' }}>{a.tag}</div>
                <div style={{ marginTop: 6, fontSize: 16, fontWeight: 800, color: T.textPri, letterSpacing: '-0.02em', lineHeight: 1.3, whiteSpace: 'pre-line' }}>{a.title}</div>
                <div style={{ marginTop: 8, fontSize: 12, color: T.textSec, letterSpacing: '-0.01em' }}>{a.meta}</div>
                <div style={{ marginTop: 6, fontSize: 11, color: T.textTer }}>{a.read} 읽기</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Hot categories rail */}
      <div style={{ padding: '32px 0 0' }}>
        <div style={{ padding: '0 16px 12px', display: 'flex', alignItems: 'baseline', justifyContent: 'space-between' }}>
          <h3 style={{ margin: 0, fontSize: 15, fontWeight: 800, color: T.textPri, letterSpacing: '-0.01em' }}>지금 핫한 카테고리</h3>
          <span style={{ fontSize: 12, color: T.textSec }}>전체 →</span>
        </div>
        <div style={{ display: 'flex', gap: 10, overflowX: 'auto', padding: '0 16px 4px', scrollbarWidth: 'none' }}>
          {CATEGORIES.slice(0, 6).map(c => (
            <div key={c.id} style={{
              minWidth: 84, padding: '14px 8px', borderRadius: 14, background: T.bgElev, border: `1px solid ${T.border}`,
              display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6, flexShrink: 0,
            }}>
              <span style={{ fontSize: 24 }}>{c.icon}</span>
              <span style={{ fontSize: 12, fontWeight: 700, color: T.textPri, letterSpacing: '-0.01em' }}>{c.label}</span>
              <span style={{ fontSize: 10, color: T.textSec }}>{c.sub}</span>
            </div>
          ))}
        </div>
      </div>

      <div style={{ marginTop: 24 }}>
        <MascotBanner title="매주 새로운 인사이트를 보내드려요" cta="구독하고 알림 받기"/>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
function InsuranceScreen({ go, variant = 'hub' }) {
  const isEditorial = variant === 'editorial';
  let body;
  if (variant === 'wizard')         body = <WizardVariant     go={go}/>;
  else if (variant === 'editorial') body = <EditorialVariant  go={go}/>;
  else                              body = <HubVariant        go={go}/>;

  return (
    <div style={{ background: T.bg, minHeight: '100%', position: 'relative' }}>
      <InsuranceHeader onBack={() => go('pay')} label="보험비교"/>
      {body}

      {/* Sticky bottom CTA — only on V3 Editorial */}
      {isEditorial && (
        <div style={{
          position: 'absolute', bottom: 0, left: 0, right: 0,
          padding: '12px 16px 16px', background: T.bg, borderTop: `1px solid ${T.border}`,
        }}>
          <button style={{
            width: '100%', height: 52, borderRadius: 10, background: T.npay, border: 0,
            fontSize: 16, fontWeight: 800, color: T.textPri, fontFamily: T.font, cursor: 'pointer',
          }}>내게 맞는 보험 찾기</button>
        </div>
      )}
    </div>
  );
}

Object.assign(window, { InsuranceScreen });
