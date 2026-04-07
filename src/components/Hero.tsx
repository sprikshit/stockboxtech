export default function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col justify-center overflow-hidden bg-hero-gradient grid-pattern pt-16">
      {/* Decorative blobs */}
      <div className="absolute top-1/4 left-0 w-96 h-96 rounded-full bg-sb-lime/5 blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-0 w-96 h-96 rounded-full bg-sb-green/10 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 py-24 w-full">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left – Copy */}
          <div className="space-y-8">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 border border-sb-lime/30 bg-sb-lime/5 rounded-full px-4 py-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-sb-lime animate-pulse-slow" />
              <span className="font-mono text-sb-lime text-xs tracking-widest uppercase">
                SEBI Registered Research Analyst
              </span>
            </div>

            {/* Headline */}
            <div className="space-y-2">
              <h1 className="font-display font-extrabold text-5xl md:text-6xl xl:text-7xl leading-[1.05] text-sb-text">
                Invest{' '}
                <span className="text-gradient">Smarter</span>
                <br />
                with{' '}
                <span className="text-gradient">StockBox</span>
              </h1>
              <p className="font-body text-sb-muted text-lg md:text-xl max-w-lg leading-relaxed mt-4">
                Expert stock advisory, options strategies, and mentorship from SEBI-registered analysts
                with 25+ years of market experience.
              </p>
            </div>

            {/* Stats strip */}
            <div className="grid grid-cols-3 gap-4 py-6 border-y border-sb-border">
              {[
                { value: '25+', label: 'Years Experience' },
                { value: '10K+', label: 'Active Subscribers' },
                { value: '₹99', label: 'Plans Starting' },
              ].map((stat) => (
                <div key={stat.label}>
                  <p className="font-display font-bold text-2xl text-gradient">{stat.value}</p>
                  <p className="font-body text-xs text-sb-muted mt-0.5">{stat.label}</p>
                </div>
              ))}
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap gap-4">
              <a href="#mentorship" className="btn-primary">
                Explore Mentorship
              </a>
              <a href="#products" className="btn-outline">
                View Plans
              </a>
            </div>

            {/* Trust badges */}
            <div className="flex flex-wrap gap-3 pt-2">
              {['SEBI Registered', 'NISM Certified', 'Startup Uttarakhand Award'].map((badge) => (
                <span
                  key={badge}
                  className="text-xs font-mono text-sb-muted border border-sb-border rounded px-3 py-1 bg-sb-card"
                >
                  ✓ {badge}
                </span>
              ))}
            </div>
          </div>

          {/* Right – Visual card */}
          <div className="relative hidden lg:flex justify-center">
            {/* Main card */}
            <div className="relative w-full max-w-md">
              {/* Glow */}
              <div className="absolute inset-0 bg-sb-lime/10 blur-3xl rounded-3xl" />

              <div className="relative card-base border-sb-lime/20 p-8 rounded-3xl space-y-6 animate-glow">
                <div className="flex items-center justify-between">
                  <span className="section-tag mb-0">Live Portfolio</span>
                  <span className="w-2 h-2 rounded-full bg-sb-lime animate-pulse-slow" />
                </div>

                {/* Fake chart bars */}
                <div className="flex items-end gap-2 h-28">
                  {[40, 55, 45, 70, 60, 85, 75, 90, 80, 95].map((h, i) => (
                    <div
                      key={i}
                      className="flex-1 rounded-t-sm transition-all duration-500"
                      style={{
                        height: `${h}%`,
                        background: i >= 7
                          ? 'linear-gradient(180deg, #b5e550 0%, #2d6a4f 100%)'
                          : 'rgba(45,106,79,0.4)',
                        animationDelay: `${i * 0.1}s`,
                      }}
                    />
                  ))}
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-sb-dark/50 rounded-xl p-3">
                    <p className="text-sb-muted text-xs font-body">Today's P&L</p>
                    <p className="font-display font-bold text-xl text-sb-lime">+₹12,450</p>
                  </div>
                  <div className="bg-sb-dark/50 rounded-xl p-3">
                    <p className="text-sb-muted text-xs font-body">Accuracy</p>
                    <p className="font-display font-bold text-xl text-sb-lime">87%</p>
                  </div>
                </div>

                <div className="space-y-2">
                  {[
                    { name: 'RELIANCE CE', action: 'BUY', pct: '+18.4%' },
                    { name: 'BANKNIFTY PE', action: 'SELL', pct: '+12.1%' },
                    { name: 'TCS 4200 CE', action: 'BUY', pct: '+9.7%' },
                  ].map((r) => (
                    <div key={r.name} className="flex items-center justify-between py-1.5 border-b border-sb-border last:border-0">
                      <span className="font-mono text-xs text-sb-text">{r.name}</span>
                      <span className={`font-mono text-xs px-2 py-0.5 rounded ${r.action === 'BUY' ? 'bg-sb-lime/10 text-sb-lime' : 'bg-red-500/10 text-red-400'}`}>
                        {r.action}
                      </span>
                      <span className="font-mono text-xs text-sb-lime font-semibold">{r.pct}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Floating pill */}
              <div className="absolute -top-4 -right-4 bg-sb-lime text-sb-dark font-display font-bold text-xs px-3 py-1.5 rounded-full shadow-lg">
                ★ Award Winning
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
        <span className="font-mono text-sb-muted text-xs tracking-widest">SCROLL</span>
        <div className="w-px h-8 bg-gradient-to-b from-sb-lime to-transparent" />
      </div>
    </section>
  )
}
