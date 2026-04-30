
// Shared utilities
const useScrollReveal = () => {
  React.useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.style.opacity = '1';
          e.target.style.transform = 'translateY(0)';
        }
      });
    }, { threshold: 0.1 });
    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);
};

const useCounter = (target, duration = 2000) => {
  const [count, setCount] = React.useState(0);
  const ref = React.useRef(null);
  const started = React.useRef(false);
  React.useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !started.current) {
        started.current = true;
        const start = Date.now();
        const tick = () => {
          const elapsed = Date.now() - start;
          const progress = Math.min(elapsed / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          setCount(Math.floor(eased * target));
          if (progress < 1) requestAnimationFrame(tick);
        };
        tick();
      }
    }, { threshold: 0.3 });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target]);
  return [count, ref];
};

const SectionLabel = ({ children }) => (
  <span style={{ fontFamily: 'DM Sans, sans-serif', fontWeight: 600, fontSize: 11, letterSpacing: '0.15em', textTransform: 'uppercase', color: '#C9A84C', display: 'block', marginBottom: 14 }}>{children}</span>
);

const SectionHeading = ({ children, style = {} }) => (
  <h2 style={{ fontFamily: 'Cormorant Garamond, serif', fontWeight: 600, fontSize: 'clamp(32px, 4vw, 52px)', color: '#fff', lineHeight: 1.15, margin: '0 0 20px', ...style }}>{children}</h2>
);

const GoldBtn = ({ children, onClick, style = {} }) => (
  <button onClick={onClick} style={{ background: '#C9A84C', border: 'none', cursor: 'pointer', fontFamily: 'DM Sans, sans-serif', fontSize: 14, fontWeight: 700, color: '#000', padding: '14px 28px', borderRadius: 4, transition: 'background 0.2s, transform 0.15s', ...style }}
    onMouseEnter={e => { e.currentTarget.style.background = '#E2BC6A'; e.currentTarget.style.transform = 'scale(1.02)'; }}
    onMouseLeave={e => { e.currentTarget.style.background = '#C9A84C'; e.currentTarget.style.transform = 'scale(1)'; }}>
    {children}
  </button>
);

const GhostBtn = ({ children, onClick, style = {} }) => (
  <button onClick={onClick} style={{ background: 'transparent', border: '1px solid rgba(255,255,255,0.4)', cursor: 'pointer', fontFamily: 'DM Sans, sans-serif', fontSize: 14, fontWeight: 500, color: '#fff', padding: '13px 28px', borderRadius: 4, transition: 'border-color 0.2s, background 0.2s', ...style }}
    onMouseEnter={e => { e.currentTarget.style.borderColor = '#fff'; e.currentTarget.style.background = 'rgba(255,255,255,0.05)'; }}
    onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.4)'; e.currentTarget.style.background = 'transparent'; }}>
    {children}
  </button>
);

const Card = ({ children, style = {}, hover = true }) => {
  const [hovered, setHovered] = React.useState(false);
  return (
    <div
      onMouseEnter={() => hover && setHovered(true)}
      onMouseLeave={() => hover && setHovered(false)}
      style={{
        background: '#0D0D0D', border: `1px solid ${hovered ? '#C9A84C' : '#1E1E1E'}`,
        borderRadius: 8, padding: '28px 28px', transition: 'border-color 0.25s, box-shadow 0.25s',
        boxShadow: hovered ? '0 0 24px rgba(201,168,76,0.08)' : 'none',
        ...style,
      }}>
      {children}
    </div>
  );
};

const Divider = () => <div style={{ height: 1, background: '#1E1E1E', margin: '0' }}></div>;

const StatNum = ({ value, suffix = '', prefix = '' }) => (
  <span style={{ fontFamily: 'JetBrains Mono, monospace', fontWeight: 700, fontSize: 'clamp(28px, 3.5vw, 48px)', color: '#fff' }}>
    {prefix}{value.toLocaleString()}{suffix}
  </span>
);

Object.assign(window, { useScrollReveal, useCounter, SectionLabel, SectionHeading, GoldBtn, GhostBtn, Card, Divider, StatNum });
