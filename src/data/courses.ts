export interface Topic {
  label: string
  desc: string
}

export interface Module {
  num: string
  title: string
  topics: Topic[]
}

export interface Mentor {
  name: string
  role: string
  tag: string
  quals: string[]
  initial: string
}

export interface Benefit {
  text: string
}

export interface Course {
  id: string
  title: string
  subtitle: string
  tagline: string
  desc: string
  badge: string
  accentColor: string
  modules: Module[]
  mentors: Mentor[]
  benefits: string[]
  outcomes?: string[]
  moduleCount: string
  highlights: string[]
}

// ─── SHARED MENTORS ───────────────────────────────────────────
export const sharedMentors: Mentor[] = [
  {
    name: 'Mr. R.S. Chauhan',
    role: 'Founder & Managing Director',
    tag: 'Trainer & Expert Speaker',
    quals: [
      'NISM Certified Research Analyst',
      '25+ Years of Financial Market Experience',
      'M.Com & MBA in Marketing and Finance',
      'Expert in Equity Research & Technical Analysis',
      'Specializes in AI-Driven Investment Models',
      'Focused on Empowering Retail Investors',
    ],
    initial: 'R',
  },
  {
    name: 'Dr. Shushant Singh',
    role: 'Co-Founder & CEO',
    tag: 'Expert Speaker',
    quals: [
      'PhD in Engineering (Design), IIT (BHU) Varanasi',
      'NISM Certified Research Analyst',
      'Expert in Operations & Strategic Planning',
      'Skilled in Digital Marketing & Customer Experience',
    ],
    initial: 'S',
  },
  {
    name: 'Mr. Vishal Sharma',
    role: 'COO & Senior Research Analyst',
    tag: 'Expert Speaker',
    quals: [
      'NISM Certified Research Analyst',
      'Commerce Graduate (CA Inter)',
      '5 Years of Trading & Industry Experience',
      'Expertise in Blockchain & Global Startups',
      'Skilled in Marketing & Brand Strategy',
    ],
    initial: 'V',
  },
]

