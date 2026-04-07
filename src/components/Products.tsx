const products = [
  {
    icon: '📈',
    title: 'Expert Advice',
    subtitle: 'Equity',
    desc: 'SEBI-registered research analysts deliver high-probability stock picks with clear entry, exit, and stop-loss levels.',
    features: ['Daily stock tips', 'Entry & exit levels', 'Stop-loss included', 'WhatsApp alerts'],
    price: '₹99',
    period: '/month',
    highlight: false,
  },
  {
    icon: '💡',
    title: 'Trading Mentorship',
    subtitle: 'Program',
    desc: '3 expert mentors. 3 battle-tested strategies. From option chain analysis to trading psychology — all covered.',
    features: ['Live sessions with mentors', '20 option strategies', 'Custom indicators', 'Saturday webinar'],
    price: 'Custom',
    period: 'pricing',
    highlight: true,
  },
  {
    icon: '🧺',
    title: 'Ready Made StockBox',
    subtitle: 'Smallcase',
    desc: 'Pre-built, expertly curated stock baskets designed for different risk appetites and investment horizons.',
    features: ['Curated portfolios', 'FII/DII tracked', 'Auto-rebalancing', 'Research backed'],
    price: '₹199',
    period: '/month',
    highlight: false,
  },
]

export default function Products() {
  return (
    <section id="products" className="py-24 bg-sb-dark relative overflow-hidden">
      {/* BG accent */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-px bg-gradient-to-r from-transparent via-sb-lime/30 to-transparent" />

      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="section-tag">What We Offer</span>
          <h2 className="section-heading text-4xl md:text-5xl">
            Products built for{' '}
            <span className="text-gradient">every trader</span>
          </h2>
          <p className="font-body text-sb-muted mt-4 text-lg">
            Whether you're a beginner or seasoned trader — we have a plan that fits your journey.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {products.map((p) => (
            <div
              key={p.title}
              className={`relative rounded-2xl p-8 flex flex-col gap-6 border transition-all duration-300 hover:-translate-y-1 ${
                p.highlight
                  ? 'bg-gradient-to-b from-sb-lime/10 to-sb-card border-sb-lime/50 shadow-[0_0_40px_#b5e55015]'
                  : 'bg-card-gradient border-sb-border hover:border-sb-lime/30'
              }`}
            >
              {p.highlight && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-lime-gradient text-sb-dark font-display font-bold text-xs px-4 py-1 rounded-full">
                  MOST POPULAR
                </div>
              )}

              <div>
                <div className="text-3xl mb-3">{p.icon}</div>
                <span className="section-tag mb-1">{p.subtitle}</span>
                <h3 className="font-display font-bold text-xl text-sb-text">{p.title}</h3>
                <p className="font-body text-sb-muted text-sm mt-2 leading-relaxed">{p.desc}</p>
              </div>

              <ul className="space-y-2 flex-1">
                {p.features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm font-body text-sb-text">
                    <span className="text-sb-lime text-xs">✓</span>
                    {f}
                  </li>
                ))}
              </ul>

              <div className="border-t border-sb-border pt-4 flex items-end justify-between">
                <div>
                  <span className="font-display font-extrabold text-2xl text-gradient">{p.price}</span>
                  <span className="font-body text-sb-muted text-sm ml-1">{p.period}</span>
                </div>
                <a
                  href="#contact"
                  className={`text-sm font-semibold px-5 py-2 rounded-full transition-all duration-200 ${
                    p.highlight
                      ? 'btn-primary py-2 px-5 text-sm'
                      : 'border border-sb-lime text-sb-lime hover:bg-sb-lime hover:text-sb-dark'
                  }`}
                >
                  Get Started
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
