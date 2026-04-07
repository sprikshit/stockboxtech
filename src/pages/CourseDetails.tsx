import { useParams, useNavigate } from 'react-router-dom'
import { courses } from '../data/courses'

export default function CourseDetails() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const course = courses.find((c) => c.id === id)

  if (!course) {
    return (
      <div className="min-h-screen bg-sb-dark flex items-center justify-center flex-col gap-4 text-center px-6">
        <span className="text-5xl">🔍</span>
        <h1 className="font-display font-bold text-2xl text-sb-text">Course not found</h1>
        <p className="font-body text-sb-muted">The course you're looking for doesn't exist.</p>
        <button onClick={() => navigate('/courses')} className="btn-primary mt-2">
          Back to Courses
        </button>
      </div>
    )
  }

  const isSecondCourse = course.id === 'advanced-trading-psychology'

  const mentorData = [
    {
      initial: 'R',
      name: 'Mr. R.S. Chauhan',
      role: 'Founder & Managing Director',
      tag: isSecondCourse ? 'Trainer & Expert Speaker' : 'Founder of Stockbox',
      quals: course.mentors[0].quals,
    },
    {
      initial: 'S',
      name: 'Dr. Shushant Singh',
      role: 'Co-Founder & CEO',
      tag: 'Expert Speaker',
      quals: course.mentors[1].quals,
    },
    {
      initial: 'V',
      name: 'Mr. Vishal Sharma',
      role: 'COO & Senior Research Analyst',
      tag: 'Expert Speaker',
      quals: course.mentors[2].quals,
    },
  ]

  return (
    <div className="bg-sb-dark text-sb-text min-h-screen">

      {/* ── HERO ── */}
      <section className="relative pt-28 pb-20 px-6 overflow-hidden bg-hero-gradient grid-pattern">
        <div className="absolute top-1/3 left-0 w-80 h-80 rounded-full bg-sb-lime/5 blur-[100px] pointer-events-none" />
        <div className="absolute top-1/3 right-0 w-72 h-72 rounded-full bg-sb-green/8 blur-[120px] pointer-events-none" />

        <div className="relative max-w-6xl mx-auto">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 mb-8">
            <button
              onClick={() => navigate('/courses')}
              className="font-body text-sb-muted text-sm hover:text-sb-lime transition-colors"
            >
              Courses
            </button>
            <span className="text-[#2d6a4f]">/</span>
            <span className="font-body text-sb-lime text-sm">{course.title}</span>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left */}
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 border border-sb-lime/30 bg-sb-lime/5 rounded-full px-4 py-1.5">
                <span className="text-base">{course.badge}</span>
                <span className="font-mono text-sb-lime text-xs tracking-widest uppercase">
                  {course.subtitle}
                </span>
              </div>

              <h1 className="font-display font-extrabold text-4xl md:text-5xl text-sb-text leading-tight">
                {course.title}
              </h1>

              <p className="font-body text-sb-muted text-base leading-relaxed max-w-lg">
                {course.desc}
              </p>

              <div className="flex flex-wrap gap-3">
                <a href="#curriculum" className="btn-primary">View Curriculum</a>
                <a href="tel:+917217019005" className="btn-outline">Enroll Now</a>
              </div>
            </div>

            {/* Right — Info card */}
            <div className="bg-[#111f14] border border-sb-lime/20 rounded-2xl p-6 space-y-4
                            hover:shadow-[0_4px_32px_#b5e55015] transition-all duration-300">
              <p className="font-mono text-sb-lime text-xs tracking-widest uppercase mb-2">
                Course Highlights
              </p>
              <ul className="space-y-3">
                {course.highlights.map((h) => (
                  <li key={h} className="flex items-center gap-3">
                    <span className="w-5 h-5 rounded-full bg-sb-lime flex items-center justify-center
                                     text-[10px] text-[#0a1a0f] font-bold shrink-0 shadow-[0_0_8px_#b5e55030]">
                      ✓
                    </span>
                    <span className="font-body text-sb-muted text-sm">{h}</span>
                  </li>
                ))}
              </ul>
              <div className="pt-3 border-t border-[#2d6a4f33]">
                <p className="font-body text-xs text-sb-muted/60">
                  Stockbox Technologies Pvt. Ltd. · SEBI Reg. No: INH100008799
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── MENTORS ── */}
      <section className="py-20 px-6 bg-sb-forest relative">
        <div className="absolute inset-0 grid-pattern opacity-30 pointer-events-none" />
        <div className="relative max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <span className="section-tag">
              {isSecondCourse ? 'Trainers & Speakers' : 'Know Your Mentors'}
            </span>
            <h2 className="section-heading text-3xl md:text-4xl">
              Learn from <span className="text-gradient">the best</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {mentorData.map((m) => (
              <div
                key={m.name}
                className="bg-[#111f14] border border-[#2d6a4f33] rounded-2xl p-6 space-y-4
                           hover:-translate-y-1 hover:border-sb-lime/30
                           hover:shadow-[0_4px_24px_#b5e55010] transition-all duration-300"
              >
                {/* Solid lime avatar — matches website style */}
                <div className="w-12 h-12 rounded-xl bg-sb-lime flex items-center justify-center
                                shadow-[0_0_16px_#b5e55030]">
                  <span className="font-display font-bold text-xl text-[#0a1a0f]">{m.initial}</span>
                </div>
                <div>
                  <p className="font-mono text-[10px] text-sb-lime tracking-wider uppercase mb-0.5">{m.tag}</p>
                  <h3 className="font-display font-bold text-sb-text text-base">{m.name}</h3>
                  <p className="font-body text-sb-muted text-xs mt-0.5">{m.role}</p>
                  <p className="font-body text-[10px] text-sb-muted/50 mt-0.5">Stockbox Technologies Pvt. Ltd.</p>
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

      {/* ── CURRICULUM ── */}
      <section id="curriculum" className="py-20 px-6 bg-sb-dark">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <span className="section-tag">
              {isSecondCourse ? 'Key Areas Covered' : 'Full Course Curriculum'}
            </span>
            <h2 className="section-heading text-3xl md:text-4xl">
              {isSecondCourse
                ? <><span className="text-gradient">8 Key Areas</span> of Focus</>
                : <>Full Course <span className="text-gradient">Curriculum</span></>
              }
            </h2>
            <p className="font-body text-sb-muted mt-3 text-sm max-w-xl mx-auto">
              {isSecondCourse
                ? 'Behavior correction, habit formation, and decision control — covering everything that separates consistent traders from emotional ones.'
                : '8 modules covering everything from technical analysis to trading psychology — step by step.'
              }
            </p>
          </div>

          <div className="space-y-3">
            {course.modules.map((mod) => (
              <details
                key={mod.num}
                className="group bg-[#0d2215] border border-[#2d6a4f33] rounded-2xl p-6
                           hover:border-sb-lime/40 transition-all duration-300 cursor-pointer"
              >
                <summary className="flex items-center gap-4 list-none select-none py-1">
                  <span className="font-mono text-sb-lime/40 font-bold text-lg w-8 shrink-0 group-open:text-sb-lime transition-colors duration-200">
                    {mod.num}
                  </span>
                  <h4 className="font-display font-semibold text-sb-text text-sm flex-1">
                    {mod.title}
                  </h4>
                  <span className="text-sb-muted text-xs transition-transform duration-300 group-open:rotate-180 inline-block shrink-0">
                    ▼
                  </span>
                </summary>

                <div className="mt-4 ml-12 grid sm:grid-cols-2 gap-3">
                  {mod.topics.map((t) => (
                    <div
                      key={t.label}
                      className="bg-[#0a1a0f] rounded-xl p-3 border border-[#2d6a4f33]
                                 hover:border-sb-lime/20 transition-colors"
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
      </section>

      {/* ── OUTCOMES / BENEFITS ── */}
      <section className="py-20 px-6 bg-sb-forest relative">
        <div className="absolute inset-0 grid-pattern opacity-30 pointer-events-none" />
        <div className="relative max-w-6xl mx-auto">
          {isSecondCourse && course.outcomes ? (
            <>
              <div className="text-center mb-12">
                <span className="section-tag">After This Module</span>
                <h2 className="section-heading text-3xl md:text-4xl">
                  What you'll <span className="text-gradient">achieve</span>
                </h2>
              </div>
              <div className="grid sm:grid-cols-2 gap-4 max-w-3xl mx-auto">
                {course.outcomes.map((o, i) => (
                  <div
                    key={i}
                    className="bg-[#111f14] border border-[#2d6a4f33] rounded-2xl p-6
                               flex items-start gap-3
                               hover:-translate-y-1 hover:border-sb-lime/30
                               hover:shadow-[0_4px_24px_#b5e55010] transition-all duration-300"
                  >
                    <span className="w-5 h-5 rounded-full bg-sb-lime flex items-center justify-center
                                     text-[10px] text-[#0a1a0f] font-bold shrink-0 mt-0.5 shadow-[0_0_8px_#b5e55030]">
                      ✓
                    </span>
                    <p className="font-body text-sb-muted text-sm leading-relaxed">{o}</p>
                  </div>
                ))}
              </div>
            </>
          ) : (
            <>
              <div className="text-center mb-12">
                <span className="section-tag">Benefits With Stockbox</span>
                <h2 className="section-heading text-3xl md:text-4xl">
                  What you <span className="text-gradient">get</span>
                </h2>
              </div>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-5xl mx-auto">
                {course.benefits.map((b, i) => (
                  <div
                    key={i}
                    className="bg-[#111f14] border border-[#2d6a4f33] rounded-2xl p-6
                               flex items-start gap-3
                               hover:-translate-y-1 hover:border-sb-lime/30
                               hover:shadow-[0_4px_24px_#b5e55010] transition-all duration-300"
                  >
                    <span className="w-5 h-5 rounded-full bg-sb-lime flex items-center justify-center
                                     text-[10px] text-[#0a1a0f] font-bold shrink-0 mt-0.5 shadow-[0_0_8px_#b5e55030]">
                      ✓
                    </span>
                    <p className="font-body text-sb-muted text-sm leading-relaxed">{b}</p>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-20 px-6 bg-sb-dark relative overflow-hidden">
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="w-96 h-48 rounded-full bg-sb-lime/5 blur-[80px]" />
        </div>
        <div className="relative max-w-2xl mx-auto text-center space-y-4">
          <h2 className="font-display font-bold text-3xl text-sb-text">
            Ready to <span className="text-gradient">enroll?</span>
          </h2>
          <p className="font-body text-sb-muted">
            For more details please contact our team directly.
          </p>
          <div className="flex flex-wrap gap-3 justify-center pt-2">
            <a href="tel:+917217019005" className="btn-primary">
              Call +91 72170 19005
            </a>
            <button onClick={() => navigate('/courses')} className="btn-outline">
              ← All Courses
            </button>
          </div>
          <p className="font-mono text-sb-muted/50 text-xs mt-2">
            Stockbox Technologies Pvt. Ltd. · SEBI Reg. No: INH100008799 · CIN: U72900UR2021PTC012142
          </p>
        </div>
      </section>

    </div>
  )
}