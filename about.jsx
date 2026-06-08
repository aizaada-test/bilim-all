/* ============================================================
   about.jsx — Биз жөнүндө
   ============================================================ */

function About({ go }) {
  useReveal();
  const VALUES = [
    { t: 'Жекече мамиле', d: 'Эки бирдей студент жок. Ар бириңизге өзүнчө жол картасын түзөбүз.', icon: '🎯' },
    { t: 'Ачыктык', d: 'Жашыруун төлөмдөр жок. Ар бир кадамды ачык түшүндүрөбүз.', icon: '🤝' },
    { t: 'Тажрыйба', d: 'Командабыз өзү чет өлкөдө окуп, бул жолду басып өткөн.', icon: '🌍' },
    { t: 'Натыйжа', d: 'Биздин ийгилик — сиздин кабыл алуу катыңыз менен өлчөнөт.', icon: '🏆' },
  ];
  return (
    <main>
      <section className="page-hero">
        <Clouds />
        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <Eyebrow>Биз жөнүндө</Eyebrow>
          <h1 className="h1 reveal in">Билим — чек ара билбеген <span className="hl">мүмкүнчүлүк</span></h1>
          <p className="lead">
            Bilim All — кыргызстандык жаштарга дүйнөнүн мыкты университеттеринин эшигин ачкан билим берүү консалтинг компаниясы.
          </p>
        </div>
      </section>

      {/* story */}
      <section className="section" style={{ background: '#fff' }}>
        <div className="container">
          <div className="grid grid-2 reveal" style={{ alignItems: 'center', gap: 'clamp(28px,5vw,64px)' }}>
            <ImgSlot id="about-story" w="100%" h="clamp(280px,32vw,400px)" radius={24}
                     placeholder="Команданын же студенттердин 3D сүрөтү" />
            <div className="stack" style={{ gap: 18 }}>
              <Eyebrow center={false}>Биздин окуя</Eyebrow>
              <h2 className="h2">Биз да ушул жолдон өткөнбүз</h2>
              <p className="body">
                Bilim All өзү чет өлкөдө окуп, грант жеңип алган бүтүрүүчүлөр тарабынан негизделген.
                Биз бул жолдун канчалык татаал болорун жакшы билебиз — документтер, тил сынактары,
                визалар жана белгисиздик.
              </p>
              <p className="body">
                Ошондуктан биз башка студенттерге ушул жолду жеңилдетүүнү максат кылдык. Бүгүн биз
                12дөн ашык өлкөдө 1500дөн ашык студентке кыялын ишке ашырууга жардам бердик.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* stats band */}
      <section style={{ background: 'var(--ink)' }}>
        <div className="container" style={{ paddingBlock: 'clamp(48px,7vw,80px)' }}>
          <div className="grid grid-4">
            {STATS.map((s, i) => (
              <div key={i} style={{ textAlign: 'center', color: '#fff' }}>
                <div className="stat-num" style={{ color: 'var(--blue)' }}>{s.n}</div>
                <p style={{ color: 'rgba(255,255,255,.7)', fontSize: 14.5, marginTop: 8 }}>{s.l}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* values */}
      <section className="section" style={{ background: 'var(--cream)' }}>
        <div className="container">
          <Eyebrow>Биздин баалуулуктар</Eyebrow>
          <h2 className="h2 center reveal">Эмне үчүн студенттер бизди <span className="hl">тандашат</span></h2>
          <div className="grid grid-4 reveal" style={{ marginTop: 48 }}>
            {VALUES.map((v, i) => (
              <div className="card" key={i}>
                <div style={{ fontSize: 32, marginBottom: 14 }}>{v.icon}</div>
                <h3 className="h3" style={{ marginBottom: 10 }}>{v.t}</h3>
                <p className="small">{v.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* team */}
      <section className="section" style={{ background: '#fff' }}>
        <div className="container">
          <Eyebrow>Команда</Eyebrow>
          <h2 className="h2 center reveal">Сиздин жол шериктериңиз</h2>
          <p className="lead center reveal" style={{ maxWidth: 560, margin: '16px auto 0' }}>
            Ар бири чет өлкөдө окуп, өз тажрыйбасын сиз менен бөлүшүүгө даяр.
          </p>
          <div className="grid grid-4 reveal" style={{ marginTop: 48 }}>
            {[
              { n: 'Айдана Осмонова', r: 'Негиздөөчү · TU Munich' },
              { n: 'Бекзат Жумаев', r: 'Грант адиси · Warsaw' },
              { n: 'Чолпон Асанова', r: 'Тил коучу · IELTS 8.5' },
              { n: 'Данияр Турдубек', r: 'Виза адиси · UK' },
            ].map((m, i) => (
              <div key={i} style={{ textAlign: 'center' }}>
                <ImgSlot id={'team-' + i} w="100%" h="220px" radius={20} placeholder="3D портрет" />
                <h3 className="h3" style={{ marginTop: 16, fontSize: 18 }}>{m.n}</h3>
                <p className="small">{m.r}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ background: 'var(--cream)' }}>
        <div className="container">
          <div className="callout reveal">
            <h2 className="h2">Кошулууга даярсызбы?</h2>
            <p style={{ color: 'rgba(255,255,255,.92)', fontSize: 18, maxWidth: 520, margin: '16px auto 28px', lineHeight: 1.6 }}>
              Биринчи кеңеш акысыз. Сиздин келечегиңиз тууралуу сүйлөшөлү.
            </p>
            <Btn variant="ghost" onClick={() => go('contacts')} icon={<Arrow />}>Байланышуу</Btn>
          </div>
        </div>
      </section>
    </main>
  );
}

Object.assign(window, { About });
