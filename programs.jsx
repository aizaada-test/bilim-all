/* ============================================================
   programs.jsx — Программалар
   ============================================================ */

function Programs({ go }) {
  useReveal();
  return (
    <main>
      <section className="page-hero">
        <Clouds />
        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <Eyebrow>Программалар</Eyebrow>
          <h1 className="h1 reveal in">Максатыңызга <span className="hl">ылайык</span> жол</h1>
          <p className="lead">
            Бакалавриаттан грант алууга чейин — ар бир кадамыңызга даяр коштоо программасы.
          </p>
        </div>
      </section>

      <section className="section" style={{ background: '#fff' }}>
        <div className="container">
          <div className="grid grid-3 reveal">
            {PROGRAMS.map((p) => <ProgramCard key={p.id} p={p} go={go} />)}
          </div>
        </div>
      </section>

      {/* process */}
      <section className="section" style={{ background: 'var(--cream)' }}>
        <div className="container">
          <Eyebrow>Кантип иштейбиз</Eyebrow>
          <h2 className="h2 center reveal">Төрт жөнөкөй кадам, <span className="hl">бир чоң натыйжа</span></h2>
          <div className="steps reveal" style={{ marginTop: 48 }}>
            {STEPS.map((s, i) => (
              <div className="step card" key={i}>
                <div className="step-num">{i + 1}</div>
                <h3 className="h3" style={{ marginBottom: 10, fontSize: 19 }}>{s.t}</h3>
                <p className="small">{s.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* detailed inclusion */}
      <section className="section" style={{ background: '#fff' }}>
        <div className="container">
          <div className="grid grid-2 reveal" style={{ alignItems: 'center', gap: 'clamp(28px,5vw,64px)' }}>
            <div className="stack" style={{ gap: 18 }}>
              <Eyebrow center={false}>Ар бир пакетке кирет</Eyebrow>
              <h2 className="h2">Толук коштоо — башынан аягына чейин</h2>
              <div className="stack" style={{ gap: 14, marginTop: 8 }}>
                {[
                  'Жекече кеңешчи жана 24/7 колдоо',
                  'Университет жана программа тандоо',
                  'Мотивациялык кат жана эссе редакциясы',
                  'Грант жана стипендия издөө',
                  'Виза жана документтерди даярдоо',
                  'Окууга кеткенге чейинки даярдык',
                ].map((t, i) => (
                  <div key={i} style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
                    <span style={{ flex: 'none', width: 24, height: 24, borderRadius: 8, background: 'rgba(124,195,242,.25)', color: 'var(--blue-ink)', display: 'grid', placeItems: 'center' }}>
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5"/></svg>
                    </span>
                    <span className="body" style={{ fontWeight: 500 }}>{t}</span>
                  </div>
                ))}
              </div>
              <div style={{ marginTop: 10 }}>
                <Btn variant="dark" onClick={() => go('contacts')} icon={<Arrow />}>Пакетти тандоо</Btn>
              </div>
            </div>
            <ImgSlot id="prog-side" w="100%" h="clamp(300px,34vw,440px)" radius={24}
                     placeholder="3D иллюстрация" />
          </div>
        </div>
      </section>

      <section className="section" style={{ background: 'var(--cream)' }}>
        <div className="container">
          <div className="callout reveal">
            <h2 className="h2">Кайсы программа сизге туура келерин билбейсизби?</h2>
            <p style={{ color: 'rgba(255,255,255,.92)', fontSize: 18, maxWidth: 540, margin: '16px auto 28px', lineHeight: 1.6 }}>
              Акысыз кеңеште максатыңызга эң ылайыктуу жолду бирге тандайбыз.
            </p>
            <Btn variant="ghost" onClick={() => go('contacts')} icon={<Arrow />}>Кеңешке жазылуу</Btn>
          </div>
        </div>
      </section>
    </main>
  );
}

/* ============================================================
   faq.jsx — Көп берилүүчү суроолор
   ============================================================ */

function FAQ({ go }) {
  useReveal();
  const [open, setOpen] = React.useState(0);
  return (
    <main>
      <section className="page-hero">
        <Clouds />
        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <Eyebrow>FAQ</Eyebrow>
          <h1 className="h1 reveal in">Көп берилүүчү <span className="hl">суроолор</span></h1>
          <p className="lead">Сизди ойлондурган суроолорго ачык жооп беребиз. Табылбаса — жазыңыз.</p>
        </div>
      </section>

      <section className="section" style={{ background: '#fff' }}>
        <div className="container" style={{ maxWidth: 820 }}>
          <div className="stack" style={{ gap: 14 }}>
            {FAQS.map((f, i) => (
              <div className={'faq-item' + (open === i ? ' open' : '')} key={i}>
                <button className="faq-q" onClick={() => setOpen(open === i ? -1 : i)} aria-expanded={open === i}>
                  {f.q}
                  <span className="faq-icon">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round"><path d="M12 5v14M5 12h14"/></svg>
                  </span>
                </button>
                <div className="faq-a" style={{ maxHeight: open === i ? 300 : 0 }}>
                  <div className="faq-a-inner">{f.a}</div>
                </div>
              </div>
            ))}
          </div>

          <div className="callout reveal" style={{ marginTop: 56 }}>
            <h2 className="h2" style={{ fontSize: 'clamp(24px,3vw,32px)' }}>Сурооңуздун жообун таппадыңызбы?</h2>
            <p style={{ color: 'rgba(255,255,255,.92)', fontSize: 17, maxWidth: 480, margin: '14px auto 26px', lineHeight: 1.6 }}>
              Бизге жазыңыз — 24 саат ичинде жооп беребиз.
            </p>
            <Btn variant="ghost" onClick={() => go('contacts')} icon={<Arrow />}>Суроо берүү</Btn>
          </div>
        </div>
      </section>
    </main>
  );
}

Object.assign(window, { Programs, FAQ });
