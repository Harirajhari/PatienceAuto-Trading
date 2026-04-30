
const GivingPage = ({ navigate }) => (
  <div>
    <section style={{ padding: 'clamp(100px, 12vw, 160px) clamp(20px, 4vw, 32px) clamp(48px, 6vw, 80px)', background: '#000', borderBottom: '1px solid #1E1E1E' }}>
      <div style={{ maxWidth: 800, margin: '0 auto', textAlign: 'center' }}>
        <SectionLabel>Giving Back</SectionLabel>
        <h1 style={{ fontFamily: 'Cormorant Garamond, serif', fontWeight: 600, fontSize: 'clamp(36px, 5vw, 64px)', color: '#fff', lineHeight: 1.1, margin: '0 0 24px' }}>
          Giving Back — It's What We're About
        </h1>
        <p style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 17, color: '#A0A0A0', lineHeight: 1.7 }}>
          We believe financial freedom comes with a responsibility to uplift others.
        </p>
      </div>
    </section>
    <section style={{ padding: 'clamp(56px, 8vw, 112px) clamp(20px, 4vw, 32px)', background: '#050505' }}>
      <div style={{ maxWidth: 900, margin: '0 auto' }}>
        <SectionLabel>Our Mission</SectionLabel>
        <SectionHeading>Trading has the power to transform lives</SectionHeading>
        {['Trading has transformed our lives — and we want to use that to transform others\' lives too. When we started PatienceAuto Trading, we made a commitment: a portion of every membership goes directly toward giving back.',
          'We volunteer with refugee communities in the Middle East, providing financial literacy education to families rebuilding their lives from the ground up. We\'ve seen firsthand how understanding money and markets can change everything.',
          '"Trading has given me freedom. Freedom of time, freedom of choice, freedom from financial stress. That freedom carries a responsibility — to share it, to teach it, to pay it forward." — Tyler Corvin'].map((para, i) => (
          <p key={i} style={{ fontFamily: i === 2 ? 'Cormorant Garamond, serif' : 'DM Sans, sans-serif', fontSize: i === 2 ? 22 : 15, fontStyle: i === 2 ? 'italic' : 'normal', color: i === 2 ? '#C9A84C' : '#A0A0A0', lineHeight: 1.8, marginBottom: 24, borderLeft: i === 2 ? '2px solid #C9A84C' : 'none', paddingLeft: i === 2 ? 24 : 0 }}>{para}</p>
        ))}
      </div>
    </section>
    <section style={{ padding: 'clamp(56px, 8vw, 112px) clamp(20px, 4vw, 32px)', background: '#000' }}>
      <div style={{ maxWidth: 1100, margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: 48 }}>
          <SectionLabel>Initiatives</SectionLabel>
          <SectionHeading>Giving Initiatives</SectionHeading>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 24 }}>
          {[['Global Volunteer Programs', 'Our team volunteers annually with humanitarian organizations in the Middle East and Southeast Asia, providing financial education and trading literacy.'],
            ['Financial Education for Underserved Communities', 'We run free workshops and provide scholarship memberships for individuals in underserved communities who want to learn to trade but can\'t afford membership.'],
            ['Charitable Partnerships', 'We partner with established charitable organizations to ensure our giving reaches those who need it most with full accountability and transparency.']].map(([title, desc]) => (
            <Card key={title}>
              <div style={{ width: 40, height: 40, borderRadius: 8, background: 'rgba(201,168,76,0.08)', border: '1px solid rgba(201,168,76,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 20 }}>
                <svg width="18" height="18" viewBox="0 0 18 18" fill="none"><path d="M9 2L11 7H16L12 10.5L13.5 16L9 12.5L4.5 16L6 10.5L2 7H7L9 2Z" stroke="#C9A84C" strokeWidth="1.2" fill="none" strokeLinejoin="round"/></svg>
              </div>
              <h3 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 22, fontWeight: 600, color: '#fff', marginBottom: 12, lineHeight: 1.3 }}>{title}</h3>
              <p style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 13.5, color: '#888', lineHeight: 1.65 }}>{desc}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
    <section style={{ padding: 'clamp(56px, 8vw, 112px) clamp(20px, 4vw, 32px)', background: '#050505', textAlign: 'center' }}>
      <SectionHeading>Join a community that gives back</SectionHeading>
      <p style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 15, color: '#666', marginBottom: 32, maxWidth: 500, margin: '0 auto 32px' }}>
        When you join PatienceAuto Trading, you're not just investing in your own future — you're contributing to someone else's.
      </p>
      <GoldBtn onClick={() => navigate('services')} style={{ fontSize: 16, padding: '16px 40px' }}>Join Today</GoldBtn>
    </section>
  </div>
);

