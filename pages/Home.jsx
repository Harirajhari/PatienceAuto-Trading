
const HeroChart = () => {
  const canvasRef = React.useRef(null);
  React.useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;
    const W = canvas.width, H = canvas.height;
    const points = [];
    let y = H * 0.65;
    for (let x = 0; x <= W; x += 6) {
      y += (Math.random() - 0.47) * 8;
      y = Math.max(H * 0.2, Math.min(H * 0.85, y));
      points.push([x, y]);
    }
    let frame = 0;
    const animate = () => {
      ctx.clearRect(0, 0, W, H);
      ctx.strokeStyle = 'rgba(30,30,30,0.6)'; ctx.lineWidth = 1;
      for (let i = 0; i < 6; i++) { ctx.beginPath(); ctx.moveTo(0, H*i/5); ctx.lineTo(W, H*i/5); ctx.stroke(); }
      for (let i = 0; i < 8; i++) { ctx.beginPath(); ctx.moveTo(W*i/7, 0); ctx.lineTo(W*i/7, H); ctx.stroke(); }
      const visible = Math.min(frame * 3, points.length);
      if (visible < 2) { frame++; requestAnimationFrame(animate); return; }
      const grad = ctx.createLinearGradient(0, 0, 0, H);
      grad.addColorStop(0, 'rgba(201,168,76,0.12)'); grad.addColorStop(1, 'rgba(201,168,76,0)');
      ctx.beginPath(); ctx.moveTo(points[0][0], points[0][1]);
      for (let i = 1; i < visible; i++) ctx.lineTo(points[i][0], points[i][1]);
      ctx.lineTo(points[visible-1][0], H); ctx.lineTo(points[0][0], H); ctx.closePath();
      ctx.fillStyle = grad; ctx.fill();
      ctx.beginPath(); ctx.moveTo(points[0][0], points[0][1]);
      for (let i = 1; i < visible; i++) ctx.lineTo(points[i][0], points[i][1]);
      ctx.strokeStyle = 'rgba(201,168,76,0.55)'; ctx.lineWidth = 1.5; ctx.stroke();
      if (visible < points.length) { frame++; requestAnimationFrame(animate); }
    };
    animate();
  }, []);
  return <canvas ref={canvasRef} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', opacity: 0.7 }} />;
};

