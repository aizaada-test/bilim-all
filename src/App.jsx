import { useState, useEffect, useCallback } from 'react'
import { LanguageProvider, useLanguage } from './i18n.jsx'
import { Nav, Footer } from './shell.jsx'
import Home from './home.jsx'
import About from './about.jsx'
import { Programs, FAQ } from './programs.jsx'
import Contacts from './contacts.jsx'

const PAGES = { home: Home, about: About, programs: Programs, contacts: Contacts, faq: FAQ }

export default function App() {
  return (
    <LanguageProvider>
      <AppInner />
    </LanguageProvider>
  )
}

function AppInner() {
  const { t } = useLanguage()
  const [page, setPage] = useState(() => {
    const h = (location.hash || '').replace('#', '')
    return PAGES[h] ? h : 'home'
  })

  const go = useCallback((p) => {
    if (!PAGES[p]) p = 'home'
    setPage(p)
    if (location.hash !== '#' + p) history.pushState(null, '', '#' + p)
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [])

  useEffect(() => {
    const onPop = () => {
      const h = (location.hash || '').replace('#', '')
      setPage(PAGES[h] ? h : 'home')
      window.scrollTo({ top: 0, behavior: 'auto' })
    }
    window.addEventListener('popstate', onPop)
    return () => window.removeEventListener('popstate', onPop)
  }, [])

  useEffect(() => {
    document.title = 'Bilim All — ' + (t.nav[page] || '')
  }, [page, t])

  const Page = PAGES[page] || Home
  return (
    <>
      <Nav page={page} go={go} />
      <div key={page}>
        <Page go={go} />
      </div>
      <Footer go={go} />
    </>
  )
}
