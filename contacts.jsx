/* ============================================================
   contacts.jsx — Байланыш
   ============================================================ */

function Contacts({ go }) {
  useReveal();
  const [form, setForm] = React.useState({ name: '', phone: '', email: '', program: 'Бакалавриат чет өлкөдө', message: '' });
  const [errors, setErrors] = React.useState({});
  const [sent, setSent] = React.useState(false);

  const set = (k) => (e) => { setForm({ ...form, [k]: e.target.value }); setErrors({ ...errors, [k]: null }); };

  const submit = (e) => {
    e.preventDefault();
    const err = {};
    if (!form.name.trim()) err.name = 'Атыңызды жазыңыз';
    if (!form.phone.trim()) err.phone = 'Телефон номериңизди жазыңыз';
    if (form.email && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(form.email)) err.email = 'Туура email жазыңыз';
    setErrors(err);
    if (Object.keys(err).length === 0) setSent(true);
  };

  const INFO = [
    { ic: 'phone', t: 'Телефон', v: '+996 700 00 00 00', href: 'tel:+996700000000' },
    { ic: 'mail', t: 'Email', v: 'salam@bilimall.kg', href: 'mailto:salam@bilimall.kg' },
    { ic: 'pin', t: 'Дарек', v: 'Бишкек, Чүй проспекти 100', href: null },
    { ic: 'clock', t: 'Иш убактысы', v: 'Дүй–Жума · 09:00–18:00', href: null },
  ];

  return (
    <main>
      <section className="page-hero">
        <Clouds />
        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <Eyebrow>Байланыш</Eyebrow>
          <h1 className="h1 reveal in">Келгиле, <span className="hl">баштайлы</span></h1>
          <p className="lead">Акысыз кеңешке жазылыңыз — 24 саат ичинде сиз менен байланышабыз.</p>
        </div>
      </section>

      <section className="section" style={{ background: '#fff' }}>
        <div className="container">
          <div className="grid reveal" style={{ gridTemplateColumns: '1fr 1.2fr', gap: 'clamp(28px,5vw,60px)', alignItems: 'start' }}>

            {/* info column */}
            <div className="stack" style={{ gap: 18 }}>
              <h2 className="h2">Биз менен байланышыңыз</h2>
              <p className="body" style={{ marginBottom: 6 }}>
                Суроолоруңуз болсо же кеңешке жазылгыңыз келсе — кайсы жол ыңгайлуу болсо, ошондон жазыңыз.
              </p>
              <div className="stack" style={{ gap: 14 }}>
                {INFO.map((it, i) => (
                  <div key={i} className="card" style={{ padding: 18, display: 'flex', gap: 14, alignItems: 'center' }}>
                    <span style={{ flex: 'none', width: 44, height: 44, borderRadius: 12, background: 'rgba(124,195,242,.2)', color: 'var(--blue-ink)', display: 'grid', placeItems: 'center' }}>
                      <InfoIcon name={it.ic} />
                    </span>
                    <div>
                      <div className="small" style={{ fontWeight: 600 }}>{it.t}</div>
                      {it.href
                        ? <a href={it.href} style={{ fontWeight: 700, fontFamily: 'var(--font-display)' }}>{it.v}</a>
                        : <div style={{ fontWeight: 700, fontFamily: 'var(--font-display)' }}>{it.v}</div>}
                    </div>
                  </div>
                ))}
              </div>
              <ImgSlot id="map" w="100%" h="200px" radius={18} placeholder="Карта / кеңсенин сүрөтү" style={{ marginTop: 4 }} />
            </div>

            {/* form column */}
            <div className="card" style={{ padding: 'clamp(24px,4vw,40px)' }}>
              {sent ? (
                <div style={{ textAlign: 'center', padding: '30px 10px' }}>
                  <div style={{ width: 72, height: 72, borderRadius: '50%', background: 'rgba(124,195,242,.2)', color: 'var(--blue-ink)', display: 'grid', placeItems: 'center', margin: '0 auto 22px' }}>
                    <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5"/></svg>
                  </div>
                  <h3 className="h2" style={{ fontSize: 26 }}>Рахмат, {form.name.split(' ')[0]}!</h3>
                  <p className="lead" style={{ margin: '14px auto 26px', maxWidth: 360 }}>
                    Билдирүүңүз кабыл алынды. Жакынкы 24 саат ичинде сиз менен байланышабыз.
                  </p>
                  <Btn variant="ghost" onClick={() => { setSent(false); setForm({ name: '', phone: '', email: '', program: form.program, message: '' }); }}>Дагы билдирүү жөнөтүү</Btn>
                </div>
              ) : (
                <form onSubmit={submit} className="stack" style={{ gap: 18 }} noValidate>
                  <h3 className="h3" style={{ fontSize: 22, marginBottom: 4 }}>Акысыз кеңешке жазылуу</h3>
                  <div className="grid grid-2" style={{ gap: 16 }}>
                    <div className="field">
                      <label>Атыңыз *</label>
                      <input value={form.name} onChange={set('name')} placeholder="Аты-жөнүңүз"
                             style={errors.name ? { borderColor: '#e0594b' } : null} />
                      {errors.name && <span style={{ fontSize: 13, color: '#e0594b' }}>{errors.name}</span>}
                    </div>
                    <div className="field">
                      <label>Телефон *</label>
                      <input value={form.phone} onChange={set('phone')} placeholder="+996 ___ __ __ __"
                             style={errors.phone ? { borderColor: '#e0594b' } : null} />
                      {errors.phone && <span style={{ fontSize: 13, color: '#e0594b' }}>{errors.phone}</span>}
                    </div>
                  </div>
                  <div className="field">
                    <label>Email</label>
                    <input value={form.email} onChange={set('email')} placeholder="you@example.com"
                           style={errors.email ? { borderColor: '#e0594b' } : null} />
                    {errors.email && <span style={{ fontSize: 13, color: '#e0594b' }}>{errors.email}</span>}
                  </div>
                  <div className="field">
                    <label>Кызыккан программаңыз</label>
                    <select value={form.program} onChange={set('program')}>
                      {PROGRAMS.map((p) => <option key={p.id}>{p.title}</option>)}
                    </select>
                  </div>
                  <div className="field">
                    <label>Билдирүү</label>
                    <textarea value={form.message} onChange={set('message')} rows={4} placeholder="Максатыңыз жөнүндө кыскача жазыңыз..." />
                  </div>
                  <Btn variant="dark" icon={<Arrow />}>Жөнөтүү</Btn>
                  <p className="small" style={{ textAlign: 'center' }}>Жөнөтүү менен сиз купуялык саясатыбызга макул болосуз.</p>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

function InfoIcon({ name }) {
  const p = {
    phone: <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3-8.6A2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2Z"/>,
    mail: <><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/></>,
    pin: <><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></>,
    clock: <><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></>,
  }[name];
  return <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">{p}</svg>;
}

Object.assign(window, { Contacts });
