
const AboutPage = ({ navigate }) => (
  <div>
    {/* Hero */}
    <section style={{ padding: 'clamp(100px, 12vw, 160px) clamp(20px, 4vw, 32px) clamp(48px, 6vw, 80px)', background: '#000', borderBottom: '1px solid #1E1E1E' }}>
      <div style={{ maxWidth: 1320, margin: '0 auto' }} className="two-col">
        <div>
          <SectionLabel>About Us</SectionLabel>
          <h1 style={{ fontFamily: 'Cormorant Garamond, serif', fontWeight: 600, fontSize: 'clamp(36px, 4.5vw, 60px)', color: '#fff', lineHeight: 1.1, margin: '0 0 24px' }}>
            We are a team of Professional Traders, Mentors and Money Managers.
          </h1>
          <p style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 16, color: '#A0A0A0', lineHeight: 1.7, marginBottom: 32 }}>
            Instantly reduce losing trades and get started with the #1 trading alert service on the planet.
          </p>
          <GoldBtn onClick={() => navigate('services')}>Get Started</GoldBtn>
        </div>
        <div>
          <Card style={{ height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <div style={{ textAlign: 'center' }}>
              <div style={{ width: 80, height: 80, background: '#1a1a1a', borderRadius: '50%', margin: '0 auto 16px', border: '1px solid #2a2a2a', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'Cormorant Garamond, serif', fontSize: 32, color: '#C9A84C' }}>TC</div>
              <div style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 13, color: '#555', letterSpacing: '0.08em', textTransform: 'uppercase' }}>Founder & Lead Trader</div>
              <div style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 24, color: '#fff', marginTop: 8 }}>Tyler Corvin</div>
            </div>
          </Card>
        </div>
      </div>
    </section>

    {/* Founder Story */}
    <section style={{ padding: 'clamp(56px, 8vw, 112px) clamp(20px, 4vw, 32px)', background: '#050505' }}>
      <div className="two-col-start" style={{ maxWidth: 1320, margin: '0 auto' }}>
        <div>
          <Card style={{ textAlign: 'center', padding: '40px 28px' }}>
            <div style={{ width: 120, height: 120, borderRadius: '50%', background: '#111', border: '1px solid #2a2a2a', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px', fontFamily: 'Cormorant Garamond, serif', fontSize: 48, color: '#C9A84C' }}>TC</div>
            <div style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 22, color: '#fff', marginBottom: 4 }}>Tyler Corvin</div>
            <div style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 12, color: '#666', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 20 }}>Founder & Senior Trader</div>
            <div style={{ display: 'flex', justifyContent: 'center', gap: 24 }}>
              {[['12+', 'Years Trading'], ['$671K', 'Net Profit'], ['52.7%', 'Win Rate']].map(([v, l]) => (
                <div key={l} style={{ textAlign: 'center' }}>
                  <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 18, fontWeight: 700, color: '#C9A84C' }}>{v}</div>
                  <div style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 10, color: '#555', marginTop: 2 }}>{l}</div>
                </div>
              ))}
            </div>
          </Card>
        </div>
        <div>
          <SectionLabel>Our Story</SectionLabel>
          <SectionHeading>We are passionate about trading in the stock market</SectionHeading>
          {[
            'My name is Tyler Corvin, and I am an investment professional passionate about trading in the stock market. I research my investments obsessively, confident that the more I learn, the better I do.',
            'I started my career as a teacher, which gave me a deep appreciation for clear, structured communication — a skill that translates directly into how we present our trading methodology.',
            'After years of developing and refining my Volume Confirmation Formula, I achieved consistent results that I knew could change other traders\' lives. That\'s when I launched PatienceAuto Trading.',
            'Our mission is simple: provide transparent, data-driven trading alerts that help serious retail traders stop guessing and start winning. We\'re not here to sell dreams — we\'re here to show you a process that works.',
          ].map((para, i) => (
            <p key={i} style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 15, color: '#A0A0A0', lineHeight: 1.8, marginBottom: 20 }}>{para}</p>
          ))}
        </div>
      </div>
    </section>

    {/* Features Grid */}
    <section style={{ padding: 'clamp(56px, 8vw, 112px) clamp(20px, 4vw, 32px)', background: '#000' }}>
      <div style={{ maxWidth: 1320, margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: 56 }}>
          <SectionLabel>Everything Included</SectionLabel>
          <SectionHeading>Everything a trader needs, all in one place</SectionHeading>
          <p style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 15, color: '#666' }}>Learn how to trade successfully and become profitable in any market condition.</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 20 }}>
          {[
            ['Instantly reduce incidence of losing trades', 'Our screening process eliminates low-probability setups before they reach you.'],
            ['Avoid trading risk outside our green zone', 'Every alert is validated against our risk parameters. If it doesn\'t pass, it doesn\'t get sent.'],
            ['100%+ profit potential alerts', 'We specifically target options setups with 100%+ upside while managing downside risk.'],
            ['Beat average market returns by 20%+', '5 years of documented performance consistently outpacing the S&P 500.'],
            ['Strategies for up and down markets', 'Bull spreads, bear puts, iron condors — we profit regardless of market direction.'],
            ['Educational database', 'Videos, guides, courses, and a 42-page chart patterns cheat sheet included.'],
            ['Real-time portfolio tracker', 'Track every open position, your P&L, and performance metrics in your member dashboard.'],
            ['Research tools', 'Idea lists and a stock screener to find opportunities before they happen.'],
          ].map(([title, desc], i) => (
            <Card key={i}>
              <h3 style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 15, fontWeight: 600, color: '#fff', marginBottom: 8 }}>{title}</h3>
              <p style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 13, color: '#666', lineHeight: 1.6 }}>{desc}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>

    {/* CTA */}
    <section style={{ padding: 'clamp(56px, 8vw, 112px) clamp(20px, 4vw, 32px)', background: '#050505', textAlign: 'center' }}>
      <div style={{ maxWidth: 600, margin: '0 auto' }}>
        <SectionHeading>Ready to trade with confidence?</SectionHeading>
        <p style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 15, color: '#666', marginBottom: 32 }}>Join over 11,450 traders who have transformed their results.</p>
        <GoldBtn onClick={() => navigate('services')} style={{ fontSize: 16, padding: '16px 40px' }}>Get Started Today</GoldBtn>
      </div>
    </section>
  </div>
);

Object.assign(window, { AboutPage });
