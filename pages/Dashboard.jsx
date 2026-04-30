
const DashboardPage = ({ navigate }) => {
  const [activePage, setActivePage] = React.useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = React.useState(true);
  const [isMobile, setIsMobile] = React.useState(window.innerWidth < 700);

  React.useEffect(() => {
    const onResize = () => {
      const mobile = window.innerWidth < 700;
      setIsMobile(mobile);
      if (mobile) setSidebarOpen(false);
    };
    window.addEventListener('resize', onResize);
    onResize();
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: '▦' },
    { id: 'portfolio', label: 'Portfolio', icon: '◎' },
    { id: 'alerts', label: 'Alerts', icon: '◉' },
    { id: 'watchlist', label: 'Watchlist', icon: '◈' },
    { id: 'education', label: 'Education', icon: '◧' },
    { id: 'settings', label: 'Settings', icon: '◌' },
  ];

  const positions = [
    { ticker: 'IBIG', value: '$5,400', spread: '$120', hedge: 'Active', status: 'Active', change: '+2.3%' },
    { ticker: 'NVGA', value: '$5,600', spread: '$95',  hedge: 'Active', status: 'Active', change: '+1.8%' },
    { ticker: 'AAPL', value: '$5,800', spread: '$140', hedge: 'Partial',status: 'Active', change: '+3.1%' },
  ];

  const alerts = [
    { time: '10:32 AM', type: 'BUY',    ticker: 'TSLA',   msg: 'Entered TSLA Nov $250 Calls at $8.40. Full size.',         color: '#4CAF50' },
    { time: '09:45 AM', type: 'SELL',   ticker: 'AAPL',   msg: 'Sold all AAPL Oct $190 Calls at $6.20. +28% win.',         color: '#C9A84C' },
    { time: 'Yesterday',type: 'BUY',    ticker: 'NVDA',   msg: 'Entered NVDA Dec $500 Calls at $12.80. Half size.',        color: '#4CAF50' },
    { time: 'Yesterday',type: 'INFO',   ticker: 'WEEKLY', msg: 'Weekly Trading Report is now available in Education.',     color: '#888' },
  ];

  const PerfChart = () => {
    const ref = React.useRef(null);
    React.useEffect(() => {
      const canvas = ref.current; if (!canvas) return;
      canvas.width = canvas.offsetWidth || 600; canvas.height = canvas.offsetHeight || 180;
      const W = canvas.width, H = canvas.height, ctx = canvas.getContext('2d');
      const data = [100,103,101,108,115,112,119,125,122,130,128,135,140,137,145,152,149,158,165,171];
      const min = Math.min(...data)*0.98, max = Math.max(...data)*1.02;
      const pts = data.map((v,i)=>[W*i/(data.length-1), H-((v-min)/(max-min))*H*0.85-H*0.075]);
      ctx.clearRect(0,0,W,H);
      for(let i=1;i<=4;i++){ctx.beginPath();ctx.moveTo(0,H*i/5);ctx.lineTo(W,H*i/5);ctx.strokeStyle='#1a1a1a';ctx.lineWidth=1;ctx.stroke();}
      const grad=ctx.createLinearGradient(0,0,0,H);
      grad.addColorStop(0,'rgba(201,168,76,0.15)'); grad.addColorStop(1,'rgba(201,168,76,0)');
      ctx.beginPath();ctx.moveTo(pts[0][0],pts[0][1]);
      pts.slice(1).forEach(([x,y])=>ctx.lineTo(x,y));
      ctx.lineTo(pts[pts.length-1][0],H);ctx.lineTo(pts[0][0],H);ctx.closePath();
      ctx.fillStyle=grad;ctx.fill();
      ctx.beginPath();ctx.moveTo(pts[0][0],pts[0][1]);
      pts.slice(1).forEach(([x,y])=>ctx.lineTo(x,y));
      ctx.strokeStyle='#C9A84C';ctx.lineWidth=2;ctx.stroke();
    },[]);
    return <canvas ref={ref} style={{ width:'100%', height:180, display:'block' }} />;
  };

  /* ── Mobile bottom nav ── */
  const MobileNav = () => (
    <div style={{ position: 'fixed', bottom: 0, left: 0, right: 0, background: '#050505', borderTop: '1px solid #1E1E1E', display: 'flex', zIndex: 200, paddingBottom: 'env(safe-area-inset-bottom)' }}>
      {navItems.map(({ id, label, icon }) => (
        <button key={id} onClick={() => setActivePage(id)} style={{ flex: 1, background: 'none', border: 'none', cursor: 'pointer', padding: '10px 4px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4, borderTop: `2px solid ${activePage === id ? '#C9A84C' : 'transparent'}` }}>
          <span style={{ fontSize: 18, color: activePage === id ? '#C9A84C' : '#555' }}>{icon}</span>
          <span style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 9, color: activePage === id ? '#C9A84C' : '#555', letterSpacing: '0.04em' }}>{label}</span>
        </button>
      ))}
    </div>
  );

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: '#000', paddingTop: 72 }}>

      {/* Desktop Sidebar */}
      {!isMobile && (
        <aside style={{ width: sidebarOpen ? 220 : 60, flexShrink: 0, background: '#050505', borderRight: '1px solid #1E1E1E', transition: 'width 0.25s ease', position: 'sticky', top: 72, height: 'calc(100vh - 72px)', overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
          <div style={{ padding: '20px 0', flex: 1 }}>
            <button onClick={() => setSidebarOpen(!sidebarOpen)} style={{ display: 'flex', alignItems: 'center', gap: 10, width: '100%', background: 'none', border: 'none', cursor: 'pointer', padding: '8px 18px', marginBottom: 12, color: '#444', fontFamily: 'DM Sans, sans-serif', fontSize: 11 }}>
              <span style={{ fontSize: 16 }}>{sidebarOpen ? '◁' : '▷'}</span>
              {sidebarOpen && <span style={{ whiteSpace: 'nowrap' }}>Collapse</span>}
            </button>
            {navItems.map(({ id, label, icon }) => (
              <button key={id} onClick={() => setActivePage(id)} style={{ display: 'flex', alignItems: 'center', gap: 12, width: '100%', background: activePage === id ? 'rgba(201,168,76,0.08)' : 'none', border: 'none', borderLeft: `2px solid ${activePage === id ? '#C9A84C' : 'transparent'}`, cursor: 'pointer', padding: '12px 18px', transition: 'background 0.15s' }}>
                <span style={{ fontSize: 15, color: activePage === id ? '#C9A84C' : '#555', flexShrink: 0 }}>{icon}</span>
                {sidebarOpen && <span style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 13, fontWeight: activePage === id ? 600 : 400, color: activePage === id ? '#fff' : '#888', whiteSpace: 'nowrap' }}>{label}</span>}
              </button>
            ))}
          </div>
          {sidebarOpen && (
            <div style={{ padding: '16px' }}>
              <button onClick={() => navigate('home')} style={{ width: '100%', background: 'none', border: '1px solid #2a2a2a', borderRadius: 6, cursor: 'pointer', padding: '9px', fontFamily: 'DM Sans, sans-serif', fontSize: 12, color: '#555' }}>← Back to Site</button>
            </div>
          )}
        </aside>
      )}

      {/* Main content */}
      <main style={{ flex: 1, padding: isMobile ? '20px 16px 96px' : '28px 28px', overflowX: 'hidden', minWidth: 0 }}>

        {/* Header row */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24, flexWrap: 'wrap', gap: 12 }}>
          <div>
            <h1 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 'clamp(24px, 4vw, 32px)', fontWeight: 600, color: '#fff', marginBottom: 2 }}>Member Dashboard</h1>
            <div style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 12, color: '#555' }}>{new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}</div>
          </div>
          <GoldBtn style={{ fontSize: 13, padding: '10px 20px' }}>My Trade Log</GoldBtn>
        </div>

        {/* Broker Banner */}
        <div style={{ background: 'rgba(76,175,80,0.06)', border: '1px solid rgba(76,175,80,0.2)', borderRadius: 8, padding: '12px 16px', display: 'flex', alignItems: 'center', gap: 10, marginBottom: 20, flexWrap: 'wrap' }}>
          <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#4CAF50', flexShrink: 0 }}></div>
          <span style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 13, color: '#4CAF50', fontWeight: 600 }}>Broker: Connected</span>
          <span style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 12, color: '#555' }}>· Last sync: 2 min ago</span>
        </div>

        {/* Summary Cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: 12, marginBottom: 20 }}>
          {[
            { label: 'Portfolio',      value: '$13,300', sub: '+$1,240 today', c: '#4CAF50' },
            { label: 'Open Positions', value: '3',       sub: 'All active',    c: '#888' },
            { label: "Today's P&L",    value: '+$380',   sub: '+2.9%',         c: '#4CAF50' },
            { label: 'Win Rate (30d)', value: '58.3%',   sub: '14W · 10L',     c: '#888' },
          ].map(({ label, value, sub, c }) => (
            <Card key={label} style={{ padding: '16px 18px' }}>
              <div style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 10, color: '#555', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 8 }}>{label}</div>
              <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 'clamp(18px, 3vw, 24px)', fontWeight: 700, color: '#fff', marginBottom: 3 }}>{value}</div>
              <div style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 11, color: c }}>{sub}</div>
            </Card>
          ))}
        </div>

        {/* Positions + Alerts — stack on mobile */}
        <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : '1.5fr 1fr', gap: 16, marginBottom: 16 }}>
          {/* Positions */}
          <Card style={{ padding: 0, overflow: 'hidden' }}>
            <div style={{ padding: '16px 18px', borderBottom: '1px solid #1E1E1E', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 13, fontWeight: 600, color: '#fff' }}>Active Positions</span>
              <span style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 12, color: '#C9A84C', cursor: 'pointer' }}>View all</span>
            </div>
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', minWidth: 400, borderCollapse: 'collapse' }}>
                <thead><tr style={{ borderBottom: '1px solid #111' }}>
                  {['Ticker','Value','Spread','Hedge','Chg','Status'].map(h => (
                    <th key={h} style={{ padding: '9px 12px', textAlign: 'left', fontFamily: 'DM Sans, sans-serif', fontSize: 10, color: '#555', fontWeight: 600, letterSpacing: '0.06em', textTransform: 'uppercase', whiteSpace: 'nowrap' }}>{h}</th>
                  ))}
                </tr></thead>
                <tbody>
                  {positions.map(({ ticker, value, spread, hedge, status, change }) => (
                    <tr key={ticker} style={{ borderBottom: '1px solid #0d0d0d' }}
                      onMouseEnter={e => e.currentTarget.style.background='#0a0a0a'}
                      onMouseLeave={e => e.currentTarget.style.background='transparent'}>
                      <td style={{ padding:'12px 12px', fontFamily:'JetBrains Mono, monospace', fontSize:12, fontWeight:700, color:'#fff' }}>{ticker}</td>
                      <td style={{ padding:'12px 12px', fontFamily:'JetBrains Mono, monospace', fontSize:12, color:'#A0A0A0' }}>{value}</td>
                      <td style={{ padding:'12px 12px', fontFamily:'JetBrains Mono, monospace', fontSize:12, color:'#A0A0A0' }}>{spread}</td>
                      <td style={{ padding:'12px 12px', fontFamily:'DM Sans, sans-serif', fontSize:11, color:'#888' }}>{hedge}</td>
                      <td style={{ padding:'12px 12px', fontFamily:'JetBrains Mono, monospace', fontSize:12, fontWeight:700, color:'#4CAF50' }}>{change}</td>
                      <td style={{ padding:'12px 12px' }}>
                        <span style={{ background:'rgba(76,175,80,0.1)', border:'1px solid rgba(76,175,80,0.3)', borderRadius:3, padding:'2px 8px', fontFamily:'DM Sans, sans-serif', fontSize:10, fontWeight:600, color:'#4CAF50' }}>{status}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>

          {/* Alerts */}
          <Card style={{ padding: 0, overflow: 'hidden' }}>
            <div style={{ padding: '16px 18px', borderBottom: '1px solid #1E1E1E', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 13, fontWeight: 600, color: '#fff' }}>Recent Alerts</span>
              <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#4CAF50' }}></div>
            </div>
            {alerts.map(({ time, type, ticker, msg, color }, i) => (
              <div key={i} style={{ padding: '12px 16px', borderBottom: '1px solid #0d0d0d' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 3 }}>
                  <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 10, fontWeight: 700, color, letterSpacing: '0.06em' }}>{type} · {ticker}</span>
                  <span style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 10, color: '#444' }}>{time}</span>
                </div>
                <p style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 12, color: '#777', lineHeight: 1.5, margin: 0 }}>{msg}</p>
              </div>
            ))}
          </Card>
        </div>

        {/* Perf Chart + Strategy — stack on mobile */}
        <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : '2fr 1fr', gap: 16 }}>
          <Card style={{ padding: 0, overflow: 'hidden' }}>
            <div style={{ padding: '16px 18px', borderBottom: '1px solid #1E1E1E', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
              <span style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 13, fontWeight: 600, color: '#fff' }}>Portfolio Performance</span>
              <div style={{ display: 'flex', gap: 6 }}>
                {['1W','1M','3M','1Y','ALL'].map((r,i)=>(
                  <button key={r} style={{ background:i===2?'rgba(201,168,76,0.1)':'none', border:i===2?'1px solid rgba(201,168,76,0.3)':'1px solid transparent', borderRadius:3, cursor:'pointer', fontFamily:'DM Sans, sans-serif', fontSize:10, fontWeight:i===2?600:400, color:i===2?'#C9A84C':'#555', padding:'3px 8px' }}>{r}</button>
                ))}
              </div>
            </div>
            <div style={{ padding: '16px 18px' }}><PerfChart /></div>
          </Card>

          <Card>
            <div style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 13, fontWeight: 600, color: '#fff', marginBottom: 16 }}>Strategy Groups</div>
            {[['Trend Spread','$1,760','+4.2%','15%'],['Iron Condor Zero','$9,980','+8.7%','85%']].map(([name,val,pct,w])=>(
              <div key={name} style={{ marginBottom: 18 }}>
                <div style={{ display:'flex', justifyContent:'space-between', marginBottom:6 }}>
                  <span style={{ fontFamily:'DM Sans, sans-serif', fontSize:12, color:'#888' }}>{name}</span>
                  <span style={{ fontFamily:'JetBrains Mono, monospace', fontSize:12, color:'#4CAF50' }}>{pct}</span>
                </div>
                <div style={{ fontFamily:'JetBrains Mono, monospace', fontSize:'clamp(16px, 2.5vw, 20px)', fontWeight:700, color:'#fff', marginBottom:8 }}>{val}</div>
                <div style={{ height:3, background:'#111', borderRadius:2, overflow:'hidden' }}>
                  <div style={{ height:'100%', background:'#C9A84C', borderRadius:2, width:w }}></div>
                </div>
              </div>
            ))}
            <div style={{ marginTop:16, padding:'14px', background:'rgba(201,168,76,0.04)', border:'1px solid rgba(201,168,76,0.1)', borderRadius:6 }}>
              <div style={{ fontFamily:'DM Sans, sans-serif', fontSize:10, color:'#666', marginBottom:6, letterSpacing:'0.06em', textTransform:'uppercase' }}>Must-Read Guidelines</div>
              <p style={{ fontFamily:'DM Sans, sans-serif', fontSize:12, color:'#888', lineHeight:1.6, margin:0 }}>Always use recommended position size. Never risk more than 5% per trade. Follow exit alerts promptly.</p>
            </div>
            {!isMobile && (
              <button onClick={() => navigate('home')} style={{ marginTop:16, width:'100%', background:'none', border:'1px solid #2a2a2a', borderRadius:6, cursor:'pointer', padding:'9px', fontFamily:'DM Sans, sans-serif', fontSize:12, color:'#555' }}>← Back to Site</button>
            )}
          </Card>
        </div>
      </main>

      {/* Mobile bottom nav */}
      {isMobile && <MobileNav />}
    </div>
  );
};

Object.assign(window, { DashboardPage });
