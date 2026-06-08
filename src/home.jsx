import { useLanguage } from './i18n.jsx'
import { useReveal, Btn, Avatars, ImgSlot, Eyebrow, Clouds, Arrow, ProgramCard } from './shared.jsx'
import { Testimonial0, Testimonial1, Testimonial2 } from './illustrations.jsx'

const TESTIMONIAL_ILLS = [Testimonial0, Testimonial1, Testimonial2]

export default function Home({ go }) {
  useReveal()
  const { t } = useLanguage()
  const { stats, whyUs, steps, countries, programs, testimonials } = t.data
  const h = t.home

  return (
    <main>
      {/* HERO */}
      <section className="hero">
        <Clouds />
        <div className="container hero-content">
          <span className="pill" style={{ margin: '0 auto' }}>
            <Avatars n={3} /> {h.heroPill}
          </span>
          <h1 className="display">
            {h.heroTitle.split('\n').map((line, i) => <span key={i}>{line}{i === 0 && <br />}</span>)}
          </h1>
          <p className="lead">{h.heroSub}</p>
          <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
            <Btn variant="dark" onClick={() => go('contacts')} icon={<Arrow />}>{t.common.freeConsult}</Btn>
            <Btn variant="ghost" onClick={() => go('programs')} icon={<Arrow />}>{t.common.exploreBtn}</Btn>
          </div>
        </div>
        <div className="hero-photo" style={{ backgroundImage: 'url(/assets/hero-youth.png)' }}></div>
      </section>

      {/* STATS */}
      <section style={{ background: '#fff' }}>
        <div className="container" style={{ paddingBlock: 'clamp(40px,6vw,68px)' }}>
          <div className="grid grid-4">
            {stats.map((s, i) => (
              <div key={i} style={{ textAlign: 'center' }}>
                <div className="stat-num" style={{ color: 'var(--blue-deep)' }}>{s.n}</div>
                <p className="small" style={{ marginTop: 8 }}>{s.l}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY US */}
      <section className="section" style={{ background: 'var(--cream)' }}>
        <div className="container">
          <Eyebrow>{h.whyEyebrow}</Eyebrow>
          <h2 className="h2 center reveal">{h.whyTitle}</h2>
          <p className="lead center reveal" style={{ maxWidth: 600, margin: '16px auto 0' }}>{h.whySub}</p>
          <div className="grid grid-4 reveal" style={{ marginTop: 48 }}>
            {whyUs.map((w, i) => (
              <div className="card" key={i}>
                <div style={{ fontSize: 32, marginBottom: 14 }}>{w.icon}</div>
                <h3 className="h3" style={{ marginBottom: 10 }}>{w.t}</h3>
                <p className="small">{w.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="section" style={{ background: '#fff' }}>
        <div className="container">
          <Eyebrow>{h.howEyebrow}</Eyebrow>
          <h2 className="h2 center reveal">{h.howTitle}</h2>
          <div className="grid grid-4 reveal" style={{ marginTop: 48 }}>
            {steps.map((s, i) => (
              <div className="card" key={i}>
                <div className="step-num">{i + 1}</div>
                <h3 className="h3" style={{ marginBottom: 10 }}>{s.t}</h3>
                <p className="small">{s.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* POPULAR COUNTRIES */}
      <section className="section" style={{ background: 'var(--cream)' }}>
        <div className="container">
          <Eyebrow>{h.ctryEyebrow}</Eyebrow>
          <h2 className="h2 center reveal">{h.ctryTitle}</h2>
          <div className="grid grid-4 reveal" style={{ marginTop: 48 }}>
            {countries.map((c, i) => (
              <div className="card" key={i} style={{ textAlign: 'center', cursor: 'pointer' }}
                   onClick={() => go('programs')}>
                <div style={{ fontSize: 40, marginBottom: 12 }}>{c.flag}</div>
                <h3 className="h3" style={{ marginBottom: 8, fontSize: 18 }}>{c.name}</h3>
                <p className="small" style={{ marginBottom: 6 }}>{c.pros}</p>
                {c.cost && <span className="tag tag-pop">{c.cost}</span>}
              </div>
            ))}
          </div>
          <div className="center" style={{ marginTop: 36 }}>
            <Btn variant="ghost" onClick={() => go('programs')} icon={<Arrow />}>{t.common.learnMore}</Btn>
          </div>
        </div>
      </section>

      {/* SERVICES PREVIEW */}
      <section className="section" style={{ background: '#fff' }}>
        <div className="container">
          <Eyebrow>{h.srvEyebrow}</Eyebrow>
          <h2 className="h2 center reveal">{h.srvTitle}</h2>
          <div className="grid grid-3 reveal" style={{ marginTop: 48 }}>
            {programs.slice(0, 3).map((p) => <ProgramCard key={p.id} p={p} go={go} />)}
          </div>
          <div className="center" style={{ marginTop: 40 }}>
            <Btn variant="ghost" onClick={() => go('programs')} icon={<Arrow />}>{t.common.allServices}</Btn>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="section" style={{ background: 'var(--cream)' }}>
        <div className="container">
          <Eyebrow>{h.tstEyebrow}</Eyebrow>
          <h2 className="h2 center reveal">{h.tstTitle}</h2>
          <div className="grid grid-3 reveal" style={{ marginTop: 48 }}>
            {testimonials.map((ts, i) => {
              const TIll = TESTIMONIAL_ILLS[i % TESTIMONIAL_ILLS.length]
              return (
                <div className="card" key={i} style={{ background: '#fff' }}>
                  <div style={{ display: 'flex', gap: 4, color: '#f3b73d', marginBottom: 14 }}>
                    {'★★★★★'.split('').map((s, j) => <span key={j}>{s}</span>)}
                  </div>
                  <p className="body" style={{ marginBottom: 22 }}>{ts.text}</p>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                    <div style={{ width: 44, height: 44, borderRadius: '50%', overflow: 'hidden', flexShrink: 0 }}>
                      <TIll />
                    </div>
                    <div>
                      <div style={{ fontWeight: 700, fontSize: 15 }}>{ts.name}</div>
                      <div className="small">{ts.role}</div>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* CALLOUT */}
      <section className="section" style={{ background: 'var(--cream)' }}>
        <div className="container">
          <div className="callout reveal">
            <h2 className="h2">{h.ctaTitle}</h2>
            <p style={{ color: 'rgba(255,255,255,.92)', fontSize: 18, maxWidth: 540, margin: '16px auto 28px', lineHeight: 1.6 }}>
              {h.ctaSub}
            </p>
            <Btn variant="ghost" onClick={() => go('contacts')} icon={<Arrow />}>{t.common.freeConsult}</Btn>
          </div>
        </div>
      </section>
    </main>
  )
}
