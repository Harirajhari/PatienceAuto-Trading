
const StrategyPage = ({ navigate }) => {
  const [netProfit, netRef] = useCounter(671001);
  const [winRate, winRef] = useCounter(527);

  const steps = [
    { n: '01', title: 'Initial Consolidation Period', desc: 'We screen stocks undergoing consolidation relative to their market cap. This identifies stocks building energy before a major move.' },
    { n: '02', title: 'Heavy Trading Volume', desc: 'We identify periods of heavy volume at a defined percentage above the normal trading range. Volume precedes price.' },
    { n: '03', title: 'Break Out', desc: 'The stock breaks out of its consolidation range during the heavy volume period. This confirms institutional buying or selling.' },
    { n: '04', title: 'Daily Close Out of Range', desc: 'Our entry signal: the stock closes the trading day above or below the defined high-volume range. Confirmation before entry.' },
    { n: '05', title: 'History Analysis', desc: 'Technical and macro indicators confirm the setup. We analyze the full picture before committing to a position.' },
    { n: '06', title: 'Exit Strategy', desc: 'Profit target calculation using Fibonacci extensions, a two-part sell strategy, and strict stop loss management.' },
  ];

  return (
    <div>
      {/* Hero */}
      <section style={{ padding: 'clamp(100px, 12vw, 160px) clamp(20px, 4vw, 32px) clamp(48px, 6vw, 80px)', background: '#000', borderBottom: '1px solid #1E1E1E' }}>
        <div className="two-col" style={{ maxWidth: 1320, margin: '0 auto' }}>
          <div>
            <SectionLabel>Trading Strategy</SectionLabel>
            <h1 style={{ fontFamily: 'Cormorant Garamond, serif', fontWeight: 600, fontSize: 'clamp(36px, 4.5vw, 60px)', color: '#fff', lineHeight: 1.1, margin: '0 0 24px' }}>
              Our Trading Strategy — Simplified
            </h1>
            <p style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 16, color: '#A0A0A0', lineHeight: 1.7 }}>
              Hey! I'm Tyler — options expert and senior trader at PatienceAuto Trading. I've been trading options for over 12 years, and I built this system to give every retail trader a real edge.
            </p>
          </div>
          <div>
            <Card style={{ display: 'flex', alignItems: 'center', gap: 24, padding: '32px' }}>
              <div style={{ width: 80, height: 80, borderRadius: '50%', background: '#111', border: '1px solid #2a2a2a', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'Cormorant Garamond, serif', fontSize: 32, color: '#C9A84C', flexShrink: 0 }}>TC</div>
              <div>
                <div style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 24, color: '#fff', marginBottom: 4 }}>Tyler Corvin</div>
                <div style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 12, color: '#666', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 12 }}>Founder & Senior Trader</div>
                <div style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 13, color: '#888' }}>12+ years options trading · $671K documented profit</div>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section style={{ padding: 'clamp(56px, 8vw, 112px) clamp(20px, 4vw, 32px)', background: '#050505' }}>
        <div style={{ maxWidth: 1320, margin: '0 auto' }}>
          <SectionLabel>Transparent Results</SectionLabel>
          <SectionHeading>Don't just take my word for it — look at our results.</SectionHeading>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 64, marginTop: 48, alignItems: 'start' }}>
            <div>
              {[
                ['Starting Equity (Jul 2018)', '$100,000.00'],
                ['Equity (Jul 2023)', '$771,001.67'],
                ['Net Profit', '$671,001.67'],
                ['Winning Trades', '337'],
                ['Losing Trades', '302'],
                ['Average Win', '$4,324.02'],
                ['Average Loss', '-$2,603.29'],
                ['Profit Factor', '1.66'],
                ['Win Rate', '52.7%'],
              ].map(([label, value], i) => (
                <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '14px 0', borderBottom: '1px solid #111' }}>
                  <span style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 14, color: '#888' }}>{label}</span>
                  <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 15, fontWeight: 700, color: value.startsWith('-') ? '#F44336' : '#fff' }}>{value}</span>
                </div>
              ))}
            </div>
            <div style={{ position: 'relative', height: 400 }}>
              <Card style={{ height: '100%' }}>
                <div style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 11, color: '#666', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 16 }}>Portfolio Growth vs S&P 500</div>
                <MiniChart />
                <div style={{ display: 'flex', gap: 20, marginTop: 16 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}><div style={{ width: 24, height: 2, background: '#C9A84C' }}></div><span style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 12, color: '#888' }}>PatienceAuto</span></div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}><div style={{ width: 24, height: 2, background: '#555' }}></div><span style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 12, color: '#888' }}>S&P 500</span></div>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* What Makes Us Different */}
      <section style={{ padding: 'clamp(56px, 8vw, 112px) clamp(20px, 4vw, 32px)', background: '#000' }}>
        <div style={{ maxWidth: 1320, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: 48 }}>
            <SectionLabel>Our Edge</SectionLabel>
            <SectionHeading>What Makes Us Different</SectionHeading>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 24 }}>
            {[
              { title: 'Over 24,000 Data Sets', desc: 'Automated data screening combined with analyst review. Every setup is vetted against thousands of historical data points before we send an alert.' },
              { title: 'Risk Management as Key to Profitability', desc: 'Position sizing + stop loss = profit factor over 1.66. Most traders focus on finding winners. We focus on surviving losers. That\'s the real edge.' },
              { title: 'Profit Target Calculation', desc: 'Fibonacci extensions, a two-part sell strategy, and data-driven exit points. We never guess when to sell — the system tells us.' },
            ].map(({ title, desc }) => (
              <Card key={title}>
                <h3 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 26, fontWeight: 600, color: '#fff', marginBottom: 16, lineHeight: 1.2 }}>{title}</h3>
                <p style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 14, color: '#888', lineHeight: 1.7 }}>{desc}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Absolute Return Banner */}
      <section style={{ padding: '80px 32px', background: '#050505', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 256 256\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'n\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.9\' numOctaves=\'4\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23n)\' opacity=\'0.03\'/%3E%3C/svg%3E")', backgroundSize: '128px' }} />
        <div style={{ position: 'relative' }}>
          <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 'clamp(48px, 8vw, 96px)', fontWeight: 700, color: '#C9A84C', marginBottom: 16 }}>474%</div>
          <div style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 32, color: '#fff', marginBottom: 12 }}>Absolute Return</div>
          <p style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 15, color: '#666', maxWidth: 520, margin: '0 auto' }}>We beat the market consistently — 474% vs 25% absolute return for the S&P 500 over the same period.</p>
        </div>
      </section>

      {/* 6 Steps */}
      <section style={{ padding: 'clamp(56px, 8vw, 112px) clamp(20px, 4vw, 32px)', background: '#000' }}>
        <div style={{ maxWidth: 900, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: 56 }}>
            <SectionLabel>Methodology</SectionLabel>
            <SectionHeading>Our Methodology: Simplified in 6 Steps</SectionHeading>
          </div>
          <div style={{ position: 'relative' }}>
            <div style={{ position: 'absolute', left: 28, top: 0, bottom: 0, width: 1, background: 'linear-gradient(#C9A84C, transparent)' }}></div>
            {steps.map(({ n, title, desc }, i) => (
              <div key={n} style={{ display: 'flex', gap: 40, marginBottom: 40, position: 'relative' }}>
                <div style={{ width: 56, height: 56, borderRadius: '50%', background: '#0D0D0D', border: '1px solid #C9A84C', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, fontFamily: 'JetBrains Mono, monospace', fontSize: 13, fontWeight: 700, color: '#C9A84C', zIndex: 1 }}>{n}</div>
                <div style={{ paddingTop: 12 }}>
                  <h3 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 24, fontWeight: 600, color: '#fff', marginBottom: 8 }}>{title}</h3>
                  <p style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 14, color: '#888', lineHeight: 1.7 }}>{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Volume Confirmation */}
      <section style={{ padding: 'clamp(56px, 8vw, 112px) clamp(20px, 4vw, 32px)', background: '#050505' }}>
        <div style={{ maxWidth: 1320, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: 48 }}>
            <SectionLabel>The Formula</SectionLabel>
            <SectionHeading>Introducing the Volume Confirmation Formula</SectionHeading>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 20 }}>
            {['Proven Process', 'Profit Target Calculation & Risk Management', 'History of Profitability (53% win rate)', 'Clear Signal in a Noisy Market'].map((t) => (
              <Card key={t} style={{ textAlign: 'center', padding: '32px 24px' }}>
                <div style={{ width: 48, height: 48, borderRadius: 8, background: 'rgba(201,168,76,0.08)', border: '1px solid rgba(201,168,76,0.2)', margin: '0 auto 20px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="none"><polyline points="2,16 6,10 10,13 18,4" stroke="#C9A84C" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none"/></svg>
                </div>
                <h3 style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 15, fontWeight: 600, color: '#fff', lineHeight: 1.4 }}>{t}</h3>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding: 'clamp(56px, 8vw, 112px) clamp(20px, 4vw, 32px)', background: '#000', textAlign: 'center' }}>
        <SectionHeading>Ready to trade with our proven methodology?</SectionHeading>
        <p style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 15, color: '#666', marginBottom: 32 }}>Join 11,450+ members and start trading with a real edge.</p>
        <GoldBtn onClick={() => navigate('services')} style={{ fontSize: 16, padding: '16px 40px' }}>Get Started</GoldBtn>
      </section>
    </div>
  );
};
Object.assign(window, { StrategyPage });
