
const TestimonialsPage = ({ navigate }) => {
  const [wins, winsRef] = useCounter(11450);
  const [profit, profitRef] = useCounter(671001);
  const [trades, tradesRef] = useCounter(337);

  const allTestimonials = [
    { name: 'Lindy & Gabriel', date: 'Jan 2024', stars: 5, quote: "I've not only recouped my losses but am now $53,000 in the green. This service changed our financial future entirely. Tyler's transparency and methodology is unlike anything I've seen.", highlight: '+$53,000' },
    { name: 'Michael K.', date: 'Feb 2024', stars: 5, quote: "I'm at $19,298 in profits since joining just 2 months ago. The alerts are clear, timely, and incredibly accurate. I was skeptical at first but the track record doesn't lie.", highlight: '+$19,298' },
    { name: 'Robert B.', date: 'Mar 2024', stars: 5, quote: "I've been profitable for all three months I've been a member. No service I've tried before has delivered this consistently. Highly recommend to anyone serious about trading.", highlight: null },
    { name: 'Sahil M.', date: 'Dec 2023', stars: 5, quote: "I've had the most consistent success I've ever had trading. The risk management approach alone is worth the subscription fee. No more reckless trades.", highlight: null },
    { name: 'Clayton J.', date: 'Nov 2023', stars: 5, quote: "Up 40k in just a few months. I was incredibly skeptical but decided to give it 3 months. Best financial decision I've made this year.", highlight: '+$40,000' },
    { name: 'Maria O.', date: 'Oct 2023', stars: 5, quote: "20%+ each month consistently. I've tried 4 other services before this one and nothing comes close. The education content alone is worth the price.", highlight: '+20% monthly' },
    { name: 'John R.', date: 'Sep 2023', stars: 5, quote: "150% returns on my first three options trades following Tyler's alerts. I didn't think it was possible to have these kinds of results this quickly.", highlight: '+150%' },
    { name: 'Andrew T.', date: 'Aug 2023', stars: 5, quote: "Gains baby! That's all I need to say. Simple, clear alerts and a strategy that actually makes sense when you understand it.", highlight: null },
    { name: 'Jack P.', date: 'Jul 2023', stars: 5, quote: "Simple and it works. I spend maybe 20 minutes per day acting on alerts and I'm making more than I ever did spending hours analyzing charts myself.", highlight: null },
    { name: 'Diego S.', date: 'Jun 2023', stars: 5, quote: "You've surprised me, Tyler. I've followed many traders online and most are all talk. Your documented results and honest communication are refreshing and rare.", highlight: null },
    { name: 'Bill W.', date: 'May 2023', stars: 5, quote: "A few more months like this and I can pay off my house. No exaggeration. This service has completely changed my financial trajectory.", highlight: null },
    { name: 'Jeff T.', date: 'Apr 2023', stars: 5, quote: "Went from a ground floor apartment to buying my first house in under 2 years of being a member. The compounding gains are real.", highlight: null },
    { name: 'Sarah L.', date: 'Mar 2023', stars: 5, quote: "As a complete beginner I was nervous, but the education resources and clear alerts made it easy to get started. I'm up 34% in my first 6 months.", highlight: '+34%' },
    { name: 'David M.', date: 'Feb 2023', stars: 5, quote: "Tyler's approach to risk management changed how I think about trading entirely. I used to chase gains and blow up accounts. Now I'm consistent.", highlight: null },
    { name: 'Priya S.', date: 'Jan 2023', stars: 5, quote: "The weekly reports and watchlists are gold. I learn something new every single week. This is a trading education and alert service in one.", highlight: null },
    { name: 'Tom H.', date: 'Dec 2022', stars: 5, quote: "3x'd my account in 18 months. I couldn't believe it when I looked at my portfolio statement. These results are real and they're documented.", highlight: '3x Account' },
  ];

  return (
    <div>
      {/* Hero */}
      <section style={{ padding: 'clamp(100px, 12vw, 160px) clamp(20px, 4vw, 32px) clamp(48px, 6vw, 80px)', background: '#000', borderBottom: '1px solid #1E1E1E' }}>
        <div style={{ maxWidth: 800, margin: '0 auto', textAlign: 'center' }}>
          <SectionLabel>Member Stories</SectionLabel>
          <h1 style={{ fontFamily: 'Cormorant Garamond, serif', fontWeight: 600, fontSize: 'clamp(36px, 5vw, 64px)', color: '#fff', lineHeight: 1.1, margin: '0 0 24px' }}>
            What Our Members Are Saying
          </h1>
          <p style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 17, color: '#A0A0A0', lineHeight: 1.7 }}>
            Five years in, trusted by over 11,450 successful traders from around the world.
          </p>
        </div>
      </section>

      {/* Stats Bar */}
      <section style={{ padding: 'clamp(32px, 5vw, 48px) clamp(20px, 4vw, 32px)', background: '#050505', borderBottom: '1px solid #1E1E1E' }}>
        <div style={{ maxWidth: 1000, margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 32, textAlign: 'center' }}>
          <div ref={winsRef}>
            <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 40, fontWeight: 700, color: '#fff' }}>{wins.toLocaleString()}+</div>
            <div style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 13, color: '#666', marginTop: 6 }}>Members Worldwide</div>
          </div>
          <div ref={profitRef}>
            <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 40, fontWeight: 700, color: '#fff' }}>${profit.toLocaleString()}</div>
            <div style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 13, color: '#666', marginTop: 6 }}>Net Profit (Tracked Portfolio)</div>
          </div>
          <div ref={tradesRef}>
            <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 40, fontWeight: 700, color: '#fff' }}>{trades}</div>
            <div style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 13, color: '#666', marginTop: 6 }}>Winning Trades</div>
          </div>
          <div>
            <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 40, fontWeight: 700, color: '#C9A84C' }}>4.8★</div>
            <div style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 13, color: '#666', marginTop: 6 }}>Average Rating</div>
          </div>
        </div>
      </section>

      {/* Testimonials Grid */}
      <section style={{ padding: 'clamp(56px, 8vw, 112px) clamp(20px, 4vw, 32px)', background: '#000' }}>
        <div style={{ maxWidth: 1320, margin: '0 auto' }}>
          <div style={{ columns: 3, columnGap: 24, '@media(max-width: 900px)': { columns: 2 } }}>
            {allTestimonials.map(({ name, date, stars, quote, highlight }) => (
              <div key={name} style={{ breakInside: 'avoid', marginBottom: 24 }}>
                <Card>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 }}>
                    <div style={{ display: 'flex' }}>{Array(stars).fill('★').map((s, i) => <span key={i} style={{ color: '#C9A84C', fontSize: 13 }}>{s}</span>)}</div>
                    {highlight && <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 13, fontWeight: 700, color: '#4CAF50' }}>{highlight}</span>}
                  </div>
                  <p style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 14, color: '#B0B0B0', lineHeight: 1.7, marginBottom: 20, fontStyle: 'italic' }}>"{quote}"</p>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <div style={{ width: 32, height: 32, borderRadius: '50%', background: '#151515', border: '1px solid #2a2a2a', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'DM Sans, sans-serif', fontSize: 13, fontWeight: 700, color: '#555' }}>{name[0]}</div>
                    <div>
                      <div style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 13, fontWeight: 600, color: '#fff' }}>{name}</div>
                      <div style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 11, color: '#444' }}>{date}</div>
                    </div>
                  </div>
                </Card>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding: 'clamp(56px, 8vw, 112px) clamp(20px, 4vw, 32px)', background: '#050505', textAlign: 'center' }}>
        <SectionHeading>Join Thousands of Profitable Traders</SectionHeading>
        <p style={{ fontFamily: 'DM Sans, sans-serif', fontSize: 15, color: '#666', marginBottom: 32 }}>Your success story could be next.</p>
        <GoldBtn onClick={() => navigate('services')} style={{ fontSize: 16, padding: '16px 40px' }}>Get Started Today</GoldBtn>
      </section>
    </div>
  );
};
Object.assign(window, { TestimonialsPage });