const LoginPage = ({ navigate }) => {
  const [email, setEmail] = React.useState('');
  const [password, setPassword] = React.useState('');
  const [loading, setLoading] = React.useState(false);

  const handleLogin = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => { setLoading(false); navigate('dashboard'); }, 1200);
  };

  const inputStyle = { width: '100%', background: '#0D0D0D', border: '1px solid #2a2a2a', borderRadius: 6, padding: '14px 16px', fontFamily: 'DM Sans, sans-serif', fontSize: 14, color: '#fff', outline: 'none', boxSizing: 'border-box', transition: 'border-color 0.2s' };

  return (
    <div style={{ minHeight: '100vh', background: '#000', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '32px' }}>
      <div style={{ width: '100%', maxWidth: 440 }}>
        <div style={{ textAlign: 'center', marginBottom: 40 }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 10, marginBottom: 32 }}>
            <div style={{ width: 36, height: 36, background: '#C9A84C', borderRadius: 5, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <svg width="20" height="20" viewBox="0 0 18 18" fill="none"><polyline points="2,14 6,8 10,11 16,4" stroke="#000" strokeWidth="2.2" fill="none" strokeLinecap="round" strokeLinejoin="round"/></svg>
            </div>
            <span style={{ fontFamily: 'Cormorant Garamond, serif', fontWeight: 700, fontSize: 20, color: '#fff' }}>PatienceAuto <span style={{ color: '#C9A84C' }}>Trading</span></span>
          </div>
          <h1 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 36, fontWeight: 600, color: '#fff', marginBottom: 8 }}>Member Login</h1>
          <p style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 14, color: '#666' }}>Welcome back. Sign in to access your dashboard.</p>
        </div>
        <Card style={{ padding: '40px 36px' }}>
          <form onSubmit={handleLogin}>
            <div style={{ marginBottom: 20 }}>
              <label style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 12, fontWeight: 600, color: '#888', letterSpacing: '0.06em', textTransform: 'uppercase', display: 'block', marginBottom: 8 }}>Email Address</label>
              <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="your@email.com" style={inputStyle}
                onFocus={e => e.target.style.borderColor = '#C9A84C'} onBlur={e => e.target.style.borderColor = '#2a2a2a'} />
            </div>
            <div style={{ marginBottom: 28 }}>
              <label style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 12, fontWeight: 600, color: '#888', letterSpacing: '0.06em', textTransform: 'uppercase', display: 'block', marginBottom: 8 }}>Password</label>
              <input type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="••••••••••" style={inputStyle}
                onFocus={e => e.target.style.borderColor = '#C9A84C'} onBlur={e => e.target.style.borderColor = '#2a2a2a'} />
            </div>
            <GoldBtn style={{ width: '100%', fontSize: 15, padding: '15px', textAlign: 'center', opacity: loading ? 0.7 : 1 }}>
              {loading ? 'Signing in...' : 'Log In'}
            </GoldBtn>
          </form>
          <div style={{ marginTop: 24, textAlign: 'center', display: 'flex', flexDirection: 'column', gap: 10 }}>
            <button style={{ background: 'none', border: 'none', cursor: 'pointer', fontFamily: 'DM Sans, sans-serif', fontSize: 13, color: '#666', transition: 'color 0.2s' }}
              onMouseEnter={e => e.target.style.color = '#fff'} onMouseLeave={e => e.target.style.color = '#666'}>Forgot password?</button>
            <span style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 13, color: '#555' }}>
              Not a member?{' '}
              <button onClick={() => navigate('services')} style={{ background: 'none', border: 'none', cursor: 'pointer', fontFamily: 'DM Sans, sans-serif', fontSize: 13, color: '#C9A84C' }}>Subscribe →</button>
            </span>
          </div>
        </Card>
      </div>
    </div>
  );
};

Object.assign(window, { GivingPage, LoginPage });
