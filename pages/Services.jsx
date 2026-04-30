
const ServiceHero = ({ label, title, sub }) => (
  <section style={{ padding: 'clamp(100px, 12vw, 160px) clamp(20px, 4vw, 32px) clamp(48px, 6vw, 80px)', background: '#000', borderBottom: '1px solid #1E1E1E' }}>
    <div style={{ maxWidth: 800, margin: '0 auto', textAlign: 'center' }}>
      <SectionLabel>{label}</SectionLabel>
      <h1 style={{ fontFamily: 'Cormorant Garamond, serif', fontWeight: 600, fontSize: 'clamp(36px, 5vw, 64px)', color: '#fff', lineHeight: 1.1, margin: '0 0 24px' }}>{title}</h1>
      <p style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 17, color: '#A0A0A0', lineHeight: 1.7 }}>{sub}</p>
    </div>
  </section>
);

const AlertBox = ({ lines }) => (
  <div style={{ background: '#060606', border: '1px solid #1E1E1E', borderRadius: 8, padding: '24px 28px', fontFamily: 'JetBrains Mono, monospace', fontSize: 13 }}>
    <div style={{ marginBottom: 12, display: 'flex', alignItems: 'center', gap: 8 }}>
      <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#4CAF50' }}></div>
      <span style={{ color: '#555', fontSize: 11, letterSpacing: '0.1em' }}>LIVE ALERT</span>
    </div>
    {lines.map((l, i) => (
      <div key={i} style={{ color: i === 0 ? '#C9A84C' : '#888', marginBottom: 6, lineHeight: 1.6 }}>{l}</div>
    ))}
  </div>
);

const ServiceCTA = ({ navigate }) => (
  <section style={{ padding: 'clamp(56px, 8vw, 112px) clamp(20px, 4vw, 32px)', background: '#000', textAlign: 'center' }}>
    <SectionHeading>Ready to get started?</SectionHeading>
    <p style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 15, color: '#666', marginBottom: 32 }}>All plans include all three services — options, futures, and stocks.</p>
    <div style={{ display: 'flex', gap: 14, justifyContent: 'center', flexWrap: 'wrap' }}>
      <GoldBtn onClick={() => navigate('services')} style={{ fontSize: 15, padding: '14px 36px' }}>View Pricing</GoldBtn>
      <GhostBtn onClick={() => navigate('strategy')}>See Full Track Record</GhostBtn>
    </div>
  </section>
);

const ServicesLandingPage = ({ navigate }) => (
  <div>
    <ServiceHero label="Services" title="Our Trading Services" sub="Professional-grade alerts for options, futures, and stocks — tailored for every market condition." />
    <section style={{ padding: 'clamp(56px, 8vw, 112px) clamp(20px, 4vw, 32px)', background: '#050505' }}>
      <div style={{ maxWidth: 1100, margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 24 }}>
        {[
          { page: 'options', title: 'Options', sub: 'Real-time options alerts targeting 10–25% gains per trade, powered by our Volume Confirmation Formula.', tag: 'Most Popular' },
          { page: 'futures', title: 'Futures', sub: 'Trade the markets around the clock with our futures alert system — commodities, indices, and more.', tag: null },
          { page: 'stocks', title: 'Stocks', sub: 'Swing trade alerts on common stocks — clear buy and sell signals, no guesswork required.', tag: null },
        ].map(({ page, title, sub, tag }) => (
          <div key={page} onClick={() => navigate(page)} style={{ background: '#0D0D0D', border: '1px solid #1E1E1E', borderRadius: 8, padding: '36px 28px', cursor: 'pointer', position: 'relative', transition: 'border-color 0.2s, box-shadow 0.2s' }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = '#C9A84C'; e.currentTarget.style.boxShadow = '0 0 24px rgba(201,168,76,0.08)'; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = '#1E1E1E'; e.currentTarget.style.boxShadow = 'none'; }}>
            {tag && <div style={{ position: 'absolute', top: 16, right: 16, background: '#C9A84C', color: '#000', fontFamily: 'DM Sans, sans-serif', fontSize: 10, fontWeight: 700, letterSpacing: '0.08em', padding: '3px 10px', borderRadius: 3 }}>{tag}</div>}
            <h3 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 36, fontWeight: 600, color: '#fff', marginBottom: 16 }}>{title}</h3>
            <p style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 14, color: '#888', lineHeight: 1.65, marginBottom: 24 }}>{sub}</p>
            <span style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 13, color: '#C9A84C' }}>Learn more →</span>
          </div>
        ))}
      </div>
    </section>
    <ServiceCTA navigate={navigate} />
  </div>
);

