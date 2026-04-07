import { useNavigate } from 'react-router-dom'
import { courses } from '../data/courses'

const features = [
  {
    icon: '📚',
    title: 'Structured Curriculum',
    desc: 'Elevate your skills from novice to expert with a clear, step-by-step learning path designed by SEBI-registered analysts.',
  },
  {
    icon: '💬',
    title: 'Live Doubt Solving',
    desc: 'Get real-time guidance from expert traders throughout the entire market session — not just in class.',
  },
  {
    icon: '🎯',
    title: 'Easy to Understand',
    desc: 'Learn complex market concepts in simple, actionable language with custom indicators to reduce confusion.',
  },
  {
    icon: '📡',
    title: 'Saturday Webinars',
    desc: 'Join weekly premium webinars and interact directly with senior research analysts every Saturday.',
  },
  {
    icon: '⚖️',
    title: 'Risk-Balanced Approach',
    desc: 'Disciplined strategies that optimize profits without exposing you to unnecessary or gambling-style risk.',
  },
  {
    icon: '🏆',
    title: 'SEBI Registered Mentors',
    desc: 'Learn from NISM-certified, SEBI-registered research analysts with 25+ years of real market experience.',
  },
]

const reviews = [
  {
    text: 'Thank you for the informative session. Very helpful and well structured.',
    name: 'Akshay D R',
    tag: 'Trading Mentorship',
  },
  {
    text: 'Best classes I have taken. Looking forward to more sessions from Stockbox.',
    name: 'Jay Pandey',
    tag: 'Trading Mentorship',
  },
  {
    text: 'I understood my mistakes clearly. The psychology module changed how I trade. Thank you!',
    name: 'Akula Rajneesh',
    tag: 'Advanced Psychology',
  },
]

const faqs = [
  {
    q: 'What is included in the courses?',
    a: 'Each course includes structured modules with detailed curriculum, live doubt-solving sessions, Saturday webinars with senior analysts, and access to Stockbox custom indicators.',
  },
  {
    q: 'Do I need prior trading experience?',
    a: 'The Trading Mentorship Program is designed for both beginners and experienced traders. The Advanced Trading Psychology course is best suited for traders who already know strategies but struggle with consistent execution.',
  },
  {
    q: 'Will I get session recordings?',
    a: 'Yes. Session recordings are provided so you can revisit the content at your own pace after each live session.',
  },
  {
    q: 'Is live support included?',
    a: 'Yes. You get access to two dedicated research analysts throughout the market session for real-time guidance and support.',
  },
  {
    q: 'Are the mentors SEBI registered?',
    a: 'Yes. All mentors are NISM-certified and SEBI-registered research analysts. SEBI Reg. No: INH100008799.',
  },
]

const mentors = [
  {
    initial: 'R',
    name: 'Mr. R.S. Chauhan',
    role: 'Founder & Managing Director',
    tag: 'Trainer & Expert Speaker',
    quals: [
      'NISM Certified Research Analyst',
      '25+ Years Market Experience',
      'M.Com & MBA (Marketing & Finance)',
      'AI-Driven Investment Models Expert',
    ],
  },
  {
    initial: 'S',
    name: 'Dr. Shushant Singh',
    role: 'Co-Founder & CEO',
    tag: 'Expert Speaker',
    quals: [
      'PhD in Engineering, IIT (BHU)',
      'NISM Certified Research Analyst',
      'Operations & Strategic Planning Expert',
      'Digital Marketing & Customer Experience',
    ],
  },
  {
    initial: 'V',
    name: 'Mr. Vishal Sharma',
    role: 'COO & Senior RA',
    tag: 'Expert Speaker',
    quals: [
      'NISM Certified Research Analyst',
      'Commerce Graduate (CA Inter)',
      '5 Years Trading Experience',
      'Blockchain & Global Startups Expert',
    ],
  },
]

