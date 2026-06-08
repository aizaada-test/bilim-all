import { useEffect } from 'react'
import { useLanguage } from './i18n.jsx'

export const NAV = [
  { id: 'home' },
  { id: 'about' },
  { id: 'programs' },
  { id: 'contacts' },
  { id: 'faq' },
]

export function Btn({ variant = 'dark', size, href, onClick, children, icon }) {
  const cls = `btn btn-${variant}${size === 'sm' ? ' btn-sm' : ''}`
  const inner = <>{children}{icon}</>
  if (href) return <a className={cls} href={href} onClick={onClick}>{inner}</a>
  return <button className={cls} onClick={onClick}>{inner}</button>
}

export function Avatars({ n = 3 }) {
  const cols = ['#7cc3f2', '#f6b8a0', '#a8d8c0', '#c9b8f0', '#f3cf86']
  return (
    <div className="avatars">
      {Array.from({ length: n }).map((_, i) => (
        <span key={i} style={{ background: cols[i % cols.length] }} />
      ))}
    </div>
  )
}

export function ImgSlot({ id, w, h, radius = 20, shape = 'rounded', placeholder = '3D сүрөт коюңуз', style = {} }) {
  return <image-slot id={id} shape={shape} radius={String(radius)} placeholder={placeholder}
    style={{ width: w, height: h, borderRadius: radius + 'px', display: 'block', ...style }} />
}

export function Eyebrow({ children, center = true }) {
  return <p className="eyebrow" style={center ? null : { textAlign: 'left' }}>{children}</p>
}

export function useReveal() {
  useEffect(() => {
    const els = Array.from(document.querySelectorAll('.reveal:not(.in)'))
    if (!('IntersectionObserver' in window)) {
      els.forEach((e) => e.classList.add('in'))
      return
    }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target) }
      })
    }, { threshold: 0.1, rootMargin: '0px 0px -8% 0px' })
    els.forEach((e) => io.observe(e))
    const t = setTimeout(() => els.forEach((e) => e.classList.add('in')), 1400)
    return () => { io.disconnect(); clearTimeout(t) }
  })
}

export function Clouds() {
  return (
    <>
      <span className="cloud" style={{ width: 240, height: 90, top: '12%', left: '8%' }} />
      <span className="cloud" style={{ width: 180, height: 70, top: '30%', right: '12%' }} />
      <span className="cloud" style={{ width: 160, height: 60, top: '60%', left: '18%' }} />
    </>
  )
}

export function Arrow({ small }) {
  const s = small ? 16 : 18
  return (
    <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor"
         strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  )
}

export function ProgramCard({ p, go }) {
  const { t } = useLanguage()
  return (
    <div className="card" style={{ background: p.tint, borderColor: 'transparent' }}>
      <div style={{ display: 'flex', gap: 8, marginBottom: 16 }}>
        {p.tags.map((tag, i) =>
          <span key={i} className={'tag ' + (i === 0 ? 'tag-pop' : 'tag-online')}>{tag}</span>
        )}
      </div>
      <div style={{ fontSize: 34, marginBottom: 12 }}>{p.icon}</div>
      <h3 className="h3" style={{ marginBottom: 10 }}>{p.title}</h3>
      <p className="small" style={{ marginBottom: 18 }}>{p.desc}</p>
      <a href="#" onClick={(e) => { e.preventDefault(); go('contacts') }}
         style={{ fontWeight: 700, fontSize: 14.5, color: 'var(--blue-ink)', display: 'inline-flex', gap: 6, alignItems: 'center' }}>
        {t.common.bookConsult} <Arrow small />
      </a>
    </div>
  )
}