const OptionsPage = ({ navigate }) => {
  const wins = [
    { ticker: 'TSLA', gain: '+171%', dollar: '+$13,217' },
    { ticker: 'WMT', gain: '+103%', dollar: '+$8,750' },
    { ticker: 'AAPL', gain: '+233%', dollar: '+$21,500' },
    { ticker: 'MU', gain: '+143%', dollar: '+$11,250' },
    { ticker: 'WBA', gain: '+116%', dollar: '+$8,989' },
    { ticker: 'TWTR', gain: '+327%', dollar: '+$24,700' },
  ];
  return (
    <div>
      <ServiceHero label="Options Alerts" title="Options Trading Alerts" sub="Real-time options alerts targeting 10–25% gains per trade, powered by our Volume Confirmation Formula." />
      <section style={{ padding: 'clamp(56px, 8vw, 112px) clamp(20px, 4vw, 32px)', background: '#050505' }}>
        <div className="two-col-start" style={{ maxWidth: 1320, margin: '0 auto' }}>
          <div>
            <SectionLabel>How It Works</SectionLabel>
            <SectionHeading>How Options Alerts Work</SectionHeading>
            <p style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 15, color: '#A0A0A0', lineHeight: 1.7, marginBottom: 24 }}>We use calls and puts depending on market direction. Every alert includes the ticker, option type (call/put), strike price, expiration date, and position size (full or half).</p>
            <p style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 15, color: '#A0A0A0', lineHeight: 1.7, marginBottom: 32 }}>When we exit, you get a sell alert with the exact price and P&L. Complete transparency — no hidden trades.</p>
            <AlertBox lines={[
              'BUY ALERT · OXY Nov19 $29 Calls',
              'Entry: $4.75 · Full size',
              'Strategy: Volume Breakout · Swing',
              '────────────────────────────────',
              'SELL ALERT · F Oct15 $12 Calls',
              'Exit: $4.15 · Nice win overall!',
            ]} />
          </div>
          <div>
            <SectionLabel>Alert Delivery</SectionLabel>
            <SectionHeading>Delivered In Real-Time</SectionHeading>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16, marginBottom: 32 }}>
              {['Telegram', 'SMS Text Message', 'Email'].map(ch => (
                <div key={ch} style={{ display: 'flex', alignItems: 'center', gap: 16, padding: '16px 20px', background: '#0D0D0D', border: '1px solid #1E1E1E', borderRadius: 8 }}>
                  <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#4CAF50', flexShrink: 0 }}></div>
                  <span style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 15, color: '#fff' }}>{ch}</span>
                </div>
              ))}
            </div>
            <p style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 13, color: '#666', lineHeight: 1.7 }}>Alerts sent in real-time during US trading hours (9:30 AM – 4:00 PM ET). Most alerts are actionable within 15–30 minutes of receipt.</p>
          </div>
        </div>
      </section>
      <section style={{ padding: 'clamp(56px, 8vw, 112px) clamp(20px, 4vw, 32px)', background: '#000' }}>
        <div style={{ maxWidth: 1320, margin: '0 auto' }}>
          <SectionLabel>Performance</SectionLabel>
          <SectionHeading>Recent Options Wins</SectionHeading>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: 16, marginTop: 40 }}>
            {wins.map(({ ticker, gain, dollar }) => (
              <Card key={ticker} style={{ textAlign: 'center' }}>
                <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 13, fontWeight: 700, color: '#555', marginBottom: 12 }}>{ticker}</div>
                <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 28, fontWeight: 700, color: '#C9A84C', marginBottom: 4 }}>{gain}</div>
                <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 13, color: '#4CAF50' }}>{dollar}</div>
              </Card>
            ))}
          </div>
        </div>
      </section>
      <ServiceCTA navigate={navigate} />
    </div>
  );
};