// ─── COURSE 1: TRADING MENTORSHIP PROGRAM ────────────────────
const tradingMentorshipModules: Module[] = [
  {
    num: '01',
    title: 'Advanced Technical Analysis & Trading Strategies',
    topics: [
      {
        label: 'Option Chain Analysis',
        desc: 'Read Call & Put Open Interest and volume. Weekly vs monthly contract behaviour. Trading with Options and Futures together. Identify high-reward Hero-Zero option trades; avoid low-probability traps.',
      },
      {
        label: 'Option Trading Strategies (20 Types)',
        desc: 'Bullish, bearish, and sideways market strategies. Low-risk and income-based strategies. High-probability setups and risk-controlled execution methods.',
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
      { label: 'RSI', desc: 'Measure momentum and overbought/oversold zones.' },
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

// ─── COURSE 2: ADVANCED TRADING PSYCHOLOGY ───────────────────
const psychologyModules: Module[] = [
  {
    num: '01',
    title: 'Execution vs Knowledge Gap',
    topics: [
      {
        label: 'Why Traders Fail Despite Knowing Setups',
        desc: 'Understand how hesitation, overconfidence, and impulsive execution destroy trading edge — even when the strategy is correct.',
      },
    ],
  },
  {
    num: '02',
    title: 'Emotional Pattern Identification',
    topics: [
      {
        label: 'Identifying Your Personal Emotional Patterns',
        desc: 'Recognize and address: revenge trading after losses, overtrading after profits, fear-based early exits, and greed-driven position size increases.',
      },
    ],
  },
  {
    num: '03',
    title: 'Rule-Based Trading Conditioning',
    topics: [
      {
        label: 'Converting Rules Into Non-Negotiable Habits',
        desc: 'Learn how to make trading decisions mechanical, not emotional — so your rules execute automatically under market pressure.',
      },
    ],
  },
  {
    num: '04',
    title: 'Loss Acceptance & Drawdown Handling',
    topics: [
      {
        label: 'Mental Stability During Losing Streaks',
        desc: 'Train the mind to accept losses as business expenses and stay mentally stable during drawdown periods without abandoning strategy.',
      },
    ],
  },
  {
    num: '05',
    title: 'Discipline Under Live Market Pressure',
    topics: [
      {
        label: 'Executing Rules in Fast & Volatile Markets',
        desc: 'Learn techniques to follow entry, exit, and stop-loss rules even during fast-moving or highly volatile market conditions.',
      },
    ],
  },
  {
    num: '06',
    title: 'Patience & Trade Selection Control',
    topics: [
      {
        label: 'Eliminating FOMO & Waiting for High-Probability Setups',
        desc: 'Develop the ability to sit out low-quality trades and wait only for high-probability setups — without FOMO or boredom-driven entries.',
      },
    ],
  },
  {
    num: '07',
    title: 'Confidence Without Overconfidence',
    topics: [
      {
        label: 'Process-Based Stable Confidence',
        desc: 'Build stable confidence based on process and statistics, not on recent profits or losses — so performance stays consistent.',
      },
    ],
  },
  {
    num: '08',
    title: 'Post-Trade Mental Review System',
    topics: [
      {
        label: 'Psychological Trade Review (Not Emotional)',
        desc: 'Learn how to review trades from a behavioral lens — not just strategy — to improve consistency, discipline, and execution quality over time.',
      },
    ],
  },
]

// ─── COURSE CATALOG ──────────────────────────────────────────
export const courses: Course[] = [
  {
    id: 'trading-mentorship',
    title: 'Trading Mentorship Program',
    subtitle: 'By Stockbox Technologies Pvt. Ltd.',
    tagline: '3 Mentors. 3 Tried & Tested Trading Strategies.',
    desc: 'Learn how the market really works and how to take smart trades. Stop following tips or trading on emotions. This course covers everything step-by-step — technical analysis, option trading, stock selection, risk management, and trading psychology. Useful for beginners as well as traders who are not getting consistent results.',
    badge: '🎯',
    accentColor: 'sb-lime',
    moduleCount: '8 Modules',
    highlights: ['8+ Modules', '20 Option Strategies', 'Live Market Support', 'Custom Indicators', 'Saturday Webinars', 'SEBI Registered Mentors'],
    modules: tradingMentorshipModules,
    mentors: sharedMentors,
    benefits: [
      'Access high-quality trade opportunities backed by expert Research Analysts.',
      'Get personal access to two dedicated research analysts for faster guidance, clarity, and support whenever you need it.',
      'Support available throughout the entire market session — no more guessing alone.',
      'Join Saturday premium webinar — interact directly with senior analysts, ask questions, clear doubts, upgrade your market understanding.',
      'Enjoy a balanced strategy that optimizes profits without exposing you to unnecessary risk.',
    ],
  },
  {
    id: 'advanced-trading-psychology',
    title: 'Advanced Trading Psychology',
    subtitle: 'For Consistency & Execution',
    tagline: 'Behavior correction, habit formation & decision control under pressure.',
    desc: 'This module is designed for traders who already know strategies but struggle to execute them consistently in live markets. The focus is not on motivation, but on behavior correction, habit formation, and decision control under pressure. SEBI Reg. No: INH100008799.',
    badge: '🧠',
    accentColor: 'sb-yellow',
    moduleCount: '8 Key Areas',
    highlights: ['8 Key Areas', 'Behavior Correction', 'Live Market Execution', 'Habit Formation', 'SEBI Registered', 'Expert Speakers'],
    modules: psychologyModules,
    mentors: sharedMentors,
    benefits: [],
    outcomes: [
      'Execute plans without second-guessing.',
      'Reduce emotional and impulsive trades.',
      'Stay consistent during losses and profits.',
      'Trade with calmness, clarity, and control.',
    ],
  },
]
