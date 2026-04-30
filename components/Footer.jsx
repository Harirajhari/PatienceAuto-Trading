
const Footer = ({ navigate }) => {
  const go = (page) => { navigate(page); window.scrollTo(0,0); };
  return (
    <footer style={{ background: '#050505', borderTop: '1px solid #1E1E1E', paddingTop: 64 }}>
      <div style={{ maxWidth: 1320, margin: '0 auto', padding: '0 32px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 48, paddingBottom: 56 }}>
          {/* Col 1 */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 20 }}>
              <div style={{ width: 28, height: 28, background: '#C9A84C', borderRadius: 3, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <svg width="16" height="16" viewBox="0 0 18 18" fill="none"><polyline points="2,14 6,8 10,11 16,4" stroke="#000" strokeWidth="2.2" fill="none" strokeLinecap="round" strokeLinejoin="round"/></svg>
              </div>
              <span style={{ fontFamily: 'Cormorant Garamond, serif', fontWeight: 700, fontSize: 15, color: '#fff' }}>PatienceAuto Trading</span>
            </div>
            <p style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 13, color: '#666', lineHeight: 1.7, marginBottom: 24 }}>
              The #1 trading alert service for serious retail traders. Options, futures, and stocks.
            </p>
          </div>
          {/* Col 2 */}
          <div>
            <h4 style={{ fontFamily: 'DM Sans, sans-serif', fontWeight: 600, fontSize: 11, color: '#666', letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: 20 }}>Company</h4>
            {[['About', 'about'], ['Contact', 'about'], ['Affiliates', 'about']].map(([l, p]) => (
              <button key={l} onClick={() => go(p)} style={{ display: 'block', background: 'none', border: 'none', cursor: 'pointer', fontFamily: 'DM Sans, sans-serif', fontSize: 14, color: '#A0A0A0', padding: '5px 0', transition: 'color 0.2s' }}
                onMouseEnter={e => e.target.style.color = '#fff'} onMouseLeave={e => e.target.style.color = '#A0A0A0'}>{l}</button>
            ))}
          </div>
          {/* Col 3 */}
          <div>
            <h4 style={{ fontFamily: 'DM Sans, sans-serif', fontWeight: 600, fontSize: 11, color: '#666', letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: 20 }}>Insights</h4>
            {[['Education / Research Academy', 'education'], ['Trading Strategy', 'strategy']].map(([l, p]) => (
              <button key={l} onClick={() => go(p)} style={{ display: 'block', background: 'none', border: 'none', cursor: 'pointer', fontFamily: 'DM Sans, sans-serif', fontSize: 14, color: '#A0A0A0', padding: '5px 0', transition: 'color 0.2s' }}
                onMouseEnter={e => e.target.style.color = '#fff'} onMouseLeave={e => e.target.style.color = '#A0A0A0'}>{l}</button>
            ))}
          </div>
          {/* Col 4 */}
          <div>
            <h4 style={{ fontFamily: 'DM Sans, sans-serif', fontWeight: 600, fontSize: 11, color: '#666', letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: 20 }}>Quick Links</h4>
            {[['Giving', 'giving'], ['Member Home', 'dashboard'], ['Member Login', 'login']].map(([l, p]) => (
              <button key={l} onClick={() => go(p)} style={{ display: 'block', background: 'none', border: 'none', cursor: 'pointer', fontFamily: 'DM Sans, sans-serif', fontSize: 14, color: '#A0A0A0', padding: '5px 0', transition: 'color 0.2s' }}
                onMouseEnter={e => e.target.style.color = '#fff'} onMouseLeave={e => e.target.style.color = '#A0A0A0'}>{l}</button>
            ))}
          </div>
          {/* Col 5 */}
          <div>
            <h4 style={{ fontFamily: 'DM Sans, sans-serif', fontWeight: 600, fontSize: 11, color: '#666', letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: 20 }}>Legal</h4>
            <button style={{ display: 'block', background: 'none', border: 'none', cursor: 'pointer', fontFamily: 'DM Sans, sans-serif', fontSize: 14, color: '#A0A0A0', padding: '5px 0' }}>Terms and Conditions</button>
            <button style={{ display: 'block', background: 'none', border: 'none', cursor: 'pointer', fontFamily: 'DM Sans, sans-serif', fontSize: 14, color: '#A0A0A0', padding: '5px 0' }}>Privacy Policy</button>
          </div>
        </div>
        <div style={{ borderTop: '1px solid #1E1E1E', padding: '24px 0', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 16 }}>
          <span style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 12, color: '#555' }}>© 2026 PatienceAuto Trading. All rights reserved. Trading involves substantial risk of loss.</span>
          <div style={{ display: 'flex', gap: 16 }}>
            {['𝕏', 'ST', 'TG'].map((icon, i) => (
              <button key={i} style={{ width: 32, height: 32, borderRadius: '50%', border: '1px solid #2a2a2a', background: 'none', cursor: 'pointer', color: '#666', fontSize: 12, fontFamily: 'DM Sans, sans-serif', fontWeight: 700, transition: 'border-color 0.2s, color 0.2s' }}
                onMouseEnter={e => { e.target.style.borderColor = '#C9A84C'; e.target.style.color = '#C9A84C'; }}
                onMouseLeave={e => { e.target.style.borderColor = '#2a2a2a'; e.target.style.color = '#666'; }}>
                {icon}
              </button>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};
Object.assign(window, { Footer });
