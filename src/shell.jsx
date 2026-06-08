import { useState, useEffect } from 'react'
import { NAV, Btn } from './shared.jsx'
import { useLanguage } from './i18n.jsx'

const LANGS = [
  { code: 'ky', flag: '🇰🇬' },
  { code: 'ru', flag: '🇷🇺' },
  { code: 'en', flag: '🇺🇸' },
]

export function Nav({ page, go }) {
  const [open, setOpen] = useState(false)
  const { lang, setLang, t } = useLanguage()
  useEffect(() => { setOpen(false) }, [page])

  const Logo = (
    <a className="brand" href="#" onClick={(e) => { e.preventDefault(); go('home') }}>
      <span className="brand-mark">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor"
             strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M22 10 12 5 2 10l10 5 10-5Z" />
          <path d="M6 12v5c0 1 2.7 2.5 6 2.5s6-1.5 6-2.5v-5" />
        </svg>
      </span>
      Bilim All
    </a>
  )

  const LangSwitcher = (
    <div className="lang-switcher">
      {LANGS.map(({ code, flag }) => (
        <button key={code}
          className={'lang-btn' + (lang === code ? ' active' : '')}
          onClick={() => setLang(code)}
          title={code.toUpperCase()}
        >{flag}</button>
      ))}
    </div>
  )

  return (
    <div className="nav-wrap">
      <nav className="nav nav-inner">
        {Logo}
        <div className="nav-links">
          {NAV.map((n) => (
            <a key={n.id} href="#"
               className={'nav-link' + (page === n.id ? ' active' : '')}
               onClick={(e) => { e.preventDefault(); go(n.id) }}>
              {t.nav[n.id]}
            </a>
          ))}
        </div>
        {LangSwitcher}
        <div className="nav-cta">
          <Btn variant="dark" size="sm" onClick={() => go('contacts')}>{t.nav.cta}</Btn>
          <button className="btn btn-ghost btn-sm nav-toggle" aria-label="Меню" onClick={() => setOpen(true)}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
              <path d="M3 6h18M3 12h18M3 18h18" />
            </svg>
          </button>
        </div>
      </nav>

      <div className={'drawer' + (open ? ' open' : '')} onClick={() => setOpen(false)}>
        <div className="drawer-panel" onClick={(e) => e.stopPropagation()}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
            {LangSwitcher}
            <button className="btn btn-ghost btn-sm" onClick={() => setOpen(false)}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
                <path d="M18 6 6 18M6 6l12 12" />
              </svg>
            </button>
          </div>
          {NAV.map((n) => (
            <a key={n.id} href="#"
               className={'nav-link' + (page === n.id ? ' active' : '')}
               onClick={(e) => { e.preventDefault(); go(n.id) }}>
              {t.nav[n.id]}
            </a>
          ))}
          <Btn variant="dark" onClick={() => go('contacts')}>{t.nav.cta}</Btn>
        </div>
      </div>
    </div>
  )
}

export function Footer({ go }) {
  const { t } = useLanguage()
  const programs = t.data.programs

  return (
    <footer className="footer">
      <div className="container" style={{ paddingBlock: '72px 28px' }}>
        <div className="footer-grid">
          <div>
            <div className="brand" style={{ color: '#fff', marginBottom: 16 }}>
              <span className="brand-mark">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 10 12 5 2 10l10 5 10-5Z" /><path d="M6 12v5c0 1 2.7 2.5 6 2.5s6-1.5 6-2.5v-5" />
                </svg>
              </span>
              Bilim All
            </div>
            <p style={{ color: 'rgba(255,255,255,.6)', fontSize: 14.5, lineHeight: 1.7, maxWidth: 300, margin: 0 }}>
              {t.footer.brand}
            </p>
            <div style={{ display: 'flex', gap: 10, marginTop: 20 }}>
              {['Instagram', 'Telegram', 'WhatsApp'].map((s) => (
                <a key={s} href="#" onClick={(e) => e.preventDefault()} style={{
                  fontSize: 13, fontWeight: 600, padding: '8px 14px', borderRadius: 999,
                  border: '1px solid rgba(255,255,255,.18)', color: 'rgba(255,255,255,.8)' }}>{s}</a>
              ))}
            </div>
          </div>

          <div>
            <h4>{t.footer.colSrv}</h4>
            <ul>
              {programs.slice(0, 5).map((p) => (
                <li key={p.id}><a href="#" onClick={(e) => { e.preventDefault(); go('programs') }}>{p.title}</a></li>
              ))}
            </ul>
          </div>

          <div>
            <h4>{t.footer.colCo}</h4>
            <ul>
              <li><a href="#" onClick={(e) => { e.preventDefault(); go('about') }}>{t.footer.lAbout}</a></li>
              <li><a href="#" onClick={(e) => { e.preventDefault(); go('programs') }}>{t.footer.lPrograms}</a></li>
              <li><a href="#" onClick={(e) => { e.preventDefault(); go('faq') }}>{t.footer.lFaq}</a></li>
              <li><a href="#" onClick={(e) => { e.preventDefault(); go('contacts') }}>{t.footer.lContacts}</a></li>
            </ul>
          </div>

          <div>
            <h4>{t.footer.colCon}</h4>
            <ul>
              <li><a href="tel:+996501723232">+996 (501) 723232</a></li>
              <li><a href="mailto:bilimall.edu@gmail.com">bilimall.edu@gmail.com</a></li>
              <li style={{ color: 'rgba(255,255,255,.6)' }}>Исанова 105/3, Бишкек</li>
              <li style={{ color: 'rgba(255,255,255,.6)' }}>Дүй–Жума · 09:00–18:00</li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Bilim All. {t.footer.rights}</span>
          <span>{t.footer.city}</span>
        </div>
      </div>
    </footer>
  )
}
