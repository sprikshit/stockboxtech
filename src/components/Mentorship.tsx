const mentors = [
  {
    name: 'Mr. R.S. Chauhan',
    role: 'Founder & Managing Director',
    quals: [
      'NISM Certified Research Analyst',
      '25+ Years of Financial Market Experience',
      'M.Com & MBA in Marketing and Finance',
      'Expert in Equity Research & Technical Analysis',
      'Specializes in AI-Driven Investment Models',
      'Focused on Empowering Retail Investors',
    ],
    initial: 'R',
    accent: 'border-sb-lime/40',
    glow: 'from-sb-lime/10',
  },
  {
    name: 'Dr. Shushant Singh',
    role: 'Co-Founder & CEO',
    quals: [
      'PhD in Engineering (Design), IIT (BHU)',
      'NISM Certified Research Analyst',
      'Expert in Operations & Strategic Planning',
      'Skilled in Digital Marketing & Customer Experience',
    ],
    initial: 'S',
    accent: 'border-sb-green/40',
    glow: 'from-sb-green/10',
  },
  {
    name: 'Mr. Vishal Sharma',
    role: 'COO & Senior Research Analyst',
    quals: [
      'NISM Certified Research Analyst',
      'Commerce Graduate (CA Inter)',
      '5 Years of Trading & Industry Experience',
      'Expertise in Blockchain & Global Startups',
      'Skilled in Marketing & Brand Strategy',
    ],
    initial: 'V',
    accent: 'border-sb-yellow/30',
    glow: 'from-sb-yellow/10',
  },
]

