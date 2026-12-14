'use client'

import { ArrowUpRight } from 'lucide-react'
import Image from 'next/image'
import { useLanguage } from './language'

export function Footer() {
  const { t } = useLanguage()
  return <footer className="footer"><div className="site-container footer-inner"><a href="#inicio" className="brand"><Image className="brand-logo" src="/logo-htee.png" alt="HTEE" width={925} height={430} /></a><p>{t('Diseño, tecnología y soluciones con propósito.')}</p><a href="#inicio" className="footer-top">{t('VOLVER ARRIBA')} <ArrowUpRight size={15} /></a></div><div className="site-container footer-bottom">© Eduardo Hernández <span>{t('HECHO CON ATENCIÓN AL DETALLE')}</span></div></footer>
}
