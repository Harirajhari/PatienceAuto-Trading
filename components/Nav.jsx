
// Navigation Component
const Nav = ({ currentPage, navigate }) => {
  const [menuOpen, setMenuOpen] = React.useState(false);
  const [servicesOpen, setServicesOpen] = React.useState(false);
  const [scrolled, setScrolled] = React.useState(false);

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navLinks = [
    { label: 'Home', page: 'home' },
    { label: 'About', page: 'about' },
    { label: 'Education', page: 'education' },
    { label: 'Testimonials', page: 'testimonials' },
    { label: 'Trading Strategy', page: 'strategy' },
    { label: 'Services', page: 'services', dropdown: [
      { label: 'Options', page: 'options' },
      { label: 'Futures', page: 'futures' },
      { label: 'Stocks', page: 'stocks' },
    ]},
    { label: 'Giving', page: 'giving' },
  ];

  const go = (page) => { navigate(page); setMenuOpen(false); setServicesOpen(false); window.scrollTo(0,0); };

  return (
    <nav style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 1000,
      background: scrolled ? 'rgba(0,0,0,0.97)' : 'rgba(0,0,0,0.85)',
      backdropFilter: 'blur(12px)',
      borderBottom: scrolled ? '1px solid #1E1E1E' : '1px solid transparent',
      transition: 'all 0.3s ease',
    }}>
      <div style={{ maxWidth: 1320, margin: '0 auto', padding: '0 32px', display: 'flex', alignItems: 'center', height: 72, gap: 0 }}>
        {/* Logo */}
        <div onClick={() => go('home')} style={{ cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 10, marginRight: 'auto' }}>
          <div style={{ width: 32, height: 32, background: '#C9A84C', borderRadius: 4, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
              <polyline points="2,14 6,8 10,11 16,4" stroke="#000" strokeWidth="2.2" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          <span style={{ fontFamily: 'Cormorant Garamond, serif', fontWeight: 700, fontSize: 17, color: '#fff', letterSpacing: '0.01em', whiteSpace: 'nowrap' }}>
            PatienceAuto <span style={{ color: '#C9A84C' }}>Trading</span>
          </span>
        </div>

        {/* Desktop Nav */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }} className="desktop-nav">
          {navLinks.map(link => (
            link.dropdown ? (
              <div key={link.label} style={{ position: 'relative' }}
                onMouseEnter={() => setServicesOpen(true)}
                onMouseLeave={() => setServicesOpen(false)}>
                <button onClick={() => go('services')} style={{
                  background: 'none', border: 'none', cursor: 'pointer',
                  fontFamily: 'DM Sans, sans-serif', fontSize: 13.5, fontWeight: 500,
                  color: currentPage === 'services' ? '#C9A84C' : '#ccc',
                  padding: '8px 12px', display: 'flex', alignItems: 'center', gap: 4,
                  transition: 'color 0.2s',
                }}>
                  {link.label}
                  <svg width="10" height="6" viewBox="0 0 10 6" fill="none">
                    <path d="M1 1l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                  </svg>
                </button>
                {servicesOpen && (
                  <div style={{
                    position: 'absolute', top: '100%', left: 0, minWidth: 160,
                    background: '#0D0D0D', border: '1px solid #1E1E1E',
                    borderTop: '1px solid #C9A84C', borderRadius: '0 0 8px 8px',
                    padding: '8px 0', boxShadow: '0 16px 40px rgba(0,0,0,0.6)',
                  }}>
                    {link.dropdown.map(sub => (
                      <button key={sub.label} onClick={() => go(sub.page)} style={{
                        display: 'block', width: '100%', textAlign: 'left',
                        background: 'none', border: 'none', cursor: 'pointer',
                        fontFamily: 'DM Sans, sans-serif', fontSize: 13.5, color: '#ccc',
                        padding: '10px 20px', transition: 'color 0.2s',
                      }}
                      onMouseEnter={e => e.target.style.color = '#C9A84C'}
                      onMouseLeave={e => e.target.style.color = '#ccc'}>
                        {sub.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <button key={link.label} onClick={() => go(link.page)} style={{
                background: 'none', border: 'none', cursor: 'pointer',
                fontFamily: 'DM Sans, sans-serif', fontSize: 13.5, fontWeight: 500,
                color: currentPage === link.page ? '#C9A84C' : '#ccc',
                padding: '8px 12px', transition: 'color 0.2s',
              }}>
                {link.label}
              </button>
            )
          ))}
          <button onClick={() => go('login')} style={{
            background: 'none', border: 'none', cursor: 'pointer',
            fontFamily: 'DM Sans, sans-serif', fontSize: 13.5, fontWeight: 500,
            color: '#ccc', padding: '8px 12px', marginLeft: 4,
          }}>Member Login</button>
          <button onClick={() => go('dashboard')} style={{
            background: '#C9A84C', border: 'none', cursor: 'pointer',
            fontFamily: 'DM Sans, sans-serif', fontSize: 13.5, fontWeight: 700,
            color: '#000', padding: '10px 20px', borderRadius: 4, marginLeft: 8,
            transition: 'background 0.2s, transform 0.15s',
          }}
          onMouseEnter={e => { e.target.style.background = '#E2BC6A'; e.target.style.transform = 'scale(1.02)'; }}
          onMouseLeave={e => { e.target.style.background = '#C9A84C'; e.target.style.transform = 'scale(1)'; }}>
            Member Home
          </button>
        </div>

        {/* Hamburger */}
        <button onClick={() => setMenuOpen(!menuOpen)} style={{
          display: 'none', background: 'none', border: 'none', cursor: 'pointer',
          color: '#fff', padding: 8,
        }} className="hamburger">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            {menuOpen ? <><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></> : <><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></>}
          </svg>
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div style={{
          background: '#050505', borderTop: '1px solid #1E1E1E',
          padding: '16px 0', maxHeight: '80vh', overflowY: 'auto',
        }}>
          {[...navLinks, { label: 'Member Login', page: 'login' }].map(link => (
            <button key={link.label} onClick={() => go(link.dropdown ? 'services' : link.page)} style={{
              display: 'block', width: '100%', textAlign: 'left',
              background: 'none', border: 'none', cursor: 'pointer',
              fontFamily: 'DM Sans, sans-serif', fontSize: 15, color: '#ccc',
              padding: '14px 32px', borderBottom: '1px solid #111',
            }}>{link.label}</button>
          ))}
          <div style={{ padding: '16px 32px' }}>
            <button onClick={() => go('dashboard')} style={{
              background: '#C9A84C', border: 'none', cursor: 'pointer',
              fontFamily: 'DM Sans, sans-serif', fontSize: 15, fontWeight: 700,
              color: '#000', padding: '14px 24px', borderRadius: 4, width: '100%',
            }}>Member Home</button>
          </div>
        </div>
      )}

      <style>{`
        @media (max-width: 1024px) { .desktop-nav { display: none !important; } .hamburger { display: block !important; } }
      `}</style>
    </nav>
  );
};

Object.assign(window, { Nav });