const FuturesPage = ({ navigate }) => (
  <div>
    <ServiceHero label="Futures Alerts" title="Futures Trading Alerts" sub="Trade the markets around the clock with our futures alert system — commodities, indices, and more." />
    <section style={{ padding: 'clamp(56px, 8vw, 112px) clamp(20px, 4vw, 32px)', background: '#050505' }}>
      <div style={{ maxWidth: 1320, margin: '0 auto' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 64, alignItems: 'start' }}>
          <div>
            <SectionLabel>Fundamentals</SectionLabel>
            <SectionHeading>What Are Futures?</SectionHeading>
            <p style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 15, color: '#A0A0A0', lineHeight: 1.7, marginBottom: 20 }}>Futures contracts are agreements to buy or sell an asset at a predetermined price at a future date. Unlike options, futures obligate both parties to execute the trade.</p>
            <p style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 15, color: '#A0A0A0', lineHeight: 1.7, marginBottom: 32 }}>Key markets we trade: S&P 500 Futures (ES), NASDAQ Futures (NQ), Crude Oil (CL), Gold (GC), and Treasury Bonds.</p>
            <AlertBox lines={[
              'BUY ALERT · ES Dec $4,520 Futures',
              'Entry: $4,518.50 · Full size',
              'Stop: $4,490 · Target: $4,580',
              '────────────────────────────────',
              'SELL ALERT · NQ Dec @ 15,890',
              'Exit: $15,892 · Profit: +$1,240',
            ]} />
          </div>
          <div>
            <SectionLabel>Our Approach</SectionLabel>
            <SectionHeading>How We Trade Futures</SectionHeading>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              {[['Trend-Following System', 'We identify macro trends and ride them with defined entries and exits. No guessing, no noise.'], ['Risk-Controlled Position Sizing', 'Every futures trade has a defined dollar risk per contract. We never risk more than a set percentage of the portfolio.'], ['Real-Time Entry & Exit Alerts', 'Alerts sent the moment we enter or exit. Includes contract, price, stop loss, and profit target.']].map(([t, d]) => (
                <Card key={t}>
                  <h3 style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 15, fontWeight: 600, color: '#fff', marginBottom: 8 }}>{t}</h3>
                  <p style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 13, color: '#666', lineHeight: 1.6 }}>{d}</p>
                </Card>
              ))}
            </div>
          </div>
        </div>
        <div style={{ marginTop: 56 }}>
          <SectionLabel>Markets Covered</SectionLabel>
          <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap', marginTop: 20 }}>
            {[['ES', 'S&P 500'], ['NQ', 'NASDAQ'], ['CL', 'Crude Oil'], ['GC', 'Gold'], ['ZB', 'T-Bonds']].map(([sym, name]) => (
              <div key={sym} style={{ background: '#0D0D0D', border: '1px solid #1E1E1E', borderRadius: 8, padding: '16px 24px', textAlign: 'center', minWidth: 100 }}>
                <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 20, fontWeight: 700, color: '#C9A84C', marginBottom: 4 }}>{sym}</div>
                <div style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 12, color: '#666' }}>{name}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
    <ServiceCTA navigate={navigate} />
  </div>
);

