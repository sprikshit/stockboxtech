const footerLinks = {
  Products: ['Expert Advice', 'Ready Made StockBox', 'Stocks Screener', 'FII/DII Investment'],
  Services: [
    'Stock Market Tips Provider',
    'Share Market Consultant',
    'Investment Strategies',
    'Stock Advisory Services',
    'SEBI Registered Tips Provider',
  ],
  Company: ['Home', 'About Us', 'Blogs', 'Partner With Us', 'Career', 'Media'],
  Support: ['FAQ', 'Customer Care', 'Contact Us'],
}

export default function Footer() {
  return (
    <footer className="bg-sb-dark border-t border-sb-border">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-10">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1 space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7">
                <svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
                  <path d="M16 2L26 8V16C26 21.5 21.5 26.5 16 30C10.5 26.5 6 21.5 6 16V8L16 2Z"
                    stroke="#b5e550" strokeWidth="1.5" fill="none" />
                  <path d="M10 20L14 14L18 17L22 12" stroke="#b5e550" strokeWidth="1.5"
                    strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <span className="font-display font-bold text-sb-text">StockBox</span>
            </div>
            <p className="font-body text-sb-muted text-sm leading-relaxed">
              We make investing simple! SEBI-registered expert advisors helping retail traders invest smarter.
            </p>
            <div className="space-y-1">
              <p className="font-mono text-xs text-sb-lime">+91 72170 19005</p>
              <p className="font-mono text-xs text-sb-muted">+91 72170 19001</p>
              <p className="font-body text-xs text-sb-muted">Mon – Sat, 10am – 6pm</p>
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([group, links]) => (
            <div key={group}>
              <h4 className="font-display font-semibold text-sb-text text-sm mb-4">{group}</h4>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="font-body text-xs text-sb-muted hover:text-sb-lime transition-colors duration-200"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-6 border-t border-sb-border flex flex-col sm:flex-row justify-between items-center gap-3">
          <p className="font-body text-xs text-sb-muted">
            © 2024 Stockbox Technologies Pvt. Ltd. All rights reserved.
          </p>
          <div className="flex gap-6">
            {['Privacy Policy', 'Terms of Use', 'Disclaimer'].map((l) => (
              <a key={l} href="#" className="font-body text-xs text-sb-muted hover:text-sb-lime transition-colors">
                {l}
              </a>
            ))}
          </div>
        </div>

        {/* SEBI disclaimer */}
        <p className="mt-4 font-body text-[10px] text-sb-muted/50 leading-relaxed text-center">
          Investment in securities market are subject to market risks. Read all the related documents carefully before investing.
          Registration granted by SEBI and certification from NISM in no way guarantee performance of the intermediary or provide any assurance of returns to investors.
        </p>
      </div>
    </footer>
  )
}
