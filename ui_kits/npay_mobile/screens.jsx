// screens.jsx — Naver Pay 5-tab screens (Pay · Point · Stock · Finance · Estate)
const { useState } = React;

// ─────────────────────────────────────────────────────────────────────────────
// Pay (홈) — main hub, Naver Pay 머니 + 결제/송금/충전 + 최근 거래 + 이벤트
// ─────────────────────────────────────────────────────────────────────────────
function PayScreen({ go }) {
  return (
    <div style={{ background: T.bg, paddingBottom: 24 }}>
      <BrandHeader tab="결제"/>

      {/* balance card — hero */}
      <div style={{ margin: '16px 16px 0', padding: '22px 22px 18px', borderRadius: 14, background: T.bg, border: `1.5px solid ${T.textPri}`, position: 'relative' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 13, color: T.textSec }}>
          <div style={{ width: 18, height: 18, borderRadius: 4, background: T.npay, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <img src={(typeof window !== 'undefined' && window.__resources && window.__resources.npayN) || "../../assets/IcNewNpayN.svg"} alt="" style={{ height: 11 }}/>
          </div>
          <span style={{ fontWeight: 600, color: T.textPri }}>Npay 머니</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 4, marginTop: 10 }}>
          <div style={{ fontSize: 34, fontWeight: 800, color: T.textPri, letterSpacing: '-0.03em', lineHeight: 1 }}>1,243,000</div>
          <div style={{ fontSize: 18, fontWeight: 600, color: T.textPri }}>원</div>
        </div>
        <div style={{ display: 'flex', gap: 0, marginTop: 16, fontSize: 13, borderTop: `1px solid ${T.border}`, paddingTop: 12, marginLeft: -22, marginRight: -22, paddingLeft: 10, paddingRight: 10 }}>
          {[
            { id: 'charge',  label: '충전' },
            { id: 'history', label: '내역' },
            { id: 'manage',  label: '관리' },
          ].map((a, i) => (
            <React.Fragment key={a.id}>
              {i > 0 && <span style={{ width: 1, height: 14, background: T.border, alignSelf: 'center' }}/>}
              <button
                onClick={() => go(`money-${a.id}`)}
                style={{
                  flex: 1, padding: '4px 8px', background: 'transparent', border: 0, cursor: 'pointer',
                  color: T.textPri, fontSize: 13, fontWeight: 600, fontFamily: T.font, letterSpacing: '-0.01em',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 2,
                }}
              >{a.label} <span style={{ color: T.textTer, fontWeight: 400 }}>›</span></button>
            </React.Fragment>
          ))}
        </div>
      </div>

      {/* quick actions */}
      <div style={{ margin: '8px 16px 0', display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 4 }}>
        {[
          { label: '결제',  glyph: 'qr',     to: 'pay-qr' },
          { label: '송금',  glyph: 'send',   to: 'transfer' },
          { label: '충전',  glyph: 'plus' },
          { label: '내자산', glyph: 'wallet', to: 'asset' },
        ].map(a => (
          <div key={a.label} onClick={() => a.to && go(a.to)} style={{
            display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8, padding: '14px 0', cursor: 'pointer', borderRadius: 8,
          }}>
            <div style={{ width: 48, height: 48, borderRadius: 14, background: T.bgSubtle, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Icon name={a.glyph} size={24}/>
            </div>
            <div style={{ fontSize: 12, color: T.textPri, fontWeight: 500 }}>{a.label}</div>
          </div>
        ))}
      </div>

      {/* event banner — subdued tint so balance card stays hero */}
      <div style={{ margin: '20px 16px 0', padding: '14px 16px', borderRadius: 8, background: T.successBg, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div>
          <div style={{ fontSize: 13, fontWeight: 700, color: T.textBrand }}>첫 송금하면 1,000원</div>
          <div style={{ fontSize: 12, color: T.textBrand, opacity: 0.75, marginTop: 2 }}>5월 31일까지</div>
        </div>
        <div style={{ fontSize: 12, color: T.textBrand, fontWeight: 600 }}>참여하기 →</div>
      </div>

      {/* 서비스 — grouped entry cards */}
      <div style={{ marginTop: 24 }}>
        <div style={{ padding: '0 16px 12px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <h3 style={{ margin: 0, fontSize: 16, fontWeight: 700, color: T.textPri, letterSpacing: '-0.01em' }}>서비스</h3>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 0, margin: '0 16px', borderRadius: 12, border: `1px solid ${T.border}`, overflow: 'hidden' }}>
          {/* insurance */}
          <div onClick={() => go('insurance')} style={{
            padding: '16px', background: T.bg, display: 'flex', alignItems: 'center', gap: 12,
            cursor: 'pointer', borderBottom: `1px solid ${T.border}`,
          }}>
            <div style={{ width: 40, height: 40, borderRadius: 10, background: '#1E1E23', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
              <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
                <path d="M11 2l8 3v5c0 4.4-3.4 8.5-8 9.5-4.6-1-8-5.1-8-9.5V5l8-3z" stroke={T.npay} strokeWidth="1.5" strokeLinejoin="round"/>
              </svg>
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: 11, fontWeight: 700, color: T.textTer, letterSpacing: '0.03em' }}>보험비교</div>
              <div style={{ fontSize: 14, fontWeight: 600, color: T.textPri, marginTop: 2, letterSpacing: '-0.01em' }}>11개사 비교 · 평균 18만원 절약</div>
            </div>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M6 3l5 5-5 5" stroke={T.textTer} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
          </div>
          {/* spend report */}
          <div onClick={() => go('report')} style={{
            padding: '16px', background: T.bg, display: 'flex', alignItems: 'center', gap: 12, cursor: 'pointer',
          }}>
            <div style={{ width: 40, height: 40, borderRadius: 10, background: T.successBg, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
              <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
                <path d="M3 18h16M5 14l3-3 3 2 5-5" stroke={T.textBrand} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                <circle cx="16" cy="8" r="1.5" fill={T.textBrand}/>
              </svg>
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: 11, fontWeight: 700, color: T.textTer, letterSpacing: '0.03em' }}>소비리포트</div>
              <div style={{ fontSize: 14, fontWeight: 600, color: T.textPri, marginTop: 2, letterSpacing: '-0.01em' }}>
                지난 달보다 26만원 덜 썼어요 <span style={{ color: T.textBrand }}>▼12%</span>
              </div>
            </div>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M6 3l5 5-5 5" stroke={T.textTer} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
          </div>
        </div>
      </div>

      {/* recent transactions */}
      <div style={{ marginTop: 24, padding: '0 16px 8px 16px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <h3 style={{ fontSize: 16, fontWeight: 700, color: T.textPri, margin: 0, letterSpacing: '-0.01em' }}>최근 거래 내역</h3>
        <span style={{ fontSize: 12, color: T.textSec }}>전체보기 →</span>
      </div>
      <div>
        <ListRow avatar="최" title="최나현님께 보냄" subtitle="신한 110-***-234 · 방금" amount="−50,000원" sub="잔액 1,243,000원"/>
        <ListRow avatar="스" avatarBg="#FFEAEB" title="스타벅스 강남점" subtitle="Npay 자체결제 · 어제" amount="−6,300원" sub="포인트 적립 63P"/>
        <ListRow avatar="+" avatarBg={T.successBg} title="충전" subtitle="국민 ***-**-1234 · 3일 전" amount="+100,000원" amountColor={T.textBrand} sub="잔액 1,293,000원"/>
        <ListRow avatar="쿠" title="쿠팡" subtitle="Npay 결제 · 4일 전" amount="−24,800원" last/>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Pay-QR — dedicated QR / barcode payment screen (sub-screen of Pay)
// ─────────────────────────────────────────────────────────────────────────────
function PayQRScreen({ go }) {
  return (
    <div style={{ background: T.bg, minHeight: '100%' }}>
      <Header title="결제" onBack={() => go('pay')}/>
      <div style={{ padding: 24, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <div style={{ fontSize: 13, color: T.textSec }}>매장에서 아래 코드를 보여주세요</div>
        <div style={{ marginTop: 20, width: 220, height: 220, background: '#fff', border: `1px solid ${T.border}`, borderRadius: 8, padding: 12, display: 'grid', gridTemplateColumns: 'repeat(15, 1fr)', gridTemplateRows: 'repeat(15, 1fr)', gap: 1 }}>
          {Array.from({ length: 225 }).map((_, i) => {
            const r = Math.floor(i/15), c = i%15;
            const corner = (r<3&&c<3) || (r<3&&c>11) || (r>11&&c<3);
            const fill = corner || ((i*7919)%5 === 0);
            return <div key={i} style={{ background: fill ? '#1E1E23' : 'transparent' }}/>;
          })}
        </div>
        <div style={{ marginTop: 16, fontSize: 13, color: T.textSec, fontFamily: 'ui-monospace, monospace', letterSpacing: '0.05em' }}>
          1234 5678 9012 3456
        </div>
        <div style={{ marginTop: 28, width: '100%', padding: 14, background: T.bgElev, borderRadius: 8, border: `1px solid ${T.border}`, display: 'flex', alignItems: 'center', gap: 12 }}>
          <div style={{ width: 32, height: 32, borderRadius: 6, background: T.npay, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <img src={(typeof window !== 'undefined' && window.__resources && window.__resources.npayN) || "../../assets/IcNewNpayN.svg"} alt="N" style={{ height: 18 }}/>
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 13, color: T.textSec }}>결제수단</div>
            <div style={{ fontSize: 14, fontWeight: 700, color: T.textPri, marginTop: 2 }}>Npay 머니 · 잔액 1,243,000원</div>
          </div>
          <span style={{ fontSize: 12, color: T.textLink }}>변경</span>
        </div>
        <div style={{ marginTop: 12, width: '100%', padding: '10px 14px', background: T.bg, borderRadius: 8, border: `1px solid ${T.border}`, display: 'flex', alignItems: 'center', gap: 8 }}>
          <Badge kind="npay">Npay</Badge>
          <span style={{ fontSize: 12, color: T.textSec }}>결제 시 자동으로 1% 적립돼요</span>
        </div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Transfer (송금) — recipient + amount
// ─────────────────────────────────────────────────────────────────────────────
function TransferScreen({ go }) {
  const [name, setName] = useState('최나현');
  const [amount, setAmount] = useState('50000');
  const formatted = amount ? Number(amount.replace(/,/g, '')).toLocaleString('ko-KR') : '';
  const valid = name && amount && Number(amount) > 0;
  return (
    <div style={{ background: T.bg, minHeight: '100%', display: 'flex', flexDirection: 'column' }}>
      <Header title="송금하기" onBack={() => go('pay')}/>
      <div style={{ padding: 16, flex: 1 }}>
        <div style={{ fontSize: 13, color: T.textSec, marginBottom: 6 }}>받는 사람</div>
        <Input value={name} onChange={setName} placeholder="이름 또는 계좌번호"/>
        <div style={{ fontSize: 11, color: T.textTer, marginTop: 6 }}>신한은행 110-***-234</div>

        <div style={{ fontSize: 13, color: T.textSec, marginBottom: 6, marginTop: 24 }}>보낼 금액</div>
        <Input value={formatted} onChange={v => setAmount(v.replace(/[^0-9]/g, ''))} placeholder="0" suffix="원" align="right" big/>
        <div style={{ display: 'flex', gap: 6, marginTop: 10, flexWrap: 'wrap' }}>
          {[10000, 50000, 100000, 500000].map(n => (
            <Chip key={n} onClick={() => setAmount(String((Number(amount) || 0) + n))}>+{(n/10000).toLocaleString()}만</Chip>
          ))}
          <Chip onClick={() => setAmount('')}>전체삭제</Chip>
        </div>

        <div style={{ marginTop: 24, padding: 14, background: T.bgElev, borderRadius: 8, fontSize: 12, color: T.textSec, border: `1px solid ${T.border}`, lineHeight: 1.5 }}>
          오늘 남은 송금 한도는 <b style={{ color: T.textPri, fontWeight: 700 }}>4,950,000원</b>이에요.
        </div>
      </div>
      <div style={{ padding: 16, paddingBottom: 24, borderTop: `1px solid ${T.border}`, background: T.bg }}>
        <Button full disabled={!valid} onClick={() => go('success')}>
          {formatted ? `${formatted}원 보내기` : '보내기'}
        </Button>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Success — 송금 완료 (rich)
// ─────────────────────────────────────────────────────────────────────────────
function SuccessScreen({ go }) {
  const recipient = { name: '최나현', bank: '신한은행', account: '110-***-234' };
  const amount = 50000;
  return (
    <div style={{ background: T.bg, minHeight: '100%', display: 'flex', flexDirection: 'column' }}>
      <div style={{
        height: 56, padding: '0 8px', display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        background: T.bg, position: 'sticky', top: 0, zIndex: 5, borderBottom: `1px solid ${T.border}`,
      }}>
        <button onClick={() => go('pay')} style={{
          width: 44, height: 44, border: 0, background: 'transparent', cursor: 'pointer',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }} aria-label="닫기">
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
            <path d="M5 5L15 15M15 5L5 15" stroke="#1E1E23" strokeWidth="1.6" strokeLinecap="round"/>
          </svg>
        </button>
        <div style={{ fontSize: 13, color: T.textSec, paddingRight: 12 }}>송금번호 NPP-2026-0425-8821</div>
      </div>

      <div style={{ flex: 1, overflow: 'auto', padding: '8px 20px 16px' }}>
        <div style={{ padding: '20px 0 28px', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
          <div style={{
            width: 64, height: 64, borderRadius: '50%', background: T.npay,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: '0 6px 20px rgba(0,222,90,0.3)',
          }}>
            <svg width="30" height="30" viewBox="0 0 24 24" fill="none">
              <path d="M5 12.5l4.5 4.5L19 7" stroke="#1E1E23" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          <div style={{ marginTop: 18, fontSize: 16, color: T.textSec, letterSpacing: '-0.01em' }}>
            <b style={{ color: T.textPri, fontWeight: 700 }}>{recipient.name}</b>님께
          </div>
          <div style={{ marginTop: 4, fontSize: 26, fontWeight: 700, color: T.textPri, letterSpacing: '-0.025em', lineHeight: 1.25, whiteSpace: 'nowrap' }}>
            {amount.toLocaleString()}원 보냈어요
          </div>
          <div style={{ marginTop: 8, fontSize: 13, color: T.textTer }}>2026. 4. 25.(토) 오후 2:30</div>
        </div>

        <div style={{ padding: 16, background: T.bgElev, borderRadius: 12, display: 'flex', alignItems: 'center', gap: 12 }}>
          <div style={{
            width: 48, height: 48, borderRadius: '50%', background: T.successBg, color: T.textBrand,
            display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16, fontWeight: 700,
          }}>최</div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: 15, fontWeight: 700, color: T.textPri, letterSpacing: '-0.01em' }}>{recipient.name}</div>
            <div style={{ fontSize: 12, color: T.textSec, marginTop: 2 }}>{recipient.bank} · {recipient.account}</div>
          </div>
          <button style={{
            height: 32, padding: '6px 10px', fontSize: 13, fontWeight: 700,
            background: T.bg, color: T.textPri, border: `1px solid ${T.borderStrong}`, borderRadius: 6, cursor: 'pointer', fontFamily: T.font,
          }}>자주 쓰는 계좌</button>
        </div>

        <div style={{ marginTop: 24, padding: '4px 0' }}>
          <div style={{ fontSize: 13, fontWeight: 700, color: T.textPri, marginBottom: 4 }}>송금 내역</div>
          <Row k="보낸 금액" v={`${amount.toLocaleString()}원`} />
          <Row k="수수료" v="0원" />
          <Row k="출금 계좌" v="Npay 머니 · 1,293,000원" />
          <Row k="입금 은행" v={`${recipient.bank} ${recipient.account}`} />
          <Row k="송금 후 잔액" v="1,243,000원" last />
        </div>
      </div>

      <div style={{ padding: '12px 20px 20px', display: 'flex', gap: 8, borderTop: `1px solid ${T.border}`, background: T.bg }}>
        <Button kind="stroke" full onClick={() => go('pay')}>확인</Button>
        <Button full onClick={() => go('transfer')}>또 보내기</Button>
      </div>
    </div>
  );
}

function Row({ k, v, last }) {
  return (
    <div style={{
      display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start',
      padding: '12px 0', borderBottom: last ? 0 : `1px solid ${T.border}`, gap: 16,
    }}>
      <span style={{ fontSize: 13, color: T.textSec, flexShrink: 0 }}>{k}</span>
      <span style={{ fontSize: 14, color: T.textPri, fontWeight: 500, letterSpacing: '-0.01em', textAlign: 'right' }}>{v}</span>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Point — 포인트 대시보드
// ─────────────────────────────────────────────────────────────────────────────
function PointScreen() {
  return (
    <div style={{ background: T.bg, minHeight: '100%', paddingBottom: 24 }}>
      <BrandHeader tab="포인트"/>
      <div style={{ padding: '8px 16px 16px' }}>
        <h1 style={{ margin: 0, fontSize: 24, fontWeight: 800, letterSpacing: '-0.02em', color: T.textPri }}>네이버페이 포인트</h1>
      </div>
      <div style={{ padding: 16, paddingTop: 0 }}>
        <div style={{ padding: 20, borderRadius: 8, background: T.bgElev, border: `1px solid ${T.border}` }}>
          <div style={{ fontSize: 13, color: T.textSec }}>사용 가능 포인트</div>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 4, marginTop: 8 }}>
            <div style={{ fontSize: 28, fontWeight: 700, color: T.textPri, letterSpacing: '-0.02em' }}>34,820</div>
            <div style={{ fontSize: 16, fontWeight: 500, color: T.textPri }}>P</div>
          </div>
          <div style={{ marginTop: 10, fontSize: 12, color: T.textDanger, fontWeight: 500 }}>· 5월 만료 예정 1,240P</div>
        </div>
      </div>

      <div style={{ padding: '0 16px', display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 8 }}>
        <Button kind="stroke" full>충전하기</Button>
        <Button full>송금하기</Button>
      </div>

      <div style={{ padding: '24px 16px 8px', fontSize: 13, fontWeight: 700, color: T.textPri }}>이번 달 적립</div>
      <div style={{ padding: '0 16px' }}>
        <div style={{ padding: 16, background: T.bg, borderRadius: 8, border: `1px solid ${T.border}` }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13 }}>
            <span style={{ color: T.textSec }}>4월 적립 합계</span>
            <span style={{ color: T.textPri, fontWeight: 700 }}>+ 8,420 P</span>
          </div>
          <div style={{ marginTop: 12, height: 8, background: T.bgSubtle, borderRadius: 999, overflow: 'hidden' }}>
            <div style={{ width: '64%', height: '100%', background: T.npay }}/>
          </div>
          <div style={{ marginTop: 8, fontSize: 11, color: T.textTer }}>월간 멤버십 한도 13,000P 중 64% 사용</div>
        </div>
      </div>

      <div style={{ padding: '20px 16px 8px', fontSize: 13, fontWeight: 700, color: T.textPri }}>최근 적립</div>
      <div>
        <ListRow avatar="스" avatarBg="#FFEAEB" title="스타벅스 강남점" subtitle="자체결제 · 어제" amount="+ 63 P" amountColor={T.textBrand}/>
        <ListRow avatar="쿠" title="쿠팡" subtitle="Npay 결제 · 4일 전" amount="+ 248 P" amountColor={T.textBrand}/>
        <ListRow avatar="N" avatarBg={T.successBg} title="네이버 멤버십 보너스" subtitle="4월 1일" amount="+ 1,000 P" amountColor={T.textBrand} last/>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Stock — 증권 / 주식
// ─────────────────────────────────────────────────────────────────────────────
function StockScreen() {
  const stocks = [
    { name: '삼성전자',     code: '005930', price: '74,200',  diff: '+1.6%', up: true  },
    { name: 'NAVER',       code: '035420', price: '218,500', diff: '+2.4%', up: true  },
    { name: '카카오',       code: '035720', price: '46,150',  diff: '−0.8%', up: false },
    { name: 'SK하이닉스',   code: '000660', price: '189,000', diff: '+3.1%', up: true  },
  ];
  return (
    <div style={{ background: T.bg, minHeight: '100%', paddingBottom: 24 }}>
      <BrandHeader tab="증권"/>
      <div style={{ padding: '8px 16px 16px' }}>
        <h1 style={{ margin: 0, fontSize: 24, fontWeight: 800, letterSpacing: '-0.02em', color: T.textPri }}>증권</h1>
      </div>
      <div style={{ padding: 16, paddingTop: 0 }}>
        <div style={{ padding: 20, borderRadius: 8, background: T.bgElev, border: `1px solid ${T.border}` }}>
          <div style={{ fontSize: 13, color: T.textSec }}>총 평가금액</div>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 4, marginTop: 8 }}>
            <div style={{ fontSize: 28, fontWeight: 700, color: T.textPri, letterSpacing: '-0.02em' }}>2,184,300</div>
            <div style={{ fontSize: 16, fontWeight: 500, color: T.textPri }}>원</div>
          </div>
          <div style={{ marginTop: 4, fontSize: 13, color: T.textDanger, fontWeight: 500 }}>+ 124,500원 (+ 6.04%)</div>
        </div>
      </div>

      <div style={{ padding: '8px 16px 0', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <h3 style={{ fontSize: 16, fontWeight: 700, color: T.textPri, margin: 0, letterSpacing: '-0.01em' }}>내 종목</h3>
        <span style={{ fontSize: 12, color: T.textSec }}>전체보기 →</span>
      </div>
      <div style={{ marginTop: 8 }}>
        {stocks.map((s, i) => (
          <ListRow
            key={s.code}
            avatar={s.name[0]}
            avatarBg={s.up ? '#FFEAEB' : T.bgSubtle}
            title={s.name}
            subtitle={s.code}
            amount={`${s.price}원`}
            sub={s.diff}
            amountColor={T.textPri}
            last={i === stocks.length - 1}
          />
        ))}
      </div>

      <div style={{ padding: '20px 16px 0', fontSize: 13, fontWeight: 700, color: T.textPri }}>주요 지수</div>
      <div style={{ padding: 16, display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8 }}>
        {[
          { k: 'KOSPI',   v: '2,684.32', d: '+0.92%', up: true  },
          { k: 'KOSDAQ',  v: '847.10',   d: '+1.21%', up: true  },
          { k: 'NASDAQ',  v: '17,082',   d: '−0.34%', up: false },
        ].map(x => (
          <div key={x.k} style={{ padding: '12px 10px', borderRadius: 8, background: T.bg, border: `1px solid ${T.border}` }}>
            <div style={{ fontSize: 11, color: T.textSec }}>{x.k}</div>
            <div style={{ fontSize: 15, fontWeight: 700, color: T.textPri, marginTop: 4 }}>{x.v}</div>
            <div style={{ fontSize: 11, marginTop: 2, color: x.up ? T.textDanger : T.textLink, fontWeight: 600 }}>{x.d}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Finance — 자산 (replaces old AssetsScreen)
// ─────────────────────────────────────────────────────────────────────────────
function AssetsScreen() {
  return (
    <div style={{ background: T.bg, minHeight: '100%', paddingBottom: 24 }}>
      <BrandHeader tab="자산"/>
      <div style={{ padding: '8px 16px 16px' }}>
        <h1 style={{ margin: 0, fontSize: 24, fontWeight: 800, letterSpacing: '-0.02em', color: T.textPri }}>자산</h1>
      </div>
      <div style={{ padding: 16, paddingTop: 0 }}>
        <Card>
          <div style={{ fontSize: 13, color: T.textSec }}>총 자산</div>
          <div style={{ fontSize: 28, fontWeight: 700, color: T.textPri, marginTop: 6, letterSpacing: '-0.02em' }}>3,847,200원</div>
          <div style={{ fontSize: 12, color: T.textBrand, marginTop: 4, fontWeight: 500 }}>이번 달 +124,500원</div>
        </Card>
      </div>
      <div style={{ padding: '8px 16px 0', fontSize: 13, fontWeight: 700, color: T.textPri }}>계좌</div>
      <div>
        <ListRow avatar="신" title="신한 주거래" subtitle="110-***-234" amount="2,341,200원"/>
        <ListRow avatar="국" avatarBg="#FFEAEB" title="국민 적금" subtitle="***-**-1234" amount="500,000원"/>
        <ListRow avatar="N" avatarBg={T.successBg} title="Npay 머니" subtitle="자체결제 가능" amount="1,243,000원" last/>
      </div>

      <div style={{ padding: '20px 16px 0', fontSize: 13, fontWeight: 700, color: T.textPri }}>NAVER 연동</div>
      <div style={{ padding: 16 }}>
        <Button full kind="fill" brand="naver">
          <img src={(typeof window !== 'undefined' && window.__resources && window.__resources.nfLogo) || "../../assets/IcNFLogo.svg"} alt="" style={{ height: 14, filter: 'brightness(0) invert(1)' }}/>
          NAVER 로그인으로 혜택 받기
        </Button>
        <div style={{ fontSize: 11, color: T.textTer, marginTop: 8, textAlign: 'center' }}>NAVER 멤버십 가입 시 자동 적립이 적용돼요.</div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Estate — 부동산
// ─────────────────────────────────────────────────────────────────────────────
function EstateScreen() {
  const watching = [
    { name: '래미안 강남포레스트', area: '전용 84㎡', price: '24억 5,000', diff: '+5,000', up: true },
    { name: '잠실 엘스',         area: '전용 76㎡', price: '21억 3,000', diff: '−2,000', up: false },
    { name: '판교 알파리움',      area: '전용 102㎡', price: '18억 9,000', diff: '+1,500', up: true },
  ];
  return (
    <div style={{ background: T.bg, minHeight: '100%', paddingBottom: 24 }}>
      <BrandHeader tab="부동산"/>
      <div style={{ padding: '8px 16px 16px' }}>
        <h1 style={{ margin: 0, fontSize: 24, fontWeight: 800, letterSpacing: '-0.02em', color: T.textPri }}>부동산</h1>
      </div>
      <div style={{ padding: 16, paddingTop: 0 }}>
        <div style={{ padding: 20, borderRadius: 8, background: T.bgElev, border: `1px solid ${T.border}` }}>
          <div style={{ fontSize: 13, color: T.textSec }}>이번 주 변동</div>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 8, marginTop: 8 }}>
            <div style={{ fontSize: 24, fontWeight: 700, color: T.textPri, letterSpacing: '-0.02em' }}>강남구</div>
            <div style={{ fontSize: 16, fontWeight: 700, color: T.textDanger }}>+ 0.42%</div>
          </div>
          <div style={{ marginTop: 4, fontSize: 12, color: T.textSec }}>관심 지역 평균 시세 변동률</div>
        </div>
      </div>

      <div style={{ padding: '8px 16px 0', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <h3 style={{ fontSize: 16, fontWeight: 700, color: T.textPri, margin: 0, letterSpacing: '-0.01em' }}>관심 매물</h3>
        <span style={{ fontSize: 12, color: T.textSec }}>관리 →</span>
      </div>
      <div style={{ marginTop: 8 }}>
        {watching.map((w, i) => (
          <ListRow
            key={w.name}
            avatar="🏢"
            avatarBg={T.bgSubtle}
            title={w.name}
            subtitle={w.area}
            amount={`${w.price}만`}
            sub={`${w.up ? '+' : ''}${w.diff}만`}
            last={i === watching.length - 1}
          />
        ))}
      </div>

      <div style={{ padding: '20px 16px 0', fontSize: 13, fontWeight: 700, color: T.textPri }}>주변 시세</div>
      <div style={{ padding: 16 }}>
        <div style={{ padding: '14px 16px', background: T.bgElev, borderRadius: 8, border: `1px solid ${T.border}`, fontSize: 13, color: T.textSec, lineHeight: 1.6 }}>
          내 위치 기준 <b style={{ color: T.textPri, fontWeight: 700 }}>강남구 역삼동</b><br/>
          평균 매매가 <b style={{ color: T.textPri, fontWeight: 700 }}>3.3㎡당 7,820만원</b>
        </div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Money — 충전 / 내역 / 관리 sub-tabs for Npay 머니
// ─────────────────────────────────────────────────────────────────────────────
function MoneyScreen({ go, initialTab = 'charge' }) {
  const [tab, setTab] = React.useState(initialTab);
  const tabs = [{ id: 'charge', label: '충전' }, { id: 'history', label: '내역' }, { id: 'manage', label: '관리' }];
  const payMethods = [
    { name: '국민카드', sub: '***-**-1234', logo: '국민', active: true },
    { name: '신한카드', sub: '***-**-5678', logo: '신한', active: false },
  ];
  const txns = [
    { avatar: '+', avatarBg: T.successBg, title: '충전', subtitle: '국민 ***-**-1234 · 방금', amount: '+100,000원', amountColor: T.textBrand },
    { avatar: '최', title: '최나현님께 보냄', subtitle: '송금 · 5분 전', amount: '−50,000원' },
    { avatar: '스', title: '스타벅스 강남점', subtitle: 'Npay 결제 · 어제', amount: '−6,300원' },
    { avatar: '쿠', title: '쿠팡', subtitle: 'Npay 결제 · 2일 전', amount: '−24,800원' },
    { avatar: '+', avatarBg: T.successBg, title: '충전', subtitle: '국민 ***-**-1234 · 3일 전', amount: '+200,000원', amountColor: T.textBrand },
    { avatar: 'G', avatarBg: '#FFF3CD', title: 'GS25 역삼점', subtitle: 'Npay 결제 · 3일 전', amount: '−4,200원' },
  ];
  return (
    <div style={{ background: T.bg, minHeight: '100%', display: 'flex', flexDirection: 'column' }}>
      <Header title="Npay 머니" onBack={() => go('pay')}/>
      {/* balance row */}
      <div style={{ padding: '20px 16px 0', display: 'flex', alignItems: 'baseline', gap: 4 }}>
        <span style={{ fontSize: 28, fontWeight: 800, color: T.textPri, letterSpacing: '-0.03em' }}>1,243,000</span>
        <span style={{ fontSize: 16, fontWeight: 600, color: T.textPri }}>원</span>
      </div>
      <div style={{ padding: '4px 16px 16px', fontSize: 12, color: T.textTer }}>마지막 충전 · 방금</div>
      {/* tab bar */}
      <div style={{ display: 'flex', borderBottom: `1px solid ${T.border}` }}>
        {tabs.map(t => (
          <button key={t.id} onClick={() => setTab(t.id)} style={{
            flex: 1, padding: '12px 0', fontSize: 14, fontFamily: T.font, letterSpacing: '-0.01em',
            fontWeight: tab === t.id ? 700 : 500, color: tab === t.id ? T.textPri : T.textSec,
            background: 'transparent', border: 0, cursor: 'pointer',
            borderBottom: `2px solid ${tab === t.id ? T.textPri : 'transparent'}`,
            transition: 'border-color 120ms',
          }}>{t.label}</button>
        ))}
      </div>

      {/* ── 충전 tab ── */}
      {tab === 'charge' && (
        <div style={{ flex: 1, padding: 16, display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div style={{ fontSize: 13, color: T.textSec }}>충전 금액</div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            {[10000, 30000, 50000, 100000, 300000, 500000].map(n => (
              <button key={n} style={{
                padding: '9px 16px', borderRadius: 999, border: `1px solid ${T.borderStrong}`,
                background: T.bg, color: T.textPri, fontSize: 13, fontWeight: 600, fontFamily: T.font,
                cursor: 'pointer', letterSpacing: '-0.01em',
              }}>{(n / 10000).toLocaleString()}만원</button>
            ))}
          </div>
          <div style={{ padding: '14px 16px', borderRadius: 8, background: T.bgElev, border: `1px solid ${T.border}` }}>
            <div style={{ fontSize: 13, color: T.textSec, marginBottom: 10 }}>충전 수단</div>
            {payMethods.map(m => (
              <div key={m.name} style={{
                display: 'flex', alignItems: 'center', gap: 12, padding: '10px 0',
                borderBottom: `1px solid ${T.border}`,
              }}>
                <div style={{ width: 36, height: 36, borderRadius: 8, background: m.active ? T.npay : T.bgSubtle, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 11, fontWeight: 700, color: m.active ? T.textPri : T.textTer }}>{m.logo}</div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 14, fontWeight: 600, color: T.textPri }}>{m.name}</div>
                  <div style={{ fontSize: 12, color: T.textSec, marginTop: 2 }}>{m.sub}</div>
                </div>
                <div style={{ width: 20, height: 20, borderRadius: '50%', border: `2px solid ${m.active ? T.npay : T.borderStrong}`, background: m.active ? T.npay : 'transparent', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  {m.active && <svg width="10" height="8" viewBox="0 0 10 8" fill="none"><path d="M1 4l3 3 5-6" stroke={T.textPri} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>}
                </div>
              </div>
            ))}
            <button style={{ width: '100%', paddingTop: 10, background: 'transparent', border: 0, color: T.textLink, fontSize: 13, cursor: 'pointer', fontFamily: T.font, textAlign: 'left' }}>+ 충전 수단 추가</button>
          </div>
          <div style={{ marginTop: 'auto' }}>
            <Button full>충전하기</Button>
          </div>
        </div>
      )}

      {/* ── 내역 tab ── */}
      {tab === 'history' && (
        <div style={{ flex: 1 }}>
          <div style={{ padding: '12px 16px', display: 'flex', gap: 6 }}>
            {['전체', '충전', '출금', '결제', '송금'].map((f, i) => (
              <Chip key={f} selected={i === 0} onClick={() => {}}>{f}</Chip>
            ))}
          </div>
          <div style={{ padding: '4px 16px 8px', fontSize: 12, color: T.textTer }}>최근 30일 · 총 7건</div>
          {txns.map((tx, i) => (
            <ListRow
              key={i}
              avatar={tx.avatar}
              avatarBg={tx.avatarBg}
              title={tx.title}
              subtitle={tx.subtitle}
              amount={tx.amount}
              amountColor={tx.amountColor}
              last={i === txns.length - 1}
            />
          ))}
        </div>
      )}

      {/* ── 관리 tab ── */}
      {tab === 'manage' && (
        <div style={{ flex: 1, padding: 16, display: 'flex', flexDirection: 'column', gap: 0 }}>
          {[
            { title: '충전 한도', sub: '월 5,000,000원 / 남은 한도 4,900,000원', arrow: true },
            { title: '출금 한도', sub: '1회 2,000,000원', arrow: true },
            { title: '머니 비밀번호 변경', sub: null, arrow: true },
            { title: '자동 충전 설정', sub: '잔액 10,000원 미만 시 100,000원 자동 충전', arrow: true },
          ].map((item, i, arr) => (
            <div key={item.title} style={{
              padding: '16px 0', display: 'flex', alignItems: 'center', justifyContent: 'space-between',
              borderBottom: i < arr.length - 1 ? `1px solid ${T.border}` : 0, cursor: 'pointer',
            }}>
              <div>
                <div style={{ fontSize: 15, fontWeight: 600, color: T.textPri }}>{item.title}</div>
                {item.sub && <div style={{ fontSize: 12, color: T.textSec, marginTop: 3 }}>{item.sub}</div>}
              </div>
              {item.arrow && (
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M6 3l5 5-5 5" stroke={T.textTer} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              )}
            </div>
          ))}
          <div style={{ marginTop: 24, padding: '14px 16px', borderRadius: 8, background: T.dangerBg, border: `1px solid #FECDD3` }}>
            <div style={{ fontSize: 13, fontWeight: 700, color: T.textDanger }}>서비스 이용 제한</div>
            <div style={{ fontSize: 12, color: T.textDanger, marginTop: 4, opacity: 0.8 }}>계정 보호를 위해 일시적으로 이용을 제한할 수 있어요.</div>
          </div>
        </div>
      )}
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Tiny SVG icon set
// ─────────────────────────────────────────────────────────────────────────────
function Icon({ name, size = 22, color = T.textPri }) {
  const paths = {
    bell:  'M15 17h5l-1.4-1.4A2 2 0 0118 14V11a6 6 0 10-12 0v3a2 2 0 01-.6 1.4L4 17h5m6 0v1a3 3 0 01-6 0v-1m6 0H9',
    more:  'M5 12h.01M12 12h.01M19 12h.01',
    qr:    'M3 3h7v7H3V3zm11 0h7v7h-7V3zM3 14h7v7H3v-7zm11 0h3m4 0v3m-7 4h3v-3m4 3v-3',
    send:  'M21 3l-9 9M21 3l-7 18-3-8-8-3 18-7z',
    plus:  'M12 5v14M5 12h14',
    wallet:'M3 7h18v12H3V7zm15 5h2M3 7l3-3h12l3 3',
  };
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <path d={paths[name] || paths.more} stroke={color} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}

Object.assign(window, {
  PayScreen, PayQRScreen, TransferScreen, SuccessScreen,
  PointScreen, StockScreen, AssetsScreen, EstateScreen,
  MoneyScreen,
  Icon,
});