const modules = [
  {
    num: '01',
    title: 'Advanced Technical Analysis & Trading Strategies',
    topics: [
      {
        label: 'Option Chain Analysis',
        desc: 'Read Call & Put Open Interest and volume. Weekly vs monthly contract behaviour. Trading with Options and Futures together. Identify Hero-Zero option trades; avoid low-probability traps.',
      },
      {
        label: 'Option Trading Strategies (20 Types)',
        desc: 'Bullish, bearish, and sideways markets. Low-risk and income-based strategies. High-probability setups and risk-controlled execution methods.',
      },
      {
        label: 'PCR (Put Call Ratio) Analysis',
        desc: 'Trade NIFTY 50, BANK NIFTY & SENSEX using PCR. Understand crowd psychology, identify overbought and oversold conditions, and time entries and exits more accurately.',
      },
      {
        label: 'Relationship Between PCR & Option Chain',
        desc: 'How PCR confirms Option Chain signals. Identify strong support & resistance zones. Avoid false breakouts and traps. Real-time application in the market.',
      },
    ],
  },
  {
    num: '02',
    title: 'Trendlines, Support & Resistance',
    topics: [
      {
        label: 'Trendlines',
        desc: 'Draw and use trendlines to determine market direction — uptrend, downtrend, or sideways — and understand how trendlines act as dynamic support and resistance.',
      },
      {
        label: 'Support and Resistance',
        desc: 'Identify strong buying and selling zones, distinguish between major and minor levels, and use them to plan accurate trade entries and exits.',
      },
      {
        label: 'Moving Averages',
        desc: 'Assess trend strength, identify potential reversals, and find pullback opportunities rather than using moving averages as simple indicators.',
      },
    ],
  },
  {
    num: '03',
    title: 'Pullback, Stop Loss & Trailing Stop',
    topics: [
      {
        label: 'Buying on Pullbacks',
        desc: 'Enter trades when prices retrace to support levels during an uptrend, allowing better entries with lower risk.',
      },
      {
        label: 'Stop Loss Strategies',
        desc: 'Fixed, volatility-based, and structure-based stop loss methods to protect capital effectively.',
      },
      {
        label: 'Trailing Stop Loss',
        desc: 'Adjust stop losses as the trade moves in your favour to lock in profits while staying aligned with the trend.',
      },
    ],
  },
  {
    num: '04',
    title: 'Breakout, Breakdown Trade, Risk & Money Management',
    topics: [
      {
        label: 'Breakout & Breakdown Trading',
        desc: 'Identify genuine breakouts and breakdowns using price action and volume, and avoid false signals.',
      },
      {
        label: 'Risk Management',
        desc: 'Calculate position size, manage risk per trade, and limit drawdowns to maintain consistent performance.',
      },
      {
        label: 'Money Management',
        desc: 'Allocate capital wisely, diversify risk, and follow disciplined rules for long-term trading success.',
      },
    ],
  },
  {
    num: '05',
    title: 'Stock Selection',
    topics: [
      {
        label: 'Intraday',
        desc: 'Filter high-volume, high-volatility stocks with strong price momentum for quick same-day opportunities. Avoid slow or sideways stocks.',
      },
      {
        label: 'Swing Trading',
        desc: 'Trend-based stock selection with indicator and price-action confirmation for medium-term moves lasting days to weeks.',
      },
      {
        label: 'Long-Term Stock Selection',
        desc: 'Identify stocks with long-term growth potential using trend strength and stability analysis.',
      },
      {
        label: 'Trend Reversal',
        desc: 'Enter early when the market or stock changes direction. Identify signs of trend exhaustion, use indicator and price-action confirmation, avoid late entries.',
      },
      {
        label: 'BTST (Buy Today Sell Tomorrow)',
        desc: 'Capture short overnight moves. Select stocks near market closing with indicator-based and price-action based entry confirmation.',
      },
    ],
  },
  {
    num: '06',
    title: 'Technical Indicators & Tools',
    topics: [
      { label: 'Chart Patterns', desc: 'Identify continuation and reversal moves.' },
      { label: 'RSI', desc: 'Measure momentum and overbought / oversold zones.' },
      { label: 'MACD', desc: 'Identify trend strength and reversals.' },
      { label: 'Bollinger Bands', desc: 'Understand volatility and breakouts.' },
      { label: 'EMA', desc: 'Identify trend direction and trade timing.' },
    ],
  },
  {
    num: '07',
    title: 'Developed Indicators (Stockbox)',
    topics: [
      {
        label: 'Custom Proprietary Indicators',
        desc: 'Tools designed to highlight high-probability setups clearly. Benefits: easy trend identification, clear entry and exit signals, and reduced confusion and overtrading.',
      },
    ],
  },
  {
    num: '08',
    title: 'Trading Psychology',
    topics: [
      {
        label: 'Mindset Mastery',
        desc: 'Managing fear and greed. Building discipline and patience. Following rules consistently. Protecting capital and staying confident under pressure.',
      },
    ],
  },
]

const benefits = [
  'Access high-quality trade opportunities backed by expert Research Analysts.',
  'Get personal access to two dedicated research analysts for faster guidance, clarity, and support whenever you need it.',
  'Support available throughout the entire market session — no more guessing alone.',
  'Join Saturday premium webinar — interact directly with senior analysts, ask questions, clear doubts, upgrade your market understanding.',
  'Enjoy a balanced strategy that optimizes profits without exposing you to unnecessary risk.',
]

