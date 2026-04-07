export default function Contact() {
  return (
    <section id="contact" className="py-24 bg-sb-forest relative overflow-hidden">
      {/* Glow */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-96 h-96 rounded-full bg-sb-lime/5 blur-[120px]" />
      </div>

      <div className="relative max-w-4xl mx-auto px-6 text-center">
        <span className="section-tag">Get In Touch</span>
        <h2 className="section-heading text-4xl md:text-5xl mb-6">
          Ready to trade{' '}
          <span className="text-gradient">with confidence?</span>
        </h2>
        <p className="font-body text-sb-muted text-lg mb-10 max-w-xl mx-auto">
          Talk to our team and find the right plan for your trading journey.
          Plans start at just ₹99/month.
        </p>

        {/* Contact cards */}
        <div className="grid sm:grid-cols-2 gap-4 mb-10 max-w-xl mx-auto">
          <a
            href="tel:+917217019005"
            className="card-base hover:border-sb-lime/50 transition-all duration-200 flex items-center gap-3 group"
          >
            <div className="w-10 h-10 rounded-lg bg-sb-lime/10 flex items-center justify-center text-xl group-hover:bg-sb-lime/20 transition-colors">
              📞
            </div>
            <div className="text-left">
              <p className="font-body text-sb-muted text-xs">Call us</p>
              <p className="font-mono font-semibold text-sb-lime text-sm">+91 72170 19005</p>
            </div>
          </a>
          <a
            href="tel:+917217019001"
            className="card-base hover:border-sb-lime/50 transition-all duration-200 flex items-center gap-3 group"
          >
            <div className="w-10 h-10 rounded-lg bg-sb-lime/10 flex items-center justify-center text-xl group-hover:bg-sb-lime/20 transition-colors">
              📱
            </div>
            <div className="text-left">
              <p className="font-body text-sb-muted text-xs">Alternate</p>
              <p className="font-mono font-semibold text-sb-lime text-sm">+91 72170 19001</p>
            </div>
          </a>
        </div>

        <div className="flex flex-wrap gap-3 justify-center items-center">
          <a href="tel:+917217019005" className="btn-primary">
            Call Now
          </a>
          <span className="font-body text-sb-muted text-sm">
            Mon – Sat, 10 AM – 6 PM
          </span>
        </div>

        {/* Social links */}
        <div className="mt-12 flex gap-4 justify-center flex-wrap">
          {[
            { label: 'Facebook', href: '#' },
            { label: 'Twitter', href: '#' },
            { label: 'Instagram', href: '#' },
            { label: 'LinkedIn', href: '#' },
            { label: 'YouTube', href: '#' },
            { label: 'Quora', href: '#' },
          ].map((s) => (
            <a
              key={s.label}
              href={s.href}
              className="font-body text-xs text-sb-muted hover:text-sb-lime transition-colors duration-200 border border-sb-border hover:border-sb-lime/40 rounded-full px-3 py-1"
            >
              {s.label}
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
