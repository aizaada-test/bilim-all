import { useState } from 'react'
import { useLanguage } from './i18n.jsx'
import { useReveal, Btn, ImgSlot, Eyebrow, Clouds, Arrow, ProgramCard } from './shared.jsx'
import { GradScene } from './illustrations.jsx'

export function Programs({ go }) {
  useReveal()
  const { t } = useLanguage()
  const { programs, degreeTypes, steps, countries } = t.data
  const p = t.programs

  return (
    <main>
      <section className="page-hero">
        <Clouds />
        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <Eyebrow>{p.eyebrow}</Eyebrow>
          <h1 className="h1 reveal in">{p.heroTitle}</h1>
          <p className="lead">{p.heroSub}</p>
        </div>
      </section>

      {/* 7 SERVICES */}
      <section className="section" style={{ background: '#fff' }}>
        <div className="container">
          <Eyebrow>{p.srvEyebrow}</Eyebrow>
          <h2 className="h2 center reveal">{p.srvTitle}</h2>
          <div className="grid grid-3 reveal" style={{ marginTop: 48 }}>
            {programs.map((prog) => <ProgramCard key={prog.id} p={prog} go={go} />)}
          </div>
        </div>
      </section>

      {/* DEGREE TYPES */}
      <section className="section" style={{ background: 'var(--cream)' }}>
        <div className="container">
          <Eyebrow>{p.degEyebrow}</Eyebrow>
          <h2 className="h2 center reveal">{p.degTitle}</h2>
          <div className="grid grid-4 reveal" style={{ marginTop: 48 }}>
            {degreeTypes.map((d, i) => (
              <div className="card" key={i} style={{ textAlign: 'center', cursor: 'pointer' }}
                   onClick={() => go('contacts')}>
                <div style={{ fontSize: 36, marginBottom: 12 }}>{d.icon}</div>
                <h3 className="h3" style={{ fontSize: 17 }}>{d.title}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HOW WE WORK */}
      <section className="section" style={{ background: '#fff' }}>
        <div className="container">
          <Eyebrow>{p.howEyebrow}</Eyebrow>
          <h2 className="h2 center reveal">{p.howTitle}</h2>
          <div className="steps reveal" style={{ marginTop: 48 }}>
            {steps.map((s, i) => (
              <div className="step card" key={i}>
                <div className="step-num">{i + 1}</div>
                <h3 className="h3" style={{ marginBottom: 10, fontSize: 19 }}>{s.t}</h3>
                <p className="small">{s.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* COUNTRIES */}
      <section className="section" style={{ background: 'var(--cream)' }}>
        <div className="container">
          <Eyebrow>{p.ctryEyebrow}</Eyebrow>
          <h2 className="h2 center reveal">{p.ctryTitle}</h2>
          <div className="grid grid-4 reveal" style={{ marginTop: 48 }}>
            {countries.map((c, i) => (
              <div className="card" key={i}>
                <div style={{ fontSize: 36, marginBottom: 10 }}>{c.flag}</div>
                <h3 className="h3" style={{ marginBottom: 8, fontSize: 19 }}>{c.name}</h3>
                <p className="small" style={{ marginBottom: 8, color: 'var(--blue-ink)', fontWeight: 600 }}>{c.pros}</p>
                <p className="small" style={{ marginBottom: 6 }}>🗣️ {c.lang}</p>
                <p className="small" style={{ marginBottom: c.cost ? 8 : 0 }}>🎓 {c.best}</p>
                {c.cost && <span className="tag tag-pop">{c.cost}</span>}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PACKAGE DETAILS */}
      <section className="section" style={{ background: '#fff' }}>
        <div className="container">
          <div className="grid grid-2 reveal" style={{ alignItems: 'center', gap: 'clamp(28px,5vw,64px)' }}>
            <div className="stack" style={{ gap: 18 }}>
              <Eyebrow center={false}>{p.pkgEyebrow}</Eyebrow>
              <h2 className="h2">{p.pkgTitle}</h2>
              <div className="stack" style={{ gap: 14, marginTop: 8 }}>
                {p.pkgItems.map((item, i) => (
                  <div key={i} style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
                    <span style={{ flex: 'none', width: 24, height: 24, borderRadius: 8, background: 'rgba(124,195,242,.25)', color: 'var(--blue-ink)', display: 'grid', placeItems: 'center' }}>
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M20 6 9 17l-5-5" />
                      </svg>
                    </span>
                    <span className="body" style={{ fontWeight: 500 }}>{item}</span>
                  </div>
                ))}
              </div>
              <div style={{ marginTop: 10 }}>
                <Btn variant="dark" onClick={() => go('contacts')} icon={<Arrow />}>{t.common.bookConsult}</Btn>
              </div>
            </div>
            <div style={{ borderRadius: 24, overflow: 'hidden', height: 'clamp(300px,34vw,440px)' }}>
              <GradScene />
            </div>
          </div>
        </div>
      </section>

      <section className="section" style={{ background: 'var(--cream)' }}>
        <div className="container">
          <div className="callout reveal">
            <h2 className="h2">{p.ctaTitle}</h2>
            <p style={{ color: 'rgba(255,255,255,.92)', fontSize: 18, maxWidth: 540, margin: '16px auto 28px', lineHeight: 1.6 }}>
              {p.ctaSub}
            </p>
            <Btn variant="ghost" onClick={() => go('contacts')} icon={<Arrow />}>{t.common.freeConsult}</Btn>
          </div>
        </div>
      </section>
    </main>
  )
}

export function FAQ({ go }) {
  useReveal()
  const [open, setOpen] = useState(0)
  const { t } = useLanguage()
  const f = t.faq

  return (
    <main>
      <section className="page-hero">
        <Clouds />
        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <Eyebrow>{f.eyebrow}</Eyebrow>
          <h1 className="h1 reveal in">{f.heroTitle}</h1>
          <p className="lead">{f.heroSub}</p>
        </div>
      </section>

      <section className="section" style={{ background: '#fff' }}>
        <div className="container" style={{ maxWidth: 820 }}>
          <div className="stack" style={{ gap: 14 }}>
            {t.data.faqs.map((faq, i) => (
              <div className={'faq-item' + (open === i ? ' open' : '')} key={i}>
                <button className="faq-q" onClick={() => setOpen(open === i ? -1 : i)} aria-expanded={open === i}>
                  {faq.q}
                  <span className="faq-icon">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round">
                      <path d="M12 5v14M5 12h14" />
                    </svg>
                  </span>
                </button>
                <div className="faq-a" style={{ maxHeight: open === i ? 400 : 0 }}>
                  <div className="faq-a-inner">{faq.a}</div>
                </div>
              </div>
            ))}
          </div>

          <div className="callout reveal" style={{ marginTop: 56 }}>
            <h2 className="h2" style={{ fontSize: 'clamp(24px,3vw,32px)' }}>{f.ctaTitle}</h2>
            <p style={{ color: 'rgba(255,255,255,.92)', fontSize: 17, maxWidth: 480, margin: '14px auto 26px', lineHeight: 1.6 }}>
              {f.ctaSub}
            </p>
            <Btn variant="ghost" onClick={() => go('contacts')} icon={<Arrow />}>{t.common.askQuestion}</Btn>
          </div>
        </div>
      </section>
    </main>
  )
}
