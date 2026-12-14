'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight, Menu, QrCode, X } from 'lucide-react'
import { QRCodeSVG } from 'qrcode.react'
import { useLanguage } from './language'

const cardUrl = 'https://hteesoftware.com/tarjeta.html'

const links = [
  { href: '#inicio', label: 'Inicio' },
  { href: '#sobre-mi', label: 'Sobre mí' },
  { href: '#servicios', label: 'Servicios' },
  { href: '#proyectos', label: 'Proyectos' },
] as const

export function Navbar() {
  const { language, setLanguage, t } = useLanguage()
  const [hidden, setHidden] = useState(false)
  const [open, setOpen] = useState(false)
  const qrDialog = useRef<HTMLDialogElement>(null)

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
        <div className="nav-links">{links.map((link) => <a key={link.href} href={link.href}>{t(link.label)}</a>)}<button type="button" className="nav-qr" onClick={() => qrDialog.current?.showModal()}><QrCode size={16} /> {t('Tarjeta digital')}</button></div>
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
      {open && <div id="mobile-menu" className="mobile-menu">{[...links, { href: '#contacto', label: 'Contacto' as const }].map((link) => <a key={link.href} href={link.href} onClick={() => setOpen(false)}>{t(link.label)}<ArrowUpRight size={16} /></a>)}<button type="button" onClick={() => qrDialog.current?.showModal()}>{t('Tarjeta digital')}<QrCode size={17} /></button></div>}
      <dialog ref={qrDialog} className="portfolio-dialog qr-dialog" aria-labelledby="qr-title" onKeyDown={(event) => { if (event.key === 'Escape') { event.preventDefault(); event.currentTarget.close() } }} onClick={(event) => { if (event.target === event.currentTarget) event.currentTarget.close() }}>
        <div className="dialog-content qr-content">
          <button type="button" className="dialog-close" onClick={() => qrDialog.current?.close()} aria-label={t('Cerrar detalles')}><X size={21} /></button>
          <div className="eyebrow">{t('TARJETA DE PRESENTACIÓN DIGITAL')}</div>
          <h2 id="qr-title">{t('Escanea mi tarjeta')}</h2>
          <QRCodeSVG className="qr-code" value={cardUrl} size={240} marginSize={4} title={t('Código QR de la tarjeta digital')} />
          <Link className="button button-outline" href="/tarjeta" onClick={() => qrDialog.current?.close()}>{t('Abrir tarjeta digital')} <ArrowUpRight size={16} /></Link>
        </div>
      </dialog>
    </header>
  )
}