const StocksPage = ({ navigate }) => (
  <div>
    <ServiceHero label="Stock Alerts" title="Stock Trading Alerts" sub="Swing trade alerts on common stocks — clear buy and sell signals, no guesswork required." />
    <section style={{ padding: 'clamp(56px, 8vw, 112px) clamp(20px, 4vw, 32px)', background: '#050505' }}>
      <div style={{ maxWidth: 1320, margin: '0 auto' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 64, alignItems: 'start' }}>
          <div>
            <SectionLabel>How It Works</SectionLabel>
            <SectionHeading>Stock Alert Format</SectionHeading>
            <p style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 15, color: '#A0A0A0', lineHeight: 1.7, marginBottom: 32 }}>We trade stocks when options are too expensive, have low liquidity, or when the underlying move is best captured directly in shares.</p>
            <AlertBox lines={[
              'BUY ALERT · GNRC Stock',
              'Entry: $350.89 · Full size',
              'Stop: $330 · Swing trade',
              '────────────────────────────────',
              'SELL ALERT · KHC Stock',
              'Exit: $43.04 · Nice win overall.',
            ]} />
          </div>
          <div>
            <SectionLabel>Strategy</SectionLabel>
            <SectionHeading>Three Pillars of Stock Trading</SectionHeading>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              {[['Volume Breakout Detection', 'We use the same Volume Confirmation Formula for stocks — identifying breakouts with institutional backing.'], ['Swing Trading Method', 'Multi-day to multi-week holds. We capture large directional moves rather than day-trading noise.'], ['Risk-First Approach', 'Stop losses set at entry. If the stock doesn\'t behave as expected, we exit quickly and preserve capital.']].map(([t, d]) => (
                <Card key={t}>
                  <h3 style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 15, fontWeight: 600, color: '#fff', marginBottom: 8 }}>{t}</h3>
                  <p style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 13, color: '#666', lineHeight: 1.6 }}>{d}</p>
                </Card>
              ))}
            </div>
          </div>
        </div>
        <div style={{ marginTop: 56, overflowX: 'auto' }}>
          <SectionLabel>Recent Stock Trades</SectionLabel>
          <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: 24, fontFamily: 'DM Sans, sans-serif' }}>
            <thead><tr style={{ borderBottom: '1px solid #1E1E1E' }}>
              {['Ticker', 'Entry', 'Exit', '% Return', 'Holding Period'].map(h => (
                <th key={h} style={{ padding: '12px 16px', textAlign: 'left', fontSize: 11, color: '#666', fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase' }}>{h}</th>
              ))}
            </tr></thead>
            <tbody>
              {[['TSLA', '$248.40', '$310.20', '+24.9%', '18 days'], ['GNRC', '$350.89', '$412.10', '+17.4%', '12 days'], ['KHC', '$38.20', '$43.04', '+12.7%', '9 days'], ['WMT', '$143.50', '$163.20', '+13.7%', '22 days'], ['NVDA', '$380.00', '$495.00', '+30.3%', '28 days']].map(([t, en, ex, r, h], i) => (
                <tr key={i} style={{ borderBottom: '1px solid #111' }}
                  onMouseEnter={e => e.currentTarget.style.background = '#0D0D0D'}
                  onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
                  <td style={{ padding: '14px 16px', fontFamily: 'JetBrains Mono, monospace', color: '#fff', fontWeight: 600 }}>{t}</td>
                  <td style={{ padding: '14px 16px', fontFamily: 'JetBrains Mono, monospace', color: '#888' }}>{en}</td>
                  <td style={{ padding: '14px 16px', fontFamily: 'JetBrains Mono, monospace', color: '#888' }}>{ex}</td>
                  <td style={{ padding: '14px 16px', fontFamily: 'JetBrains Mono, monospace', color: '#4CAF50', fontWeight: 700 }}>{r}</td>
                  <td style={{ padding: '14px 16px', fontFamily: 'DM Sans, sans-serif', color: '#666', fontSize: 13 }}>{h}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
    <ServiceCTA navigate={navigate} />
  </div>
);

Object.assign(window, { ServicesLandingPage, OptionsPage, FuturesPage, StocksPage });
