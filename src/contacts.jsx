import { useState, useEffect, useRef } from 'react'
import { useLanguage } from './i18n.jsx'
import { useReveal, Btn, ImgSlot, Eyebrow, Clouds, Arrow } from './shared.jsx'
import { OfficeScene } from './illustrations.jsx'

// ─── PHONE COUNTRY CODES ──────────────────────────────────────────────────────
const PHONE_CODES = [
  { flag: '🇰🇬', code: '+996', en: 'Kyrgyzstan',    ky: 'Кыргызстан',     ru: 'Кыргызстан' },
  { flag: '🇷🇺', code: '+7',   en: 'Russia',         ky: 'Россия',          ru: 'Россия' },
  { flag: '🇺🇸', code: '+1',   en: 'USA',            ky: 'АКШ',             ru: 'США' },
  { flag: '🇨🇳', code: '+86',  en: 'China',          ky: 'Кытай',           ru: 'Китай' },
  { flag: '🇩🇪', code: '+49',  en: 'Germany',        ky: 'Германия',        ru: 'Германия' },
  { flag: '🇬🇧', code: '+44',  en: 'UK',             ky: 'Улуу Британия',   ru: 'Великобритания' },
  { flag: '🇰🇿', code: '+7',   en: 'Kazakhstan',     ky: 'Казахстан',       ru: 'Казахстан' },
  { flag: '🇺🇿', code: '+998', en: 'Uzbekistan',     ky: 'Өзбекстан',       ru: 'Узбекистан' },
  { flag: '🇹🇯', code: '+992', en: 'Tajikistan',     ky: 'Тажикстан',       ru: 'Таджикистан' },
  { flag: '🇵🇱', code: '+48',  en: 'Poland',         ky: 'Польша',          ru: 'Польша' },
  { flag: '🇨🇿', code: '+420', en: 'Czech Republic', ky: 'Чехия',           ru: 'Чехия' },
  { flag: '🇲🇾', code: '+60',  en: 'Malaysia',       ky: 'Малайзия',        ru: 'Малайзия' },
  { flag: '🇪🇸', code: '+34',  en: 'Spain',          ky: 'Испания',         ru: 'Испания' },
  { flag: '🇸🇰', code: '+421', en: 'Slovakia',       ky: 'Словакия',        ru: 'Словакия' },
  { flag: '🇹🇷', code: '+90',  en: 'Turkey',         ky: 'Түркия',          ru: 'Турция' },
  { flag: '🇦🇪', code: '+971', en: 'UAE',            ky: 'БАЭ',             ru: 'ОАЭ' },
  { flag: '🇯🇵', code: '+81',  en: 'Japan',          ky: 'Япония',          ru: 'Япония' },
  { flag: '🇰🇷', code: '+82',  en: 'South Korea',    ky: 'Корея',           ru: 'Южная Корея' },
  { flag: '🇫🇷', code: '+33',  en: 'France',         ky: 'Франция',         ru: 'Франция' },
  { flag: '🇮🇹', code: '+39',  en: 'Italy',          ky: 'Италия',          ru: 'Италия' },
  { flag: '🇹🇲', code: '+993', en: 'Turkmenistan',   ky: 'Түркмөнстан',     ru: 'Туркменистан' },
  { flag: '🇦🇿', code: '+994', en: 'Azerbaijan',     ky: 'Азербайжан',      ru: 'Азербайджан' },
  { flag: '🇦🇲', code: '+374', en: 'Armenia',        ky: 'Армения',         ru: 'Армения' },
  { flag: '🇬🇪', code: '+995', en: 'Georgia',        ky: 'Грузия',          ru: 'Грузия' },
]

