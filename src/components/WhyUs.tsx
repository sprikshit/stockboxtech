const features = [
  {
    icon: '🎯',
    title: 'High-Accuracy Research',
    desc: 'Expert Research Analysts with SEBI registration deliver high-probability trade opportunities backed by rigorous analysis.',
  },
  {
    icon: '👥',
    title: 'Dedicated Analyst Access',
    desc: 'Get personal access to two dedicated research analysts for faster guidance, clarity, and real-time support.',
  },
  {
    icon: '📡',
    title: 'Full Market Session Support',
    desc: 'Support available throughout the entire market session — no more guessing entries or exits alone.',
  },
  {
    icon: '🧠',
    title: 'Weekly Premium Webinars',
    desc: 'Join Saturday webinars and interact directly with senior analysts — ask questions, clear doubts, upgrade skills.',
  },
  {
    icon: '⚖️',
    title: 'Balanced Risk Strategy',
    desc: 'A disciplined approach that optimizes profits without exposing you to unnecessary or gambling-style risk.',
  },
  {
    icon: '🛠️',
    title: 'Custom Trading Indicators',
    desc: 'Proprietary Stockbox indicators that simplify decisions, reduce overtrading, and highlight clear signals.',
  },
]

export default function WhyUs() {
  return (
    <section id="why" className="py-24 bg-sb-dark relative">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-sb-lime/20 to-transparent" />

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left sticky header */}
          <div className="lg:sticky lg:top-24 space-y-6">
            <span className="section-tag">Why Choose Us</span>
            <h2 className="section-heading text-4xl md:text-5xl">
              Benefits that{' '}
              <span className="text-gradient">set us apart</span>
            </h2>
            <p className="font-body text-sb-muted text-lg leading-relaxed">
              StockBox isn't just another tip provider. We're a SEBI-registered, award-winning
              platform focused on empowering retail investors with education, tools, and expert support.
            </p>

            {/* Award badge */}
            <div className="inline-flex items-center gap-3 border border-sb-yellow/30 bg-sb-yellow/5 rounded-xl px-5 py-3">
              <span className="text-2xl">🏆</span>
              <div>
                <p className="font-display font-semibold text-sb-text text-sm">Startup Excellence Award</p>
                <p className="font-body text-sb-muted text-xs">by Startup Uttarakhand</p>
              </div>
            </div>

            <div className="flex gap-4 pt-2">
              <a href="#contact" className="btn-primary">
                Get Started — ₹99
              </a>
            </div>
          </div>

          {/* Right – feature cards */}
          <div className="grid gap-4">
            {features.map((f, i) => (
              <div
                key={f.title}
                className="card-base flex items-start gap-4 group hover:-translate-x-1 transition-all duration-300"
                style={{ animationDelay: `${i * 0.1}s` }}
              >
                <div className="w-10 h-10 rounded-lg bg-sb-lime/10 border border-sb-lime/20 flex items-center justify-center text-xl shrink-0 group-hover:bg-sb-lime/20 transition-colors duration-300">
                  {f.icon}
                </div>
                <div>
                  <h3 className="font-display font-semibold text-sb-text text-sm">{f.title}</h3>
                  <p className="font-body text-sb-muted text-sm mt-1 leading-relaxed">{f.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
