// app.jsx — root state machine for the Npay UI kit
const { useState, useEffect } = React;

// Tab → screen routing. Each tab maps to its primary screen.
const TAB_TO_SCREEN = {
  pay:     'pay',
  point:   'point',
  stock:   'stock',
  finance: 'asset',  // Finance = 자산
  estate:  'estate',
};

function App() {
  const [screen, setScreen] = useState('pay');
  const [tab, setTab] = useState('pay');
  const [toast, setToast] = useState(null);
  const [insuranceVariant, setInsuranceVariant] = useState('hub'); // 'hub' | 'wizard' | 'editorial'
  const [reportVariant, setReportVariant] = useState('snapshot'); // 'snapshot' | 'story' | 'insight'

  const go = (s) => {
    setScreen(s);
    // Sync tab when entering a primary tab screen
    const tabFor = Object.entries(TAB_TO_SCREEN).find(([, v]) => v === s);
    if (tabFor) setTab(tabFor[0]);
  };

  const onTab = (t) => {
    setTab(t);
    go(TAB_TO_SCREEN[t] || t);
  };

  let content;
  if      (screen === 'pay')           content = <PayScreen go={go}/>;
  else if (screen === 'pay-qr')        content = <PayQRScreen go={go}/>;
  else if (screen === 'transfer')      content = <TransferScreen go={go}/>;
  else if (screen === 'success')       content = <SuccessScreen go={go}/>;
  else if (screen === 'point')         content = <PointScreen/>;
  else if (screen === 'stock')         content = <StockScreen/>;
  else if (screen === 'asset')         content = <AssetsScreen/>;
  else if (screen === 'estate')        content = <EstateScreen/>;
  else if (screen === 'insurance')     content = <InsuranceScreen go={go} variant={insuranceVariant}/>;
  else if (screen === 'report')        content = <SpendReportScreen go={go} variant={reportVariant}/>;
  else if (screen === 'money-charge')  content = <MoneyScreen go={go} initialTab="charge"/>;
  else if (screen === 'money-history') content = <MoneyScreen go={go} initialTab="history"/>;
  else if (screen === 'money-manage')  content = <MoneyScreen go={go} initialTab="manage"/>;
  else content = <PayScreen go={go}/>;

  // Sub-screens hide the bottom tabs for focus
  const showTabs = ['pay','point','stock','asset','estate'].includes(screen);
  const isInsurance = screen === 'insurance';
  const isReport = screen === 'report';

  return (
    <div style={{ width: 375, height: 812, background: '#fff', position: 'relative', overflow: 'hidden', display: 'flex', flexDirection: 'column', fontFamily: T.font, color: T.textPri }}>
      {/* iOS status bar — Figma asset */}
      <img src={(typeof window !== 'undefined' && window.__resources && window.__resources.statusBarBlack) || "../../assets/IcStatusBar-black.svg"} alt="" style={{ display: 'block', width: '100%', height: 'auto', flexShrink: 0 }}/>
      <div style={{ flex: 1, overflowY: 'auto', minHeight: 0, position: 'relative' }}>
        {content}
        {/* Variant picker — only visible on the Insurance screen */}
        {isInsurance && (
          <div style={{
            position: 'fixed', top: 64, right: 12, zIndex: 50,
            background: 'rgba(30,30,35,0.92)', borderRadius: 999, padding: 4,
            display: 'flex', gap: 2, boxShadow: '0 6px 20px rgba(0,0,0,0.18)',
          }}>
            {[
              { id: 'hub',       label: 'Hub' },
              { id: 'wizard',    label: 'Wizard' },
              { id: 'editorial', label: 'Mag' },
            ].map(v => (
              <button key={v.id} onClick={() => setInsuranceVariant(v.id)} style={{
                padding: '5px 10px', border: 0, cursor: 'pointer', borderRadius: 999,
                fontFamily: T.font, fontSize: 11, fontWeight: 700, letterSpacing: '-0.01em',
                background: insuranceVariant === v.id ? '#fff' : 'transparent',
                color: insuranceVariant === v.id ? '#1E1E23' : '#fff',
              }}>{v.label}</button>
            ))}
          </div>
        )}
        {isReport && (
          <div style={{
            position: 'fixed', top: 64, right: 12, zIndex: 50,
            background: 'rgba(30,30,35,0.92)', borderRadius: 999, padding: 4,
            display: 'flex', gap: 2, boxShadow: '0 6px 20px rgba(0,0,0,0.18)',
          }}>
            {[
              { id: 'snapshot', label: 'Snap' },
              { id: 'story',    label: 'Story' },
              { id: 'insight',  label: 'AI' },
            ].map(v => (
              <button key={v.id} onClick={() => setReportVariant(v.id)} style={{
                padding: '5px 10px', border: 0, cursor: 'pointer', borderRadius: 999,
                fontFamily: T.font, fontSize: 11, fontWeight: 700, letterSpacing: '-0.01em',
                background: reportVariant === v.id ? '#fff' : 'transparent',
                color: reportVariant === v.id ? '#1E1E23' : '#fff',
              }}>{v.label}</button>
            ))}
          </div>
        )}
      </div>
      {showTabs && <BottomTab active={tab} onChange={onTab} assetBase="../../assets"/>}
      <Toast visible={!!toast} message={toast?.message} action={toast?.action} onAction={() => setToast(null)}/>
      {/* home indicator */}
      <div style={{ height: 22, display: 'flex', justifyContent: 'center', alignItems: 'flex-end', paddingBottom: 6, flexShrink: 0 }}>
        <div style={{ width: 134, height: 5, borderRadius: 3, background: '#1E1E23' }}/>
      </div>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App/>);