export default function Courses() {
  const navigate = useNavigate()

  return (
    <div className="bg-sb-dark text-sb-text min-h-screen">

      {/* ── HERO ── */}
      <section className="relative pt-28 pb-20 px-6 overflow-hidden bg-hero-gradient grid-pattern">
        <div className="absolute top-1/3 left-0 w-80 h-80 rounded-full bg-sb-lime/5 blur-[100px] pointer-events-none" />
        <div className="absolute top-1/3 right-0 w-80 h-80 rounded-full bg-sb-green/8 blur-[120px] pointer-events-none" />

        <div className="relative max-w-6xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 border border-sb-lime/30 bg-sb-lime/5 rounded-full px-4 py-1.5 mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-sb-lime animate-pulse-slow" />
            <span className="font-mono text-sb-lime text-xs tracking-widest uppercase">
              SEBI Reg. No: INH100008799
            </span>
          </div>

          <h1 className="font-display font-extrabold text-4xl md:text-6xl text-sb-text leading-tight mb-4">
            Learn to Trade with{' '}
            <span className="text-gradient">Confidence</span>
          </h1>
          <p className="font-body text-sb-muted text-lg md:text-xl max-w-2xl mx-auto mb-10">
            Expert-led courses by SEBI-registered analysts. Stop guessing — start trading with a clear,
            proven plan.
          </p>

          <div className="flex flex-wrap gap-4 justify-center">
            <a href="#courses" className="btn-primary">Explore Courses</a>
            <a href="#mentors" className="btn-outline">Meet the Mentors</a>
          </div>

          {/* Quick stats */}
          <div className="mt-14 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto">
            {[
              { val: '3', label: 'Expert Mentors' },
              { val: '2', label: 'Courses Available' },
              { val: '8+', label: 'Modules Per Course' },
              { val: '25+', label: 'Years Experience' },
            ].map((s) => (
              <div key={s.label} className="bg-[#111f14] border border-[#2d6a4f33] rounded-xl py-3 px-2">
                <p className="font-display font-extrabold text-2xl text-gradient">{s.val}</p>
                <p className="font-body text-xs text-sb-muted mt-0.5">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── COURSE CARDS ── */}
      <section id="courses" className="py-24 px-6 bg-sb-forest relative">
        <div className="absolute inset-0 grid-pattern opacity-30 pointer-events-none" />
        <div className="relative max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <span className="section-tag">Our Courses</span>
            <h2 className="section-heading text-3xl md:text-4xl">
              Choose your <span className="text-gradient">learning path</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {courses.map((course) => (
              <div
                key={course.id}
                onClick={() => navigate(`/courses/${course.id}`)}
                className="group relative bg-[#111f14] border border-[#2d6a4f33] rounded-2xl cursor-pointer
                           hover:-translate-y-2 hover:border-sb-lime/40
                           hover:shadow-[0_8px_40px_#b5e55015] transition-all duration-300 flex flex-col gap-5 p-7"
              >
                {/* Top */}
                <div className="flex items-start gap-4">
                  {/* Solid lime badge — matches website icon style */}
                  <div className="w-12 h-12 rounded-xl bg-sb-lime flex items-center justify-center
                                  text-2xl shrink-0 shadow-[0_0_16px_#b5e55030]">
                    {course.badge}
                  </div>
                  <div className="flex-1 min-w-0">
                    <span className="font-mono text-sb-lime text-[10px] tracking-widest uppercase">
                      {course.subtitle}
                    </span>
                    <h3 className="font-display font-bold text-sb-text text-lg leading-tight mt-0.5">
                      {course.title}
                    </h3>
                  </div>
                </div>

                {/* Tagline */}
                <p className="font-body text-sb-muted text-sm leading-relaxed">{course.desc}</p>

                {/* Highlights */}
                <div className="flex flex-wrap gap-2">
                  {course.highlights.map((h) => (
                    <span
                      key={h}
                      className="text-[11px] font-mono text-sb-muted border border-[#2d6a4f33] rounded-full px-3 py-1
                                 bg-[#0a1a0f]/60 group-hover:border-sb-lime/20 transition-colors duration-300"
                    >
                      ✓ {h}
                    </span>
                  ))}
                </div>

                {/* Footer */}
                <div className="flex items-center justify-between pt-2 border-t border-[#2d6a4f33] mt-auto">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-[11px] bg-sb-lime/10 text-sb-lime border border-sb-lime/20 rounded-full px-2.5 py-0.5">
                      {course.moduleCount}
                    </span>
                    <span className="text-[#2d6a4f]">·</span>
                    <span className="font-body text-sb-muted text-xs">Stockbox Technologies</span>
                  </div>
                  <span className="font-display font-semibold text-sb-lime text-sm group-hover:translate-x-1 transition-transform duration-200">
                    View Course →
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── WHY LEARN WITH US ── */}
      <section className="py-24 px-6 bg-sb-dark">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <span className="section-tag">Why Learn With Us</span>
            <h2 className="section-heading text-3xl md:text-4xl">
              Benefits that <span className="text-gradient">set us apart</span>
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {features.map((f) => (
              <div
                key={f.title}
                className="bg-[#0d2215] border border-[#2d6a4f33] rounded-2xl p-6
                           group hover:-translate-y-1 hover:border-sb-lime/30
                           hover:shadow-[0_4px_24px_#b5e55010] transition-all duration-300 flex gap-4"
              >
                {/* Solid lime icon badge — matches website style */}
                <div className="w-10 h-10 rounded-xl bg-sb-lime flex items-center
                                justify-center text-xl shrink-0 shadow-[0_0_12px_#b5e55030] flex-shrink-0">
                  {f.icon}
                </div>
                <div>
                  <h3 className="font-display font-semibold text-sb-text text-sm">{f.title}</h3>
                  <p className="font-body text-sb-muted text-xs mt-1.5 leading-relaxed">{f.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── MENTORS ── */}
      <section id="mentors" className="py-24 px-6 bg-sb-forest relative">
        <div className="absolute inset-0 grid-pattern opacity-30 pointer-events-none" />
        <div className="relative max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <span className="section-tag">Know Your Mentors</span>
            <h2 className="section-heading text-3xl md:text-4xl">
              Learn from <span className="text-gradient">the best</span>
            </h2>
            <p className="font-body text-sb-muted mt-3 text-base max-w-xl mx-auto">
              3 SEBI-registered experts with decades of combined real market experience.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {mentors.map((m) => (
              <div
                key={m.name}
                className="bg-[#111f14] border border-[#2d6a4f33] rounded-2xl p-6 space-y-4
                           hover:-translate-y-1 hover:border-sb-lime/30
                           hover:shadow-[0_4px_24px_#b5e55010] transition-all duration-300"
              >
                <div className="flex items-center gap-3">
                  {/* Solid lime avatar — matches website style */}
                  <div className="w-12 h-12 rounded-xl bg-sb-lime flex items-center justify-center
                                  shadow-[0_0_16px_#b5e55030] flex-shrink-0">
                    <span className="font-display font-bold text-xl text-[#0a1a0f]">{m.initial}</span>
                  </div>
                  <div>
                    <p className="font-mono text-[10px] text-sb-lime tracking-wider uppercase">{m.tag}</p>
                    <h3 className="font-display font-bold text-sb-text text-sm leading-tight">{m.name}</h3>
                    <p className="font-body text-sb-muted text-[11px]">{m.role}</p>
                  </div>
                </div>
                <ul className="space-y-1.5">
                  {m.quals.map((q) => (
                    <li key={q} className="flex items-start gap-2 text-xs font-body text-sb-muted leading-relaxed">
                      <span className="text-sb-lime mt-0.5 shrink-0">›</span>{q}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section className="py-24 px-6 bg-sb-dark">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <span className="section-tag">Student Reviews</span>
            <h2 className="section-heading text-3xl md:text-4xl">
              Our wall of <span className="text-gradient">love ❤️</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {reviews.map((r, i) => (
              <div
                key={i}
                className="bg-[#0d2215] border border-[#2d6a4f33] rounded-2xl p-6
                           hover:-translate-y-1 hover:border-sb-lime/30
                           hover:shadow-[0_4px_24px_#b5e55010] transition-all duration-300 flex flex-col gap-4"
              >
                <div className="flex gap-1">
                  {[...Array(5)].map((_, s) => (
                    <span key={s} className="text-sb-lime text-xs">★</span>
                  ))}
                </div>
                <p className="font-body text-sb-muted text-sm leading-relaxed flex-1">"{r.text}"</p>
                <div className="flex items-center justify-between pt-3 border-t border-[#2d6a4f33]">
                  <p className="font-display font-semibold text-sb-text text-sm">{r.name}</p>
                  <span className="font-mono text-[10px] text-sb-lime border border-sb-lime/20 bg-sb-lime/5 rounded-full px-2 py-0.5">
                    {r.tag}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section className="py-24 px-6 bg-sb-forest relative">
        <div className="absolute inset-0 grid-pattern opacity-30 pointer-events-none" />
        <div className="relative max-w-4xl mx-auto">
          <div className="text-center mb-14">
            <span className="section-tag">FAQs</span>
            <h2 className="section-heading text-3xl md:text-4xl">
              Frequently asked <span className="text-gradient">questions</span>
            </h2>
          </div>

          <div className="space-y-3">
            {faqs.map((faq, i) => (
              <details
                key={i}
                className="group bg-[#111f14] border border-[#2d6a4f33] rounded-2xl p-6
                           cursor-pointer hover:border-sb-lime/40 transition-all duration-300"
              >
                <summary className="flex items-center justify-between list-none select-none py-1">
                  <span className="font-display font-semibold text-sb-text text-sm">{faq.q}</span>
                  <span className="text-sb-muted text-xs group-open:rotate-180 transition-transform duration-300 inline-block shrink-0 ml-3">
                    ▼
                  </span>
                </summary>
                <p className="font-body text-sb-muted text-sm mt-3 leading-relaxed">{faq.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ── BOTTOM CTA ── */}
      <section className="py-20 px-6 bg-sb-dark relative overflow-hidden">
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="w-96 h-48 rounded-full bg-sb-lime/5 blur-[80px]" />
        </div>
        <div className="relative max-w-2xl mx-auto text-center space-y-4">
          <h2 className="font-display font-bold text-3xl text-sb-text">
            Ready to start your <span className="text-gradient">trading journey?</span>
          </h2>
          <p className="font-body text-sb-muted">
            Contact us for enrollment details and pricing.
          </p>
          <div className="flex flex-wrap gap-3 justify-center pt-2">
            <a href="tel:+917217019005" className="btn-primary">
              Call +91 72170 19005
            </a>
            <a href="/" className="btn-outline">
              Back to Home
            </a>
          </div>
        </div>
      </section>

    </div>
  )
}