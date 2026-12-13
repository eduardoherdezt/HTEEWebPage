'use client'

import Image from 'next/image'
import { ArrowUpRight, Mail } from 'lucide-react'
import { useLanguage } from './language'

export function AboutSection() {
  const { t } = useLanguage()
  return (
    <section id="sobre-mi" className="section about-section">
      <div className="site-container">
        <div className="section-label"><span>{t('01 / SOBRE MÍ')}</span><span className="code-float">{t('{ un poco de mí }')}</span></div>
        <div className="about-grid">
          <div className="portrait-wrap">
            <div className="portrait-frame"><Image src="/eduardo.png" alt={t('Retrato de Eduardo Hernández')} width={1299} height={1211} className="portrait" /></div>
            <div className="portrait-caption"><span>EDUARDO HERNÁNDEZ</span><span>{t('INGENIERO DE SOFTWARE')}</span></div>
            <div className="portrait-decoration" aria-hidden="true">EH<span>.</span></div>
          </div>
          <div className="about-copy">
            <div className="eyebrow">{t('MÁS ALLÁ DEL CÓDIGO')} <span className="short-line" /></div>
            <h2>{t('Tecnología con')} <span>{t('propósito.')}</span></h2>
            <p>{t('Soy Eduardo Hernández, ingeniero de software. Me gusta transformar ideas y desafíos en soluciones prácticas que ayuden a las personas y a los negocios.')}</p>
            <p>{t('Mi experiencia combina desarrollo web, móvil y de escritorio con soporte IT y formación en análisis SOC. Creo en la tecnología útil, clara y pensada para las personas.')}</p>
            <div className="about-skills"><span>{t('MI CAJA DE HERRAMIENTAS')}</span><div className="tag-row">{['Python', 'Java', 'PHP', 'JavaScript', 'React', 'Node.js', 'MySQL', 'Git'].map((skill) => <span className="tag" key={skill}>{skill}</span>)}</div></div>
            <div className="social-links">
              <a href="https://linkedin.com/in/eduardo-enrique-hernandez-tirado" target="_blank" rel="noopener noreferrer">LinkedIn <ArrowUpRight size={15} /></a>
              <a href="https://github.com/eduardoherdezt" target="_blank" rel="noopener noreferrer">GitHub <ArrowUpRight size={15} /></a>
              <a href="mailto:eduardoherdezt@gmail.com"><Mail size={15} /> Email</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