function PhoneCodePicker({ value, onChange, lang }) {
  const [open, setOpen] = useState(false)
  const [search, setSearch] = useState('')
  const ref = useRef()
  const sel = PHONE_CODES.find(c => c.code === value && c.en === (PHONE_CODES.find(x => x.code === value) || PHONE_CODES[0]).en)
       || PHONE_CODES.find(c => c.code === value)
       || PHONE_CODES[0]

  useEffect(() => {
    if (!open) return
    const handler = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false) }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [open])

  const filtered = PHONE_CODES.filter(c => {
    const q = search.toLowerCase()
    return c.code.includes(q) || c[lang]?.toLowerCase().includes(q) || c.en.toLowerCase().includes(q)
  })

  return (
    <div ref={ref} style={{ position: 'relative', flexShrink: 0 }}>
      <button
        type="button"
        onClick={() => { setOpen(o => !o); setSearch('') }}
        style={{
          display: 'flex', alignItems: 'center', gap: 6, height: '100%',
          padding: '0 12px', background: 'var(--sky-bot)', border: 'none',
          borderRight: '1.5px solid #d0e4f0', borderRadius: '10px 0 0 10px',
          cursor: 'pointer', fontSize: 15, fontWeight: 700, whiteSpace: 'nowrap',
          color: 'var(--ink)', transition: 'background .15s',
          minWidth: 90,
        }}
        onMouseOver={e => e.currentTarget.style.background = '#d0eeff'}
        onMouseOut={e => e.currentTarget.style.background = 'var(--sky-bot)'}
      >
        <span style={{ fontSize: 20, lineHeight: 1 }}>{sel.flag}</span>
        <span style={{ fontSize: 13, color: 'var(--blue-ink)' }}>{sel.code}</span>
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="var(--muted)" strokeWidth="2.5" strokeLinecap="round" style={{ transform: open ? 'rotate(180deg)' : 'none', transition: 'transform .2s' }}>
          <path d="M6 9l6 6 6-6"/>
        </svg>
      </button>

      {open && (
        <div style={{
          position: 'absolute', top: 'calc(100% + 6px)', left: 0, zIndex: 100,
          background: '#fff', border: '1.5px solid #d0e4f0', borderRadius: 14,
          boxShadow: '0 8px 32px rgba(30,80,150,.15)', width: 260,
          overflow: 'hidden',
        }}>
          {/* search */}
          <div style={{ padding: '10px 12px', borderBottom: '1px solid #e8f0f8' }}>
            <input
              autoFocus
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="🔍 Search..."
              style={{
                width: '100%', padding: '7px 12px', borderRadius: 8,
                border: '1.5px solid #d0e4f0', fontSize: 14, outline: 'none',
                background: 'var(--sky-bot)',
              }}
            />
          </div>
          {/* list */}
          <div style={{ maxHeight: 240, overflowY: 'auto' }}>
            {filtered.map((c, i) => (
              <button
                key={c.flag + c.code + i}
                type="button"
                onClick={() => { onChange(c.code, c); setOpen(false); setSearch('') }}
                style={{
                  display: 'flex', alignItems: 'center', gap: 10, width: '100%',
                  padding: '9px 14px', background: c.code === value ? 'var(--sky-bot)' : 'transparent',
                  border: 'none', cursor: 'pointer', textAlign: 'left', fontSize: 14,
                  color: 'var(--ink)',
                }}
                onMouseOver={e => { if (c.code !== value) e.currentTarget.style.background = '#f0f8ff' }}
                onMouseOut={e => { if (c.code !== value) e.currentTarget.style.background = 'transparent' }}
              >
                <span style={{ fontSize: 20, lineHeight: 1, flexShrink: 0 }}>{c.flag}</span>
                <span style={{ fontWeight: 700, color: 'var(--blue-ink)', minWidth: 46 }}>{c.code}</span>
                <span style={{ color: 'var(--ink-soft)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{c[lang] || c.en}</span>
              </button>
            ))}
            {filtered.length === 0 && (
              <div style={{ padding: '16px', textAlign: 'center', color: 'var(--muted)', fontSize: 14 }}>Not found</div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}

// ─── CONTACTS PAGE ────────────────────────────────────────────────────────────

export default function Contacts({ go }) {
  useReveal()
  const { t, lang } = useLanguage()
  const c = t.contacts
  const { programs, infoCards, workHours, countries_select } = t.data

  const [phoneCode, setPhoneCode] = useState('+996')
  const [form, setForm] = useState({
    name: '', age: '', phone: '', email: '',
    country: countries_select[0],
    program: programs[0].title,
    message: '',
  })
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(false)

  const set = (k) => (e) => { setForm({ ...form, [k]: e.target.value }); setErrors({ ...errors, [k]: null }) }

  const submit = (e) => {
    e.preventDefault()
    const err = {}
    if (!form.name.trim())  err.name  = c.errName
    if (!form.age.trim())   err.age   = c.errAge
    if (!form.phone.trim()) err.phone = c.errPhone
    if (form.email && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(form.email)) err.email = c.errEmail
    setErrors(err)
    if (Object.keys(err).length === 0) setSent(true)
  }

  return (
    <main>
      <section className="page-hero">
        <Clouds />
        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <Eyebrow>{c.eyebrow}</Eyebrow>
          <h1 className="h1 reveal in">{c.heroTitle}</h1>
          <p className="lead">{c.heroSub}</p>
        </div>
      </section>

      <section className="section" style={{ background: '#fff' }}>
        <div className="container">
          <div className="grid reveal" style={{ gridTemplateColumns: '1fr 1.2fr', gap: 'clamp(28px,5vw,60px)', alignItems: 'start' }}>

            {/* INFO COLUMN */}
            <div className="stack" style={{ gap: 18 }}>
              <h2 className="h2">{c.colTitle}</h2>
              <p className="body" style={{ marginBottom: 6 }}>{c.colSub}</p>

              <div className="stack" style={{ gap: 12 }}>
                {infoCards.map((it, i) => (
                  <div key={i} className="card" style={{ padding: 18, display: 'flex', gap: 14, alignItems: 'center' }}>
                    <span style={{ flex: 'none', width: 44, height: 44, borderRadius: 12, background: 'rgba(124,195,242,.2)', color: 'var(--blue-ink)', display: 'grid', placeItems: 'center' }}>
                      <InfoIcon name={it.ic} />
                    </span>
                    <div>
                      <div className="small" style={{ fontWeight: 600 }}>{it.t}</div>
                      {it.href
                        ? <a href={it.href} style={{ fontWeight: 700, fontFamily: 'var(--font-display)', color: 'var(--blue-ink)' }}>{it.v}</a>
                        : <div style={{ fontWeight: 700, fontFamily: 'var(--font-display)' }}>{it.v}</div>}
                    </div>
                  </div>
                ))}
              </div>

              {/* WORKING HOURS */}
              <div className="card" style={{ padding: 20 }}>
                <div className="small" style={{ fontWeight: 700, marginBottom: 12, color: 'var(--ink-soft)' }}>⏰ {c.hours}</div>
                <div className="stack" style={{ gap: 8 }}>
                  {workHours.map((h, i) => (
                    <div key={i} style={{ display: 'flex', justifyContent: 'space-between', fontSize: 14.5 }}>
                      <span style={{ color: 'var(--ink-soft)' }}>{h.d}</span>
                      <span style={{ fontWeight: 700 }}>{h.t}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* office illustration instead of map placeholder */}
              <div style={{ borderRadius: 16, overflow: 'hidden', height: 180 }}>
                <OfficeScene />
              </div>
            </div>

            {/* FORM COLUMN */}
            <div className="card" style={{ padding: 'clamp(24px,4vw,40px)' }}>
              {sent ? (
                <div style={{ textAlign: 'center', padding: '30px 10px' }}>
                  <div style={{ width: 72, height: 72, borderRadius: '50%', background: 'rgba(124,195,242,.2)', color: 'var(--blue-ink)', display: 'grid', placeItems: 'center', margin: '0 auto 22px' }}>
                    <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M20 6 9 17l-5-5" />
                    </svg>
                  </div>
                  <h3 className="h2" style={{ fontSize: 26 }}>{c.successTitle}, {form.name.split(' ')[0]}!</h3>
                  <p className="lead" style={{ margin: '14px auto 26px', maxWidth: 360 }}>{c.successSub}</p>
                  <Btn variant="ghost" onClick={() => {
                    setSent(false)
                    setForm({ name: '', age: '', phone: '', email: '', country: countries_select[0], program: programs[0].title, message: '' })
                  }}>
                    {t.common.sendAnother}
                  </Btn>
                </div>
              ) : (
                <form onSubmit={submit} className="stack" style={{ gap: 18 }} noValidate>
                  <h3 className="h3" style={{ fontSize: 22, marginBottom: 4 }}>{c.formTitle}</h3>

                  <div className="grid grid-2" style={{ gap: 16 }}>
                    <div className="field">
                      <label>{c.fName}</label>
                      <input value={form.name} onChange={set('name')} placeholder={c.fNamePh}
                             style={errors.name ? { borderColor: '#e0594b' } : undefined} />
                      {errors.name && <span style={{ fontSize: 13, color: '#e0594b' }}>{errors.name}</span>}
                    </div>
                    <div className="field">
                      <label>{c.fAge}</label>
                      <input value={form.age} onChange={set('age')} placeholder={c.fAgePh}
                             style={errors.age ? { borderColor: '#e0594b' } : undefined} />
                      {errors.age && <span style={{ fontSize: 13, color: '#e0594b' }}>{errors.age}</span>}
                    </div>
                  </div>

                  {/* PHONE FIELD with country code picker */}
                  <div className="field">
                    <label>{c.fPhone}</label>
                    <div style={{
                      display: 'flex', border: '1.5px solid #d0e4f0', borderRadius: 10,
                      overflow: 'visible', background: '#fff',
                      ...(errors.phone ? { borderColor: '#e0594b' } : undefined),
                    }}>
                      <PhoneCodePicker value={phoneCode} onChange={setPhoneCode} lang={lang} />
                      <input
                        value={form.phone}
                        onChange={set('phone')}
                        placeholder="500 12 34 56"
                        style={{
                          flex: 1, border: 'none', outline: 'none',
                          padding: '0 14px', borderRadius: '0 10px 10px 0',
                          fontSize: 15, background: 'transparent',
                        }}
                      />
                    </div>
                    {errors.phone && <span style={{ fontSize: 13, color: '#e0594b' }}>{errors.phone}</span>}
                  </div>

                  <div className="field">
                    <label>{c.fEmail}</label>
                    <input value={form.email} onChange={set('email')} placeholder={c.fEmailPh}
                           style={errors.email ? { borderColor: '#e0594b' } : undefined} />
                    {errors.email && <span style={{ fontSize: 13, color: '#e0594b' }}>{errors.email}</span>}
                  </div>

                  <div className="grid grid-2" style={{ gap: 16 }}>
                    <div className="field">
                      <label>{c.fCountry}</label>
                      <select value={form.country} onChange={set('country')}>
                        {countries_select.map((cn) => <option key={cn}>{cn}</option>)}
                      </select>
                    </div>
                    <div className="field">
                      <label>{c.fProgram}</label>
                      <select value={form.program} onChange={set('program')}>
                        {programs.map((pg) => <option key={pg.id}>{pg.title}</option>)}
                      </select>
                    </div>
                  </div>

                  <div className="field">
                    <label>{c.fMessage}</label>
                    <textarea value={form.message} onChange={set('message')} rows={4} placeholder={c.fMessagePh} />
                  </div>

                  <Btn variant="dark" icon={<Arrow />}>{t.common.send}</Btn>
                  <p className="small" style={{ textAlign: 'center' }}>{t.common.privacy}</p>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}

function InfoIcon({ name }) {
  const paths = {
    phone: <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3-8.6A2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2Z" />,
    mail:  <><rect x="2" y="4" width="20" height="16" rx="2" /><path d="m22 7-10 6L2 7" /></>,
    pin:   <><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" /><circle cx="12" cy="10" r="3" /></>,
    insta: <><rect x="2" y="2" width="20" height="20" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" /></>,
  }
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      {paths[name]}
    </svg>
  )
}