const HomePage = ({ navigate }) => {
  const [faqOpen, setFaqOpen] = React.useState(null);
  const [alertOffset, setAlertOffset] = React.useState(0);

  React.useEffect(() => {
    const id = setInterval(() => setAlertOffset(o => o - 1), 30);
    return () => clearInterval(id);
  }, []);

  const [wins337, winsRef] = useCounter(337);
  const [avg4324, avgRef] = useCounter(4324);

  const trades = [
    { ticker: 'TSLA', gain: '+171%', dollar: '+$13,217' },
    { ticker: 'WMT', gain: '+103%', dollar: '+$8,750' },
    { ticker: 'AAPL', gain: '+233%', dollar: '+$21,500' },
    { ticker: 'MU', gain: '+143%', dollar: '+$11,250' },
    { ticker: 'WBA', gain: '+116%', dollar: '+$8,989' },
    { ticker: 'TWTR', gain: '+327%', dollar: '+$24,700' },
  ];

  const alerts = [
    { ticker: 'AAPL', change: '+2.8%', price: '$115.11' },
    { ticker: 'TWTR', change: '+3.2%', price: '$49.87' },
    { ticker: 'WMT', change: '+2.6%', price: '$143.53' },
    { ticker: 'WBA', change: '+1.8%', price: '$37.85' },
    { ticker: 'TSLA', change: '+3.0%', price: '$411.54' },
  ];

  const faqs = [
    ['How does the options alert service work?', 'We send real-time alerts via Telegram, SMS, and email whenever we enter or exit a position. Each alert includes the ticker, option type, strike price, expiration, and position size.'],
    ['What do the alerts look like?', 'Example: "BUY ALERT: Entered AAPL Nov19 $150 Calls at $4.75. Full size." You get the exact details to replicate our trades.'],
    ["What does 'half size' or 'full size' mean?", "Full size means allocating your standard position size to the trade. Half size means using half — typically used when we want exposure but want to manage risk more conservatively."],
    ['I live outside the US, can I still join?', 'Yes! We have members in over 40 countries. As long as you have access to a brokerage that trades US options, you can follow our alerts.'],
    ['How many options alerts can I expect?', 'On average, 2–5 trade alerts per week. We only alert high-confidence setups — quality over quantity.'],
    ["What's the minimum account size?", 'We recommend a minimum of $5,000 to follow alerts effectively. Many members start with less and scale up over time.'],
    ['How long are positions open?', 'We primarily swing trade, holding positions from a few days to several weeks. We also occasionally send intraday alerts.'],
    ['What strategy do you use?', 'We use our proprietary Volume Confirmation Formula combined with Fibonacci extensions and a two-part exit strategy.'],
    ['How long before seeing results?', 'Most members see results within their first month. Results vary depending on market conditions and account size.'],
    ['Do you trade options or stocks?', 'Primarily options, but we also send stock and futures alerts. All services are included with your membership.'],
  ];

  const testimonials = [
    { name: 'Lindy & Gabriel', date: 'Jan 2024', stars: 5, quote: "I've not only recouped my losses but am now $53,000 in the green. This service changed our financial future." },
    { name: 'Michael K.', date: 'Feb 2024', stars: 5, quote: "I'm at $19,298 in profits since joining just 2 months ago. The alerts are clear, timely, and incredibly accurate." },
    { name: 'Robert B.', date: 'Mar 2024', stars: 5, quote: "I've been profitable for all three months. Tyler's transparency and methodology is unlike anything else out there." },
    { name: 'Sahil M.', date: 'Dec 2023', stars: 5, quote: "I've had the most consistent success I've ever had trading. This is the real deal — no hype, just results." },
    { name: 'Clayton J.', date: 'Nov 2023', stars: 5, quote: "Up 40k in just a few months. I was skeptical but the track record speaks for itself. Highly recommend." },
    { name: 'Maria O.', date: 'Oct 2023', stars: 5, quote: "20%+ each month consistently. I've tried other services but nothing comes close to PatienceAuto Trading." },
  ];

  const pillars = [
    { title: 'Risk Management', desc: '90%+ of traders fail due to poor risk management. Our Target Profit Calculation formula keeps losses minimal.', icon: '◈' },
    { title: 'Proven Strategy', desc: '100% transparent. Three distinct trading systems for any market condition — bull, bear, or sideways.', icon: '◎' },
    { title: 'Real-Time Alerts', desc: 'No gimmicks. Quality alerts via Telegram, SMS, and email the moment we enter or exit.', icon: '◉' },
    { title: 'Passion', desc: "We love trading and the difference it makes in people's lives. This isn't a job — it's a mission.", icon: '◈' },
  ];

  const plans = [
    { name: 'Monthly', price: '$147', per: '/mo', original: null, save: null, featured: false },
    { name: 'Annual', price: '$787', per: '/yr', original: 'was $1,764', save: 'Save $977!', featured: true },
    { name: 'Quarterly', price: '$357', per: '/qtr', original: 'was $441', save: 'Save $84!', featured: false },
  ];

  const features = [
    '2–5 trade alerts per week',
    'Swing, momentum & intraday systems',
    'Real-time alerts via Telegram, SMS, email',
    'Weekly Trading Report',
    'Private Telegram channels',
    'Real-time portfolio tracker',
    'Swing trading watchlist',
    '42-page chart patterns cheat sheet',
    'Options trading courses (PDF)',
  ];

  const benefits = [
    'Minimize losing trades and average loss per trade',
    'Avoid risky trades via our screening process',
    'Win in any market — bull or bear',
    'No emotion — mechanical, data-driven system',
    'Real-time alerts via Telegram, SMS, email',
    'Say goodbye to hours of chart analysis',
    'Leave market noise and confusion behind',
  ];

  return (
    <div>
      {/* ── HERO ── */}
      <section style={{ position: 'relative', minHeight: '100vh', display: 'flex', alignItems: 'center', background: '#000', overflow: 'hidden' }}>
        <HeroChart />
        <div style={{ position: 'absolute', inset: 0, backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 256 256\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'n\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.9\' numOctaves=\'4\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23n)\' opacity=\'0.03\'/%3E%3C/svg%3E")', backgroundSize: '128px', opacity: 0.4, pointerEvents: 'none' }} />
        <div className="hero-inner" style={{ position: 'relative', zIndex: 2, maxWidth: 1320, margin: '0 auto', padding: '120px 32px 80px', width: '100%' }}>
          <div style={{ maxWidth: 740 }}>
            <SectionLabel>The #1 Trading Alert Service</SectionLabel>
            <h1 style={{ fontFamily: 'Cormorant Garamond, serif', fontWeight: 600, fontSize: 'clamp(32px, 4.5vw, 64px)', color: '#fff', lineHeight: 1.15, margin: '0 0 24px', letterSpacing: '-0.01em' }}>
              Have you ever bought or sold trades at the wrong time and lost money?
            </h1>
            <p style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 'clamp(14px, 2vw, 17px)', color: '#A0A0A0', lineHeight: 1.7, marginBottom: 36, maxWidth: 560 }}>
              Not confident when the right time is? Experience fewer losing trades and get started with the #1 trading alert service on the planet.
            </p>
            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginBottom: 48 }}>
              <GoldBtn onClick={() => navigate('services')}>Get Started</GoldBtn>
              <GhostBtn onClick={() => navigate('strategy')}>View Results</GhostBtn>
            </div>
            <div className="hero-stats" style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
              {[['20.5k', 'Stocktwits Followers'], ['11,450+', 'Members'], ['474%', 'Absolute Return']].map(([val, label]) => (
                <div key={label} style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid #2a2a2a', borderRadius: 6, padding: '12px 18px' }}>
                  <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 'clamp(16px, 2.5vw, 20px)', fontWeight: 700, color: '#C9A84C' }}>{val}</div>
                  <div style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 11, color: '#666', marginTop: 2 }}>{label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div style={{ position: 'absolute', bottom: 24, left: '50%', transform: 'translateX(-50%)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
          <span style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 11, color: '#444', letterSpacing: '0.1em' }}>SCROLL</span>
          <div style={{ width: 1, height: 32, background: 'linear-gradient(#C9A84C, transparent)' }}></div>
        </div>
      </section>

      <Divider />

      {/* ── PERFORMANCE ── */}
      <section className="sec" style={{ padding: 'clamp(56px, 8vw, 112px) 32px', background: '#000' }}>
        <div style={{ maxWidth: 1320, margin: '0 auto' }}>
          <div className="two-col">
            <div>
              <SectionLabel>Performance</SectionLabel>
              <SectionHeading>Beat The S&P — IRR of 141%</SectionHeading>
              <p style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 15, color: '#A0A0A0', lineHeight: 1.7, marginBottom: 36 }}>
                Five years of documented, auditable performance. Every trade logged, every result transparent. We don't hide losing trades.
              </p>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16, marginBottom: 28 }} ref={winsRef}>
                <div>
                  <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 'clamp(24px, 3vw, 36px)', fontWeight: 700, color: '#fff' }}>{wins337}</div>
                  <div style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 11, color: '#666', marginTop: 4 }}>Winning Trades</div>
                </div>
                <div ref={avgRef}>
                  <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 'clamp(24px, 3vw, 36px)', fontWeight: 700, color: '#fff' }}>${avg4324.toLocaleString()}</div>
                  <div style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 11, color: '#666', marginTop: 4 }}>Average Win</div>
                </div>
                <div>
                  <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 'clamp(24px, 3vw, 36px)', fontWeight: 700, color: '#fff' }}>1.66</div>
                  <div style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 11, color: '#666', marginTop: 4 }}>Profit Factor</div>
                </div>
              </div>
              <div style={{ background: 'linear-gradient(135deg, rgba(201,168,76,0.08), rgba(201,168,76,0.02))', border: '1px solid rgba(201,168,76,0.2)', borderRadius: 8, padding: '18px 22px' }}>
                <div style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 11, color: '#888', marginBottom: 6 }}>Portfolio Growth · Jul 2018 – Jul 2023</div>
                <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 'clamp(16px, 2vw, 22px)', color: '#fff' }}>$100,000 <span style={{ color: '#C9A84C' }}>→</span> $771,001</div>
              </div>
            </div>
            <div>
              <Card style={{ position: 'relative', overflow: 'hidden', minHeight: 280 }}>
                <div style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 11, color: '#666', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 16 }}>Portfolio vs S&P 500</div>
                <MiniChart />
              </Card>
            </div>
          </div>
        </div>
      </section>

      <Divider />

      {/* ── RESULTS TABLE ── */}
      <section className="sec" style={{ padding: 'clamp(56px, 8vw, 112px) 32px', background: '#050505' }}>
        <div style={{ maxWidth: 1320, margin: '0 auto' }}>
          <SectionLabel>Track Record</SectionLabel>
          <SectionHeading>Our Options Signals Results</SectionHeading>
          <div className="table-wrap" style={{ overflowX: 'auto', marginTop: 32 }}>
            <table style={{ width: '100%', minWidth: 600, borderCollapse: 'collapse', fontFamily: 'DM Sans, sans-serif' }}>
              <thead>
                <tr style={{ borderBottom: '1px solid #1E1E1E' }}>
                  {['Ticker', 'Shares', 'Price', '% of Portfolio', '% Gain/Loss', 'Div. Yield', 'Annual Income'].map(h => (
                    <th key={h} style={{ padding: '12px 16px', textAlign: 'left', fontSize: 11, color: '#666', fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase', whiteSpace: 'nowrap' }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {[
                  ['TSLA','180','$248.50','8.2%','+36.8%','0%','$0'],
                  ['WMT','240','$163.20','7.1%','+12.1%','1.3%','$1,920'],
                  ['AAPL','320','$188.40','11.0%','+28.4%','0.5%','$2,560'],
                  ['MU','560','$82.10','8.4%','+19.7%','0.4%','$1,344'],
                  ['WBA','890','$18.60','3.0%','-2.4%','7.2%','$1,780'],
                  ['NVDA','120','$495.00','10.8%','+61.2%','0.1%','$480'],
                ].map(([ticker,shares,price,pct,gain,div,income],i) => (
                  <tr key={i} style={{ borderBottom: '1px solid #111' }}
                    onMouseEnter={e => e.currentTarget.style.background='#0D0D0D'}
                    onMouseLeave={e => e.currentTarget.style.background='transparent'}>
                    <td style={{ padding:'14px 16px',color:'#fff',fontWeight:600,fontFamily:'JetBrains Mono, monospace' }}>{ticker}</td>
                    <td style={{ padding:'14px 16px',color:'#A0A0A0',fontFamily:'JetBrains Mono, monospace' }}>{shares}</td>
                    <td style={{ padding:'14px 16px',color:'#A0A0A0',fontFamily:'JetBrains Mono, monospace' }}>{price}</td>
                    <td style={{ padding:'14px 16px',color:'#A0A0A0',fontFamily:'JetBrains Mono, monospace' }}>{pct}</td>
                    <td style={{ padding:'14px 16px',fontFamily:'JetBrains Mono, monospace',fontWeight:700,color:gain.startsWith('+')?'#4CAF50':'#F44336' }}>{gain}</td>
                    <td style={{ padding:'14px 16px',color:'#A0A0A0',fontFamily:'JetBrains Mono, monospace' }}>{div}</td>
                    <td style={{ padding:'14px 16px',color:'#A0A0A0',fontFamily:'JetBrains Mono, monospace' }}>{income}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div style={{ marginTop: 32, textAlign: 'center' }}>
            <GoldBtn onClick={() => navigate('strategy')}>Explore Full History</GoldBtn>
          </div>
        </div>
      </section>

      <Divider />

      {/* ── AS SEEN IN ── */}
      <section style={{ padding: '40px 24px', background: '#000' }}>
        <div style={{ maxWidth: 1320, margin: '0 auto', textAlign: 'center' }}>
          <div style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 11, color: '#444', letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: 28 }}>As Seen In</div>
          <div style={{ display: 'flex', justifyContent: 'center', gap: 'clamp(16px, 4vw, 48px)', flexWrap: 'wrap', alignItems: 'center' }}>
            {['MarketWatch', 'Bloomberg', 'Reuters', "Barron's", 'Investopedia', 'Yahoo Finance'].map(m => (
              <span key={m} style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 'clamp(16px, 2.5vw, 22px)', color: '#333', fontWeight: 600, letterSpacing: '0.02em' }}>{m}</span>
            ))}
          </div>
        </div>
      </section>

      <Divider />

      {/* ── 4 PILLARS ── */}
      <section className="sec" style={{ padding: 'clamp(56px, 8vw, 112px) 32px', background: '#050505' }}>
        <div style={{ maxWidth: 1320, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: 48 }}>
            <SectionLabel>Our Approach</SectionLabel>
            <SectionHeading>Experience a Different Approach to Options Alerts</SectionHeading>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 20 }}>
            {pillars.map(({ title, desc, icon }) => (
              <Card key={title}>
                <div style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 24, color: '#C9A84C', marginBottom: 14 }}>{icon}</div>
                <h3 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 'clamp(20px, 2.5vw, 24px)', fontWeight: 600, color: '#fff', marginBottom: 10 }}>{title}</h3>
                <p style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 14, color: '#A0A0A0', lineHeight: 1.65 }}>{desc}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <Divider />

      {/* ── TRADE WINS ── */}
      <section className="sec" style={{ padding: 'clamp(56px, 8vw, 112px) 32px', background: '#000' }}>
        <div style={{ maxWidth: 1320, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: 16 }}>
            <SectionLabel>Past Wins</SectionLabel>
            <SectionHeading>We Find the Action. You Keep the Profits.</SectionHeading>
            <p style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 15, color: '#666', marginBottom: 40 }}>We target 10–25% gains on every trade.</p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: 14 }}>
            {trades.map(({ ticker, gain, dollar }) => (
              <Card key={ticker} style={{ textAlign: 'center', padding: '24px 16px' }}>
                <div style={{ width: 44, height: 44, borderRadius: 8, background: '#111', border: '1px solid #222', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 14px', fontFamily: 'JetBrains Mono, monospace', fontSize: 11, fontWeight: 700, color: '#888' }}>{ticker}</div>
                <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 'clamp(22px, 3vw, 30px)', fontWeight: 700, color: '#C9A84C', marginBottom: 4 }}>{gain}</div>
                <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 13, color: '#4CAF50', marginBottom: 6 }}>{dollar}</div>
                <div style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 10, color: '#555', textTransform: 'uppercase', letterSpacing: '0.08em' }}>options</div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <Divider />

      {/* ── ALERT FEED ── */}
      <section className="sec" style={{ padding: 'clamp(56px, 8vw, 112px) 32px', background: '#050505' }}>
        <div style={{ maxWidth: 1320, margin: '0 auto' }}>
          <div className="two-col alert-feed-grid">
            <div>
              <SectionLabel>Live Alerts</SectionLabel>
              <SectionHeading>Easy to follow trade alerts delivered right to your fingertips</SectionHeading>
              <p style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 15, color: '#A0A0A0', lineHeight: 1.7, marginBottom: 24 }}>
                BUY ALERT and SELL ALERT delivered in real-time via Telegram, SMS, and email.
              </p>
              <div style={{ display: 'flex', gap: 20, flexWrap: 'wrap' }}>
                {['Telegram', 'SMS', 'Email'].map(ch => (
                  <div key={ch} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#4CAF50' }}></div>
                    <span style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 13, color: '#888' }}>{ch}</span>
                  </div>
                ))}
              </div>
            </div>
            <div style={{ background: '#0A0A0A', border: '1px solid #1E1E1E', borderRadius: 12, overflow: 'hidden' }}>
              <div style={{ padding: '12px 20px', borderBottom: '1px solid #1E1E1E', display: 'flex', alignItems: 'center', gap: 8 }}>
                <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#4CAF50' }}></div>
                <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 11, color: '#666' }}>LIVE FEED</span>
              </div>
              <div style={{ height: 220, overflow: 'hidden', position: 'relative' }}>
                <div style={{ position: 'absolute', top: alertOffset % (alerts.length * 52), width: '100%' }}>
                  {[...alerts,...alerts,...alerts].map(({ ticker, change, price }, i) => (
                    <div key={i} style={{ padding: '13px 20px', borderBottom: '1px solid #111', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                        <div style={{ width: 30, height: 30, borderRadius: 4, background: '#161616', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'JetBrains Mono, monospace', fontSize: 8, color: '#666', fontWeight: 700, flexShrink: 0 }}>{ticker}</div>
                        <span style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 13, color: '#fff' }}>{ticker} options</span>
                      </div>
                      <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
                        <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 12, color: '#4CAF50', fontWeight: 700 }}>{change}</span>
                        <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 12, color: '#666' }}>{price}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Divider />

      {/* ── BENEFITS ── */}
      <section className="sec" style={{ padding: 'clamp(56px, 8vw, 112px) 32px', background: '#000' }}>
        <div style={{ maxWidth: 1320, margin: '0 auto' }}>
          <div className="two-col">
            <div>
              <SectionLabel>Why Us</SectionLabel>
              <SectionHeading>A team of experts, proven strategies, and easy to follow alerts</SectionHeading>
              <p style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 15, color: '#A0A0A0', lineHeight: 1.7 }}>
                Get the benefits of professional portfolio management at a fraction of the cost.
              </p>
            </div>
            <div className="benefits-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
              {benefits.map((b, i) => (
                <div key={i} style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
                  <div style={{ width: 16, height: 16, borderRadius: '50%', background: 'rgba(201,168,76,0.15)', border: '1px solid rgba(201,168,76,0.4)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, marginTop: 2 }}>
                    <svg width="8" height="6" viewBox="0 0 8 6" fill="none"><path d="M1 3l2 2 4-4" stroke="#C9A84C" strokeWidth="1.5" strokeLinecap="round"/></svg>
                  </div>
                  <span style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 13, color: '#A0A0A0', lineHeight: 1.5 }}>{b}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Divider />

      {/* ── TESTIMONIALS ── */}
      <section className="sec" style={{ padding: 'clamp(56px, 8vw, 112px) 32px', background: '#050505' }}>
        <div style={{ maxWidth: 1320, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: 48 }}>
            <SectionLabel>Social Proof</SectionLabel>
            <SectionHeading>What Members Are Saying</SectionHeading>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 18 }}>
            {testimonials.map(({ name, date, stars, quote }) => (
              <Card key={name}>
                <div style={{ display: 'flex', marginBottom: 12 }}>{Array(stars).fill('★').map((s, i) => <span key={i} style={{ color: '#C9A84C', fontSize: 13 }}>{s}</span>)}</div>
                <p style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 14, color: '#C0C0C0', lineHeight: 1.7, marginBottom: 18, fontStyle: 'italic' }}>"{quote}"</p>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <div style={{ width: 34, height: 34, borderRadius: '50%', background: '#1a1a1a', border: '1px solid #2a2a2a', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'DM Sans, sans-serif', fontSize: 13, fontWeight: 700, color: '#666', flexShrink: 0 }}>{name[0]}</div>
                  <div>
                    <div style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 13, fontWeight: 600, color: '#fff' }}>{name}</div>
                    <div style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 11, color: '#555' }}>{date}</div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
          <div style={{ textAlign: 'center', marginTop: 36 }}>
            <GoldBtn onClick={() => navigate('testimonials')}>View All Testimonials</GoldBtn>
          </div>
        </div>
      </section>

      <Divider />

      {/* ── PRICING ── */}
      <section className="sec" style={{ padding: 'clamp(56px, 8vw, 112px) 32px', background: '#000' }}>
        <div style={{ maxWidth: 1320, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: 48 }}>
            <SectionLabel>Pricing</SectionLabel>
            <SectionHeading>Start Making Better Options Trades Today!</SectionHeading>
            <p style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 14, color: '#666' }}>Trusted by over 11,450 successful traders.</p>
          </div>
          <div className="pricing-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 20, maxWidth: 960, margin: '0 auto' }}>
            {plans.map(({ name, price, per, original, save, featured }) => (
              <div key={name} style={{
                background: '#0D0D0D', border: `1px solid ${featured ? '#C9A84C' : '#1E1E1E'}`,
                borderRadius: 8, padding: '32px 24px', position: 'relative',
                boxShadow: featured ? '0 0 40px rgba(201,168,76,0.1)' : 'none',
                transform: featured ? 'scale(1.02)' : 'scale(1)',
              }}>
                {featured && <div style={{ position: 'absolute', top: -1, left: '50%', transform: 'translateX(-50%)', background: '#C9A84C', color: '#000', fontFamily: 'DM Sans, sans-serif', fontSize: 10, fontWeight: 700, letterSpacing: '0.08em', padding: '4px 14px', borderRadius: '0 0 6px 6px', whiteSpace: 'nowrap' }}>BEST VALUE</div>}
                <h3 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 26, fontWeight: 600, color: '#fff', marginBottom: 4 }}>{name}</h3>
                {save && <div style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 12, color: '#4CAF50', marginBottom: 12 }}>{save}</div>}
                <div style={{ display: 'flex', alignItems: 'baseline', gap: 4, marginBottom: 4 }}>
                  <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 38, fontWeight: 700, color: '#fff' }}>{price}</span>
                  <span style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 13, color: '#666' }}>{per}</span>
                </div>
                {original && <div style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 12, color: '#555', textDecoration: 'line-through', marginBottom: 20 }}>{original}</div>}
                {!original && <div style={{ marginBottom: 20 }}></div>}
                <div style={{ marginBottom: 24 }}>
                  {features.map((f, i) => (
                    <div key={i} style={{ display: 'flex', gap: 10, alignItems: 'flex-start', marginBottom: 9 }}>
                      <svg width="14" height="14" viewBox="0 0 14 14" fill="none" style={{ flexShrink: 0, marginTop: 2 }}><circle cx="7" cy="7" r="6" stroke="#C9A84C" strokeWidth="1"/><path d="M4.5 7l2 2 3-3" stroke="#C9A84C" strokeWidth="1.2" strokeLinecap="round"/></svg>
                      <span style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 13, color: '#888', lineHeight: 1.4 }}>{f}</span>
                    </div>
                  ))}
                </div>
                <GoldBtn style={{ width: '100%', textAlign: 'center' }}>Subscribe</GoldBtn>
              </div>
            ))}
          </div>
          <p style={{ textAlign: 'center', fontFamily: 'DM Sans, sans-serif', fontSize: 12, color: '#444', marginTop: 20 }}>All subscriptions renew automatically. Cancel anytime.</p>
        </div>
      </section>

      <Divider />

      {/* ── FAQ ── */}
      <section className="sec" style={{ padding: 'clamp(56px, 8vw, 112px) 32px', background: '#050505' }}>
        <div style={{ maxWidth: 800, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: 48 }}>
            <SectionLabel>FAQ</SectionLabel>
            <SectionHeading>Get Answers To Your Questions Here</SectionHeading>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {faqs.map(([q, a], i) => (
              <div key={i} style={{ background: '#0D0D0D', border: `1px solid ${faqOpen === i ? '#C9A84C' : '#1E1E1E'}`, borderRadius: 8, overflow: 'hidden', transition: 'border-color 0.2s' }}>
                <button onClick={() => setFaqOpen(faqOpen === i ? null : i)} style={{ width: '100%', background: 'none', border: 'none', cursor: 'pointer', padding: '18px 20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12 }}>
                  <span style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 'clamp(13px, 2vw, 15px)', fontWeight: 500, color: '#fff', textAlign: 'left', lineHeight: 1.4 }}>{q}</span>
                  <span style={{ color: '#C9A84C', fontSize: 20, fontWeight: 300, flexShrink: 0, transition: 'transform 0.2s', display: 'inline-block', transform: faqOpen === i ? 'rotate(45deg)' : 'rotate(0)' }}>+</span>
                </button>
                {faqOpen === i && (
                  <div style={{ padding: '0 20px 18px', fontFamily: 'DM Sans, sans-serif', fontSize: 14, color: '#888', lineHeight: 1.7 }}>{a}</div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <Divider />

      {/* ── FINAL CTA ── */}
      <section style={{ padding: 'clamp(72px, 10vw, 128px) 24px', background: '#000', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 256 256\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'n\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.9\' numOctaves=\'4\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23n)\' opacity=\'0.04\'/%3E%3C/svg%3E")', backgroundSize: '128px', pointerEvents: 'none' }} />
        <div style={{ position: 'relative', textAlign: 'center', maxWidth: 600, margin: '0 auto' }}>
          <SectionHeading style={{ fontSize: 'clamp(28px, 5vw, 56px)' }}>Grow Your Portfolio With Consistent Wins</SectionHeading>
          <p style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 14, color: '#666', marginBottom: 36 }}>All memberships renew automatically. Cancel anytime.</p>
          <GoldBtn onClick={() => navigate('services')} style={{ fontSize: 16, padding: '16px 40px' }}>Sign Up Today</GoldBtn>
        </div>
      </section>
    </div>
  );
};

const MiniChart = () => {
  const ref = React.useRef(null);
  React.useEffect(() => {
    const canvas = ref.current; if (!canvas) return;
    canvas.width = canvas.offsetWidth || 400; canvas.height = canvas.offsetHeight || 200;
    const W = canvas.width, H = canvas.height, ctx = canvas.getContext('2d');
    const ttaPts = [0.1,0.12,0.11,0.15,0.13,0.18,0.22,0.2,0.28,0.32,0.30,0.38,0.45,0.42,0.55,0.60,0.58,0.68,0.72,0.75].map((v,i,a)=>[W*i/(a.length-1),H*0.9-v*H*0.75]);
    const spPts = [0.1,0.105,0.11,0.108,0.115,0.12,0.118,0.125,0.13,0.128,0.135,0.14,0.138,0.145,0.15,0.148,0.155,0.16,0.158,0.165].map((v,i,a)=>[W*i/(a.length-1),H*0.9-v*H*0.75]);
    ctx.clearRect(0,0,W,H);
    [2,4,6,8].forEach(i=>{ctx.beginPath();ctx.moveTo(0,H*i/9);ctx.lineTo(W,H*i/9);ctx.strokeStyle='#1a1a1a';ctx.lineWidth=1;ctx.stroke();});
    const draw=(pts,color)=>{ctx.beginPath();ctx.moveTo(pts[0][0],pts[0][1]);pts.slice(1).forEach(([x,y])=>ctx.lineTo(x,y));ctx.strokeStyle=color;ctx.lineWidth=2;ctx.stroke();};
    draw(spPts,'rgba(160,160,160,0.5)');
    draw(ttaPts,'#C9A84C');
    ctx.font='10px DM Sans';
    ctx.fillStyle='#C9A84C'; ctx.fillText('PAT',ttaPts[ttaPts.length-1][0]+4,ttaPts[ttaPts.length-1][1]);
    ctx.fillStyle='#666'; ctx.fillText('S&P',spPts[spPts.length-1][0]+4,spPts[spPts.length-1][1]);
  },[]);
  return <canvas ref={ref} style={{ width:'100%', height:220, display:'block' }} />;
};

Object.assign(window, { HomePage, MiniChart });
