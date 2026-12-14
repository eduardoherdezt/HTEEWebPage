'use client'

import Image from 'next/image'
import Link from 'next/link'
import { ArrowDownToLine, ArrowLeft, ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react'
import { BsLinkedin, BsWhatsapp } from 'react-icons/bs'
import { useLanguage } from './language'
import styles from './digital-card.module.css'

export function DigitalCard() {
  const { language, setLanguage, t } = useLanguage()

  return (
    <main className={styles.page}>
      <div className={styles.shell}>
        <div className={styles.intro}>
          <span className={styles.eyebrow}><span className={styles.dot} /> {t('TARJETA DE PRESENTACIÓN DIGITAL')}</span>
          <span className={styles.introLine} />
          <span className={styles.index}>HTEE / 01</span>
        </div>

        <article className={styles.card}>
          <Link className={styles.back} href="/" aria-label={t('VOLVER AL PORTAFOLIO')}><ArrowLeft size={18} /></Link>
          <div className={styles.profile}>
            <div className={styles.profileTop}>
              <Image src="/logo-htee.png" alt="HTEE" width={925} height={430} className={styles.logo} />
              <span className={styles.code}>E.H. / DIGITAL</span>
            </div>
            <div className={styles.portraitWrap}>
              <div className={styles.portrait}>
                <Image src="/eduardo.png" alt={t('Retrato de Eduardo Hernández')} width={1299} height={1211} priority />
              </div>
              <span className={styles.portraitMark}>EH<span>.</span></span>
            </div>
            <div className={styles.identity}>
              <p className={styles.role}>{t('Ingeniero de software')}</p>
              <h1>Eduardo<br /><span>Hernández.</span></h1>
              <p className={styles.bio}>{t('Desarrollo soluciones digitales que convierten ideas en experiencias útiles.')}</p>
              <p className={styles.location}><MapPin size={15} /> Guaymas, Sonora, {t('México')}</p>
            </div>
          </div>

          <div className={styles.details}>
            <div className={styles.language} role="group" aria-label="Idioma / Language">
              <button type="button" lang="es" aria-pressed={language === 'es'} onClick={() => setLanguage('es')}>ES</button>
              <span aria-hidden="true">/</span>
              <button type="button" lang="en" aria-pressed={language === 'en'} onClick={() => setLanguage('en')}>EN</button>
            </div>
            <div>
              <div className={styles.detailsLabel}><span>01 / CONTACT</span><span className={styles.spark}>✳</span></div>
              <h2>{t('Hablemos de tu próximo proyecto.')}</h2>
              <p className={styles.description}>{t('Una buena idea comienza con una conversación.')}</p>
              <div className={styles.contactList}>
                <a href="tel:+525577465397" className={styles.contactRow}>
                  <span className={styles.icon}><Phone size={18} /></span>
                  <span className={styles.contactText}><small>{t('LLAMAR')}</small><strong>+52 557 746 5397</strong></span>
                  <ArrowUpRight size={17} className={styles.arrow} />
                </a>
                <a href="mailto:eduardoherdezt@gmail.com" className={styles.contactRow}>
                  <span className={styles.icon}><Mail size={18} /></span>
                  <span className={styles.contactText}><small>{t('CORREO')}</small><strong>eduardoherdezt@gmail.com</strong></span>
                  <ArrowUpRight size={17} className={styles.arrow} />
                </a>
              </div>
              <div className={styles.socialHeading}>{t('REDES')}</div>
              <div className={styles.socials}>
                <a href="https://linkedin.com/in/eduardo-enrique-hernandez-tirado" target="_blank" rel="noopener noreferrer"><BsLinkedin className={styles.socialIcon} aria-hidden="true" /> LinkedIn <ArrowUpRight className={styles.socialArrow} size={14} /></a>
                <a href="https://wa.me/525577465397" target="_blank" rel="noopener noreferrer"><BsWhatsapp className={styles.socialIcon} aria-hidden="true" /> WhatsApp <ArrowUpRight className={styles.socialArrow} size={14} /></a>
              </div>
            </div>
            <div className={styles.actions}>
              <a className={styles.save} href="/eduardo-hernandez.vcf" download><ArrowDownToLine size={18} /> {t('Guardar contacto')}</a>
              <a className={styles.portfolio} href="https://hteesoftware.com">{t('Portafolio completo en hteesoftware.com')} <ArrowUpRight size={16} /></a>
            </div>
          </div>
        </article>
        <footer className={styles.footer}><span>© EDUARDO HERNÁNDEZ</span><span>{t('HECHO PARA CONECTAR')} <span className={styles.footerDot}>●</span></span></footer>
      </div>
    </main>
  )
}
