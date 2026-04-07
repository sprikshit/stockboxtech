const tickers = [
  { symbol: 'NIFTY 50', value: '24,320.50', change: '+1.2%', up: true },
  { symbol: 'BANKNIFTY', value: '52,140.80', change: '+0.8%', up: true },
  { symbol: 'SENSEX', value: '80,402.30', change: '+1.05%', up: true },
  { symbol: 'RELIANCE', value: '2,940.60', change: '-0.3%', up: false },
  { symbol: 'TCS', value: '4,120.15', change: '+0.6%', up: true },
  { symbol: 'HDFC BANK', value: '1,785.40', change: '+1.1%', up: true },
  { symbol: 'INFY', value: '1,560.20', change: '-0.5%', up: false },
  { symbol: 'WIPRO', value: '485.90', change: '+0.9%', up: true },
]

// Duplicate for seamless loop
const allTickers = [...tickers, ...tickers]

export default function Ticker() {
  return (
    <div className="bg-sb-forest border-y border-sb-border overflow-hidden py-2.5 relative">
      <div className="flex animate-ticker whitespace-nowrap" style={{ width: 'max-content' }}>
        {allTickers.map((t, i) => (
          <span key={i} className="inline-flex items-center gap-2 mx-8">
            <span className="font-mono text-xs font-medium text-sb-muted tracking-wider">{t.symbol}</span>
            <span className="font-mono text-xs font-semibold text-sb-text">{t.value}</span>
            <span className={`font-mono text-xs font-medium ${t.up ? 'text-sb-lime' : 'text-red-400'}`}>
              {t.up ? '▲' : '▼'} {t.change}
            </span>
            <span className="text-sb-border">·</span>
          </span>
        ))}
      </div>
    </div>
  )
}