export default function Mentorship() {
  return (
    <section id="mentorship" className="py-24 bg-sb-forest relative overflow-hidden">
      <div className="absolute inset-0 grid-pattern opacity-40 pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6">

        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="section-tag">Trading Mentorship Program</span>
          <h2 className="section-heading text-4xl md:text-5xl">
            3 Mentors.{' '}
            <span className="text-gradient">3 Tried & Tested</span>
            <br />Trading Strategies.
          </h2>
          <p className="font-body text-sb-muted mt-4 text-lg max-w-xl mx-auto">
            Learn from real market experience. Stop guessing — start trading with a clear, disciplined plan.
            Useful for beginners and experienced traders alike.
          </p>
        </div>

        {/* Mentors */}
        <div className="grid md:grid-cols-3 gap-6 mb-24">
          {mentors.map((m) => (
            <div
              key={m.name}
              className={`rounded-2xl border ${m.accent} bg-gradient-to-b ${m.glow} to-sb-card p-6 space-y-4 hover:-translate-y-1 transition-transform duration-300`}
            >
              <div className="w-14 h-14 rounded-xl bg-sb-lime/10 border border-sb-lime/20 flex items-center justify-center">
                <span className="font-display font-bold text-2xl text-sb-lime">{m.initial}</span>
              </div>
              <div>
                <h3 className="font-display font-bold text-sb-text text-lg">{m.name}</h3>
                <p className="font-body text-sb-lime text-xs mt-0.5">{m.role}</p>
                <p className="font-body text-[10px] text-sb-muted/50 mt-0.5">Stockbox Technologies Pvt. Ltd.</p>
              </div>
              <ul className="space-y-1.5">
                {m.quals.map((q) => (
                  <li key={q} className="flex items-start gap-2 text-xs font-body text-sb-muted leading-relaxed">
                    <span className="text-sb-lime mt-0.5 shrink-0">›</span>
                    {q}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Curriculum — accordion */}
        <div className="mb-24">
          <h3 className="font-display font-bold text-3xl text-sb-text text-center mb-2">
            Full Course <span className="text-gradient">Curriculum</span>
          </h3>
          <p className="text-center font-body text-sb-muted text-sm mb-12">
            8 modules covering everything from technical analysis to trading psychology — step by step.
          </p>

          <div className="space-y-3">
            {modules.map((mod) => (
              <details
                key={mod.num}
                className="group card-base hover:border-sb-lime/40 transition-all duration-300 cursor-pointer"
              >
                <summary className="flex items-center gap-4 list-none select-none py-1">
                  <span className="font-mono text-sb-lime/40 font-bold text-lg w-8 shrink-0 group-open:text-sb-lime transition-colors duration-200">
                    {mod.num}
                  </span>
                  <h4 className="font-display font-semibold text-sb-text text-sm flex-1">
                    {mod.title}
                  </h4>
                  <span className="text-sb-muted text-xs transition-transform duration-300 group-open:rotate-180 inline-block">
                    ▼
                  </span>
                </summary>

                <div className="mt-4 ml-12 grid sm:grid-cols-2 gap-3">
                  {mod.topics.map((t) => (
                    <div
                      key={t.label}
                      className="bg-sb-dark/50 rounded-xl p-3 border border-sb-border hover:border-sb-lime/20 transition-colors"
                    >
                      <p className="font-display font-semibold text-sb-lime text-xs mb-1.5">{t.label}</p>
                      <p className="font-body text-sb-muted text-xs leading-relaxed">{t.desc}</p>
                    </div>
                  ))}
                </div>
              </details>
            ))}
          </div>
        </div>

        {/* Benefits */}
        <div className="mb-16">
          <h3 className="font-display font-bold text-2xl text-sb-text text-center mb-10">
            Benefits with <span className="text-gradient">Stockbox</span>
          </h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-5xl mx-auto">
            {benefits.map((b, i) => (
              <div
                key={i}
                className="card-base flex items-start gap-3 hover:-translate-y-1 transition-transform duration-300"
              >
                <span className="text-sb-lime text-base mt-0.5 shrink-0">✓</span>
                <p className="font-body text-sb-muted text-sm leading-relaxed">{b}</p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="text-center space-y-3">
          <a href="#contact" className="btn-primary text-base">
            Enroll in Mentorship Program
          </a>
          <p className="font-body text-sb-muted text-sm">
            For more details please contact{' '}
            <a href="tel:+917217019005" className="text-sb-lime hover:underline font-semibold">
              +91 72170 19005
            </a>
          </p>
        </div>

      </div>
    </section>
  )
}
