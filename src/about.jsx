import { useLanguage } from './i18n.jsx'
import { useReveal, Btn, ImgSlot, Eyebrow, Clouds, Arrow } from './shared.jsx'
import { StudentGlobeScene, TeamMember0, TeamMember1, TeamMember2, TeamMember3 } from './illustrations.jsx'

const TEAM_ILLS = [TeamMember0, TeamMember1, TeamMember2, TeamMember3]

export default function About({ go }) {
  useReveal()
  const { t } = useLanguage()
  const { stats, process: proc, values, team } = t.data
  const a = t.about

  return (
    <main>
      <section className="page-hero">
        <Clouds />
        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <Eyebrow>{a.eyebrow}</Eyebrow>
          <h1 className="h1 reveal in">{a.heroTitle}</h1>
          <p className="lead">{a.heroSub}</p>
        </div>
      </section>

      {/* STORY */}
      <section className="section" style={{ background: '#fff' }}>
        <div className="container">
          <div className="grid grid-2 reveal" style={{ alignItems: 'center', gap: 'clamp(28px,5vw,64px)' }}>
            <div style={{ borderRadius: 24, overflow: 'hidden', height: 'clamp(280px,32vw,400px)' }}>
              <StudentGlobeScene />
            </div>
            <div className="stack" style={{ gap: 18 }}>
              <Eyebrow center={false}>{a.storyEyebrow}</Eyebrow>
              <h2 className="h2">{a.storyTitle}</h2>
              <p className="body">{a.storyP1}</p>
              <p className="body">{a.storyP2}</p>
            </div>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section style={{ background: 'var(--ink)' }}>
        <div className="container" style={{ paddingBlock: 'clamp(48px,7vw,80px)' }}>
          <div className="grid grid-4">
            {stats.map((s, i) => (
              <div key={i} style={{ textAlign: 'center', color: '#fff' }}>
                <div className="stat-num" style={{ color: 'var(--blue)' }}>{s.n}</div>
                <p style={{ color: 'rgba(255,255,255,.7)', fontSize: 14.5, marginTop: 8 }}>{s.l}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROCESS — 7 STEPS */}
      <section className="section" style={{ background: '#fff' }}>
        <div className="container">
          <Eyebrow>{a.procEyebrow}</Eyebrow>
          <h2 className="h2 center reveal">{a.procTitle}</h2>
          <div className="stack reveal" style={{ gap: 14, marginTop: 48, maxWidth: 780, margin: '48px auto 0' }}>
            {proc.map((step, n) => (
              <div key={n} style={{ display: 'flex', gap: 18, alignItems: 'flex-start' }} className="card">
                <div className="step-num" style={{ flex: 'none' }}>{n + 1}</div>
                <div>
                  <h3 className="h3" style={{ marginBottom: 6, fontSize: 18 }}>{step.t}</h3>
                  <p className="small">{step.d}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* VALUES */}
      <section className="section" style={{ background: 'var(--cream)' }}>
        <div className="container">
          <Eyebrow>{a.valEyebrow}</Eyebrow>
          <h2 className="h2 center reveal">{a.valTitle}</h2>
          <div className="grid grid-4 reveal" style={{ marginTop: 48 }}>
            {values.map((v, i) => (
              <div className="card" key={i}>
                <div style={{ fontSize: 32, marginBottom: 14 }}>{v.icon}</div>
                <h3 className="h3" style={{ marginBottom: 10 }}>{v.t}</h3>
                <p className="small">{v.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TEAM */}
      <section className="section" style={{ background: '#fff' }}>
        <div className="container">
          <Eyebrow>{a.teamEyebrow}</Eyebrow>
          <h2 className="h2 center reveal">{a.teamTitle}</h2>
          <p className="lead center reveal" style={{ maxWidth: 560, margin: '16px auto 0' }}>{a.teamSub}</p>
          <div className="grid grid-4 reveal" style={{ marginTop: 48 }}>
            {team.map((m, i) => {
              const Ill = TEAM_ILLS[i % TEAM_ILLS.length]
              return (
                <div key={i} style={{ textAlign: 'center' }}>
                  <div style={{ borderRadius: 20, overflow: 'hidden', height: 220 }}>
                    <Ill />
                  </div>
                  <h3 className="h3" style={{ marginTop: 16, fontSize: 18 }}>{m.n}</h3>
                  <p className="small">{m.r}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* CONTACT INFO */}
      <section className="section" style={{ background: 'var(--cream)' }}>
        <div className="container">
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'clamp(28px,5vw,60px)', alignItems: 'center', justifyContent: 'space-between' }}>
            <div className="stack" style={{ gap: 12 }}>
              <Eyebrow center={false}>{a.addrEyebrow}</Eyebrow>
              {[
                { icon: '📍', v: 'Исанова 105/3, Бишкек, Кыргызстан' },
                { icon: '📞', v: '+996 (501) 723232', href: 'tel:+996501723232' },
                { icon: '📧', v: 'bilimall.edu@gmail.com', href: 'mailto:bilimall.edu@gmail.com' },
                { icon: '📱', v: '@bilim_allkg (Instagram)' },
              ].map((it, i) => (
                <div key={i} style={{ display: 'flex', gap: 10, alignItems: 'center', fontSize: 15 }}>
                  <span style={{ fontSize: 20 }}>{it.icon}</span>
                  {it.href
                    ? <a href={it.href} style={{ fontWeight: 600, color: 'var(--blue-ink)' }}>{it.v}</a>
                    : <span style={{ fontWeight: 500 }}>{it.v}</span>}
                </div>
              ))}
            </div>
            <div className="callout" style={{ flex: '1 1 320px', maxWidth: 480 }}>
              <h2 className="h2" style={{ fontSize: 'clamp(22px,2.8vw,32px)' }}>{a.ctaTitle}</h2>
              <p style={{ color: 'rgba(255,255,255,.92)', fontSize: 17, margin: '14px auto 24px', lineHeight: 1.6 }}>
                {a.ctaSub}
              </p>
              <Btn variant="ghost" onClick={() => go('contacts')} icon={<Arrow />}>{t.common.contactUs}</Btn>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
