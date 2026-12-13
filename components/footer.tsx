'use client'

import { ArrowUpRight } from 'lucide-react'
import { useLanguage } from './language'

export function Footer() {
  const { t } = useLanguage()
  return <footer className="footer"><div className="site-container footer-inner"><a href="#inicio" className="brand"><span className="brand-mark">H<span>.</span></span><span className="brand-name">EDUARDO<br /><small>HERNÁNDEZ</small></span></a><p>{t('Diseño, tecnología y soluciones con propósito.')}</p><a href="#inicio" className="footer-top">{t('VOLVER ARRIBA')} <ArrowUpRight size={15} /></a></div><div className="site-container footer-bottom">© Eduardo Hernández <span>{t('HECHO CON ATENCIÓN AL DETALLE')}</span></div></footer>
}
