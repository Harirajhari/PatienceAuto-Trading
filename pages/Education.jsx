
const EducationPage = ({ navigate }) => {
  const categories = [
    { title: "Beginner's Guide to Options Trading", desc: 'What are options, calls, puts, strike price, and expiration. The complete foundation for new traders.', level: 'Beginner' },
    { title: 'Advanced Options Strategies', desc: 'Iron condors, spreads, straddles, covered calls, and our proprietary Volume Confirmation Formula.', level: 'Advanced' },
    { title: 'Futures Trading Fundamentals', desc: 'Contracts, margin, leverage, commodities, and index futures. How to profit around the clock.', level: 'Intermediate' },
    { title: 'Stocks & Swing Trading', desc: 'Chart patterns, trend analysis, breakout trading, and how to identify high-probability setups.', level: 'Intermediate' },
    { title: 'Risk Management Masterclass', desc: 'Position sizing, stop losses, profit targets, and our Target Profit Calculation formula.', level: 'All Levels' },
    { title: 'Reading Market Volume', desc: 'Volume confirmation formula, volume breakouts, and how volume predicts price moves before they happen.', level: 'Advanced' },
  ];

  return (
    <div>
      {/* Hero */}
      <section style={{ padding: 'clamp(100px, 12vw, 160px) clamp(20px, 4vw, 32px) clamp(48px, 6vw, 80px)', background: '#000', borderBottom: '1px solid #1E1E1E' }}>
        <div style={{ maxWidth: 800, margin: '0 auto', textAlign: 'center' }}>
          <SectionLabel>Research Academy</SectionLabel>
          <h1 style={{ fontFamily: 'Cormorant Garamond, serif', fontWeight: 600, fontSize: 'clamp(36px, 5vw, 64px)', color: '#fff', lineHeight: 1.1, margin: '0 0 24px' }}>
            Master the Markets with Our Research Academy
          </h1>
          <p style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 17, color: '#A0A0A0', lineHeight: 1.7 }}>
            Comprehensive educational resources for beginner to advanced traders — options, futures, and stocks.
          </p>
        </div>
      </section>

      {/* Categories */}
      <section style={{ padding: 'clamp(56px, 8vw, 112px) clamp(20px, 4vw, 32px)', background: '#050505' }}>
        <div style={{ maxWidth: 1320, margin: '0 auto' }}>
          <SectionLabel>Courses</SectionLabel>
          <SectionHeading>Trading Education Library</SectionHeading>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 24, marginTop: 40 }}>
            {categories.map(({ title, desc, level }) => (
              <Card key={title} style={{ cursor: 'pointer' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 16 }}>
                  <span style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 11, color: '#C9A84C', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', background: 'rgba(201,168,76,0.08)', padding: '3px 10px', borderRadius: 3 }}>{level}</span>
                </div>
                <h3 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 22, fontWeight: 600, color: '#fff', marginBottom: 12, lineHeight: 1.3 }}>{title}</h3>
                <p style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 13.5, color: '#888', lineHeight: 1.65, marginBottom: 20 }}>{desc}</p>
                <button style={{ background: 'none', border: '1px solid #2a2a2a', cursor: 'pointer', fontFamily: 'DM Sans, sans-serif', fontSize: 13, color: '#C9A84C', padding: '8px 16px', borderRadius: 4 }}>View Course →</button>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Resources */}
      <section style={{ padding: 'clamp(56px, 8vw, 112px) clamp(20px, 4vw, 32px)', background: '#000' }}>
        <div style={{ maxWidth: 1320, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: 48 }}>
            <SectionLabel>Member Resources</SectionLabel>
            <SectionHeading>Exclusive Member Resources</SectionHeading>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 24 }}>
            {[
              { title: '42-Page Chart Patterns Cheat Sheet', desc: 'Every major chart pattern with entry, exit, and stop loss guidelines. Printable PDF.', tag: 'PDF' },
              { title: 'Beginner Options Trading Course', desc: 'Start from zero. Understand options, how we use them, and how to follow our alerts.', tag: 'PDF' },
              { title: 'Advanced Options Trading Course', desc: 'Dive deep into multi-leg strategies, volatility trading, and our full methodology.', tag: 'PDF' },
            ].map(({ title, desc, tag }) => (
              <Card key={title}>
                <div style={{ width: 48, height: 48, background: 'rgba(201,168,76,0.08)', border: '1px solid rgba(201,168,76,0.2)', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 20, fontFamily: 'DM Sans, sans-serif', fontSize: 11, fontWeight: 700, color: '#C9A84C', letterSpacing: '0.05em' }}>{tag}</div>
                <h3 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 22, fontWeight: 600, color: '#fff', marginBottom: 12, lineHeight: 1.3 }}>{title}</h3>
                <p style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 13.5, color: '#888', lineHeight: 1.65, marginBottom: 24 }}>{desc}</p>
                <GoldBtn>Access Now</GoldBtn>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Video Library */}
      <section style={{ padding: 'clamp(56px, 8vw, 112px) clamp(20px, 4vw, 32px)', background: '#050505' }}>
        <div style={{ maxWidth: 1320, margin: '0 auto' }}>
          <SectionLabel>Video Library</SectionLabel>
          <SectionHeading>Video Learning Library</SectionHeading>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 20, marginTop: 40 }}>
            {[
              'How to Read a Stock Chart in 10 Minutes',
              'Understanding Options Greeks',
              'Our Volume Confirmation Formula Explained',
              'How to Manage Risk Like a Pro',
              'Live Trade Walkthrough — TSLA Options',
              'Setting Up Your Telegram Alerts',
            ].map((title, i) => (
              <div key={i} style={{ background: '#0D0D0D', border: '1px solid #1E1E1E', borderRadius: 8, overflow: 'hidden', cursor: 'pointer' }}
                onMouseEnter={e => e.currentTarget.style.borderColor = '#C9A84C'}
                onMouseLeave={e => e.currentTarget.style.borderColor = '#1E1E1E'}>
                <div style={{ height: 160, background: '#0a0a0a', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
                  <div style={{ width: 1, position: 'absolute', inset: 0, background: 'repeating-linear-gradient(45deg, #111 0px, #111 2px, #0d0d0d 2px, #0d0d0d 12px)', opacity: 0.5 }}></div>
                  <div style={{ width: 52, height: 52, borderRadius: '50%', background: 'rgba(201,168,76,0.1)', border: '1px solid rgba(201,168,76,0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', zIndex: 1 }}>
                    <div style={{ width: 0, height: 0, borderTop: '9px solid transparent', borderBottom: '9px solid transparent', borderLeft: '16px solid #C9A84C', marginLeft: 3 }}></div>
                  </div>
                </div>
                <div style={{ padding: '16px 20px' }}>
                  <div style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 14, fontWeight: 500, color: '#fff', marginBottom: 6 }}>{title}</div>
                  <div style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 12, color: '#555' }}>Members only · HD Video</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding: 'clamp(56px, 8vw, 112px) clamp(20px, 4vw, 32px)', background: '#000', textAlign: 'center' }}>
        <SectionHeading>Access the Full Education Library</SectionHeading>
        <p style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 15, color: '#666', marginBottom: 32 }}>Become a member to unlock all courses, videos, and resources.</p>
        <GoldBtn onClick={() => navigate('services')} style={{ fontSize: 16, padding: '16px 40px' }}>Join Today</GoldBtn>
      </section>
    </div>
  );
};
Object.assign(window, { EducationPage });
