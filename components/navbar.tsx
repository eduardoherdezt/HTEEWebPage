'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { useLanguage } from './language'

const links = [
  { href: '#inicio', label: 'Inicio' },
  { href: '#sobre-mi', label: 'Sobre mí' },
  { href: '#servicios', label: 'Servicios' },
  { href: '#proyectos', label: 'Proyectos' },
  { href: '/tarjeta', label: 'Tarjeta digital' },
] as const

export function Navbar() {
  const { language, setLanguage, t } = useLanguage()
  const [hidden, setHidden] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    let previous = window.scrollY
    const onScroll = () => {
      const current = window.scrollY
      setHidden(current > previous && current > 100)
      previous = current
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`navbar ${hidden && !open ? 'navbar-hidden' : ''}`}>
      <nav className="site-container nav-inner" aria-label={t('Navegación principal')}>
        <a href="#inicio" className="brand" onClick={() => setOpen(false)}><Image className="brand-logo" src="/logo-htee.png" alt="HTEE" width={925} height={430} priority /></a>
        <div className="nav-links">{links.map((link) => <a key={link.href} href={link.href}>{t(link.label)}</a>)}</div>
        <div className="nav-actions">
          <div className="language-switch" role="group" aria-label="Idioma / Language">
            <button type="button" lang="es" aria-pressed={language === 'es'} onClick={() => setLanguage('es')}>ES</button>
            <span aria-hidden="true">/</span>
            <button type="button" lang="en" aria-pressed={language === 'en'} onClick={() => setLanguage('en')}>EN</button>
          </div>
          <a href="#contacto" className="nav-contact">{t('Hablemos')} <ArrowUpRight size={16} /></a>
          <button className="menu-toggle" onClick={() => setOpen(!open)} aria-label={t(open ? 'Cerrar menú' : 'Abrir menú')} aria-expanded={open} aria-controls="mobile-menu">{open ? <X size={23} /> : <Menu size={23} />}</button>
        </div>
      </nav>
      {open && <div id="mobile-menu" className="mobile-menu">{[...links, { href: '#contacto', label: 'Contacto' as const }].map((link) => <a key={link.href} href={link.href} onClick={() => setOpen(false)}>{t(link.label)}<ArrowUpRight size={16} /></a>)}</div>}
    </header>
  )
}
