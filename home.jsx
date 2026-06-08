/* ============================================================
   home.jsx — Home page
   ============================================================ */

function Home({ go }) {
  useReveal();
  return (
    <main>
      {/* ---------- HERO ---------- */}
      <section className="hero">
        <Clouds />
        <div className="container hero-content">
          <span className="pill" style={{ margin: '0 auto' }}>
            <Avatars n={3} /> 1500+ студент бизге ишенет
          </span>
          <h1 className="display">
            Акылдуу окуу.<br />Тез өсүү.<br />Каалаган жерде ийгилик.
          </h1>
          <p className="lead">
            Чет өлкөдө окуу, университетке тапшыруу жана грант алуу боюнча эксперттик коштоо.
            Кыялыңыздан баштап кабыл алуу катына чейин — биз жаныңыздабыз.
          </p>
          <Btn variant="dark" onClick={() => go('programs')} icon={<Arrow />}>Программаларды көрүү</Btn>
        </div>
        <div className="hero-photo" style={{ backgroundImage: 'url(assets/hero-youth.png)' }}></div>
      </section>

      {/* ---------- LOGO STRIP ---------- */}
      <section style={{ background: '#fff' }}>
        <div className="container" style={{ paddingBlock: 'clamp(40px,6vw,68px)' }}>
          <p className="small center" style={{ marginBottom: 28 }}>Ишеним арткан өнөктөш университеттер</p>
          <div className="logos">
            {['Berlin', 'Oxford', 'Toronto', 'Warsaw', 'İstanbul', 'Vienna'].map((l) =>
            <span className="logo-word" key={l}>{l}</span>
            )}
          </div>
        </div>
      </section>

      {/* ---------- EDITORIAL QUOTE ---------- */}
      <section className="section" style={{ background: 'var(--cream)' }}>
        <div className="container">
          <div className="reveal" style={{ maxWidth: 920 }}>
            <span style={{ fontFamily: 'var(--font-display)', fontSize: 80, color: 'var(--blue)', lineHeight: 0.4, display: 'inline-block' }}>“</span>
            <h2 className="h1" style={{ marginTop: 10 }}>
              Кызыккан жаштарга <Pills /> чет өлкөдө окууга, грант табууга <Sparkle /> жана
              кыялын ишке ашырууга <Plane /> жардам берген платформа.
            </h2>
          </div>

          <div className="quote-row reveal" style={{
            display: 'grid', gridTemplateColumns: '0.85fr 1fr 0.9fr', gap: 'clamp(24px,4vw,56px)',
            alignItems: 'center', marginTop: 'clamp(40px,6vw,72px)'
          }}>
            <div className="stack" style={{ gap: 30 }}>
              <div>
                <div className="stat-num">2x</div>
                <p className="small" style={{ marginTop: 6 }}>Структуралуу план менен максатыңызга эки эсе тез жетесиз.</p>
              </div>
              <div>
                <div className="stat-num">95%</div>
                <p className="small" style={{ marginTop: 6 }}>Студенттерибиз каалаган университетине кабыл алынат.</p>
              </div>
            </div>

            <div className="stack" style={{ gap: 18, alignItems: 'flex-start' }}>
              <p className="body">
                Bilim All — бул жөн гана агенттик эмес. Биз ар бир студентке жекече мамиле жасап,
                туура университетти тандоодон тартып, документтерди даярдоого жана визага чейин
                толук коштоо көрсөтөбүз.
              </p>
              <Btn variant="dark" size="sm" onClick={() => go('contacts')}>Бизге кошулуңуз</Btn>
            </div>

            <div style={{ position: 'relative' }}>
              <ImgSlot id="quote-char" w="100%" h="clamp(220px,24vw,300px)" radius={24}
              placeholder="3D каарман" />
              <span style={{ position: 'absolute', top: -18, right: 14, fontSize: 30 }}><Plane /></span>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- VALUE / JOURNEY CARDS ---------- */}
      <section className="section" style={{ background: '#fff' }}>
        <div className="container">
          <Eyebrow>Эмне үчүн маанилүү?</Eyebrow>
          <h2 className="h2 center reveal">
            <span className="hl">Чыныгы натыйжага</span> багытталган коштоо
          </h2>
          <p className="lead center reveal" style={{ maxWidth: 620, margin: '16px auto 0' }}>
            Bilim All ар бир студентке жол картасын түзүп берет — биринчи кеңештен баштап чет өлкөдөгү ийгиликке чейин.
          </p>

          <div className="grid grid-4 reveal" style={{ marginTop: 48 }}>
            {STEPS.map((s, i) =>
            <div className="card" key={i}>
                <div className="card-label">{['01 · Биринчи кадам', '02 · Стратегия', '03 · Аракет', '04 · Натыйжа'][i]}</div>
                <h3 className="h3" style={{ marginBottom: 14 }}>{s.t}</h3>
                <ImgSlot id={'val-' + i} w="100%" h="130px" radius={14} placeholder="иллюстрация" />
                <p className="small" style={{ marginTop: 14 }}>{s.d}</p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ---------- GRASS HILL ---------- */}
      <section style={{
        background: 'linear-gradient(180deg,#eaf6ff 0%,#eaf6ff 38%, #cdeccd 38%, #a9dd9d 100%)',
        position: 'relative', overflow: 'hidden'
      }}>
        <div className="container" style={{ paddingBlock: 'clamp(48px,7vw,84px)', textAlign: 'center', position: 'relative', zIndex: 2 }}>
          <Eyebrow>Биринчи кадам — эң оңой кадам</Eyebrow>
          <h2 className="h2 reveal" style={{ maxWidth: 640, margin: '0 auto' }}>Жолду биз менен бирге баштаңыз</h2>
          <div style={{ marginTop: 26 }}>
            <Btn variant="dark" onClick={() => go('contacts')} icon={<Arrow />}>Баштоо</Btn>
          </div>
          <div style={{ maxWidth: 280, margin: '34px auto 0' }}>
            <ImgSlot id="hill-char" w="100%" h="260px" radius={20} placeholder="3D каарман" style={{ background: 'transparent', border: '1.5px dashed rgba(255,255,255,.8)', color: '#2e7d32' }} />
          </div>
        </div>
      </section>

      {/* ---------- PROGRAMS PREVIEW ---------- */}
      <section className="section" style={{ background: 'var(--cream)' }}>
        <div className="container">
          <Eyebrow>Биздин программалар</Eyebrow>
          <h2 className="h2 center reveal">
            Чыныгы мүмкүнчүлүктөргө <span className="hl">ачылган эшик</span>
          </h2>
          <p className="lead center reveal" style={{ maxWidth: 620, margin: '16px auto 0' }}>
            Баштапкы деңгээлден алдыңкы деңгээлге чейин — ар бир максатка ылайык даяр жол.
          </p>

          <div className="grid grid-3 reveal" style={{ marginTop: 48 }}>
            {PROGRAMS.slice(0, 3).map((p) => <ProgramCard key={p.id} p={p} go={go} />)}
          </div>
          <div className="center" style={{ marginTop: 40 }}>
            <Btn variant="ghost" onClick={() => go('programs')} icon={<Arrow />}>Бардык программалар</Btn>
          </div>
        </div>
      </section>

      {/* ---------- TESTIMONIALS ---------- */}
      <section className="section" style={{ background: '#fff' }}>
        <div className="container">
          <Eyebrow>Студенттердин пикири</Eyebrow>
          <h2 className="h2 center reveal">Алардын кыялы — <span className="hl">чындыкка</span> айланды</h2>
          <div className="grid grid-3 reveal" style={{ marginTop: 48 }}>
            {TESTIMONIALS.map((t, i) =>
            <div className="card" key={i} style={{ background: 'var(--cream)' }}>
                <div style={{ display: 'flex', gap: 4, color: '#f3b73d', marginBottom: 14 }}>
                  {'★★★★★'.split('').map((s, j) => <span key={j}>{s}</span>)}
                </div>
                <p className="body" style={{ marginBottom: 22 }}>{t.text}</p>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <ImgSlot id={'tst-' + i} w="44px" h="44px" shape="circle" placeholder="" />
                  <div>
                    <div style={{ fontWeight: 700, fontSize: 15 }}>{t.name}</div>
                    <div className="small">{t.role}</div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ---------- CALLOUT ---------- */}
      <section className="section" style={{ background: 'var(--cream)' }}>
        <div className="container">
          <div className="callout reveal">
            <h2 className="h2">Кыялыңыздагы окууну бүгүн баштаңыз</h2>
            <p style={{ color: 'rgba(255,255,255,.92)', fontSize: 18, maxWidth: 540, margin: '16px auto 28px', lineHeight: 1.6 }}>
              Акысыз 30 мүнөттүк кеңешке жазылыңыз — мүмкүнчүлүктөрүңүздү бирге ачабыз.
            </p>
            <Btn variant="ghost" onClick={() => go('contacts')} icon={<Arrow />}>Акысыз кеңешке жазылуу</Btn>
          </div>
        </div>
      </section>
    </main>);

}

/* program card shared */
function ProgramCard({ p, go }) {
  return (
    <div className="card" style={{ background: p.tint, borderColor: 'transparent' }}>
      <div style={{ display: 'flex', gap: 8, marginBottom: 16 }}>
        {p.tags.map((t, i) =>
        <span key={i} className={'tag ' + (i === 0 ? 'tag-pop' : 'tag-online')}>{t}</span>
        )}
      </div>
      <div style={{ fontSize: 34, marginBottom: 12 }}>{p.icon}</div>
      <h3 className="h3" style={{ marginBottom: 10 }}>{p.title}</h3>
      <p className="small" style={{ marginBottom: 18 }}>{p.desc}</p>
      <a href="#" onClick={(e) => {e.preventDefault();go('programs');}}
      style={{ fontWeight: 700, fontSize: 14.5, color: 'var(--blue-ink)', display: 'inline-flex', gap: 6, alignItems: 'center' }}>
        Толук маалымат <Arrow small />
      </a>
    </div>);

}

/* tiny inline glyphs */
function Arrow({ small }) {
  const s = small ? 16 : 18;
  return <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>;
}
function Sparkle() {return <span style={{ fontSize: '.85em' }}>✨</span>;}
function Plane() {return <span style={{ fontSize: '.85em' }}></span>;}
function Pills() {
  return (
    <span style={{ display: 'inline-flex', verticalAlign: 'middle', margin: '0 .12em' }}>
      <span className="avatars" style={{ transform: 'translateY(2px)' }}>
        {['#7cc3f2', '#f6b8a0', '#a8d8c0'].map((c, i) => <span key={i} style={{ background: c, width: 34, height: 34 }} />)}
      </span>
    </span>);

}

Object.assign(window, { Home, ProgramCard, Arrow });