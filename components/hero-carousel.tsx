'use client'

import { useEffect, useState } from 'react'
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, Braces } from 'lucide-react'
import { useLanguage } from './language'

const slides = [
  { number: '01', category: 'DESARROLLO WEB', title: 'SoftwareBarber', description: 'Una solución para conectar negocios, clientes y tecnología.', tags: ['PHP', 'MySQL', 'JavaScript'] },
  { number: '02', category: 'APLICACIÓN DE ESCRITORIO', title: 'TCG Software', description: 'Herramientas para simplificar la gestión y el inventario.', tags: ['Electron', 'JavaScript', 'CSS'] },
  { number: '03', category: 'DESARROLLO A MEDIDA', title: 'Ideas en movimiento', description: 'Experiencias digitales creadas alrededor de cada proyecto.', tags: ['Web', 'Móvil', 'Software'] },
] as const

export function HeroCarousel() {
  const { t } = useLanguage()
  const [current, setCurrent] = useState(0)
  useEffect(() => {
    const timer = window.setTimeout(() => setCurrent((value) => (value + 1) % slides.length), 3000)
    return () => window.clearTimeout(timer)
  }, [current])

  const slide = slides[current]
  const select = (index: number) => {
    setCurrent((index + slides.length) % slides.length)
  }

  return (
    <section id="inicio" className="hero">
      <div className="hero-grid" aria-hidden="true" />
      <div className="site-container hero-inner">
        <div className="hero-copy">
          <div className="eyebrow"><span className="status-dot" /> {t('INGENIERÍA DE SOFTWARE & TECNOLOGÍA')}</div>
          <h1>{t('Ideas que se convierten en')} <span>{t('soluciones digitales.')}</span></h1>
          <p>{t('Hola, soy Eduardo. Desarrollo software y soluciones tecnológicas para hacer que tus ideas funcionen en el mundo real.')}</p>
          <div className="hero-actions">
            <a className="button button-primary" href="#proyectos">{t('Explorar proyectos')} <ArrowUpRight size={17} /></a>
            <a className="button button-outline" href="#contacto">{t('Hablemos')} <ArrowRight size={17} /></a>
          </div>
          <div className="hero-bottom"><span>{t('DESARROLLO')}</span><i /> <span>{t('SOPORTE IT')}</span><i /> <span>{t('SEGURIDAD')}</span></div>
        </div>

        <div className="hero-feature">
          <div className="feature-top"><span><span className="status-dot" /> {t('PROYECTO DESTACADO')}</span><span>{slide.number} / 03</span></div>
          <div className="feature-art" aria-hidden="true">
            <div className="feature-orbit orbit-one" /><div className="feature-orbit orbit-two" />
            <div className="feature-window">
              <div className="window-bar"><span /><span /><span /><small>proyecto_{slide.number}.dev</small></div>
              <div className="window-content"><div className="window-sidebar"><i /><i /><i /><i /></div><div className="window-main"><div className="window-heading" /><div className="window-subheading" /><div className="window-cards"><i /><i /><i /></div><div className="window-chart"><span /><span /><span /><span /><span /><span /><span /></div></div></div>
            </div>
            <div className="feature-icon"><Braces size={23} /></div>
          </div>
          <div className="feature-info">
            <div className="feature-category">{t(slide.category)}</div>
            <div className="feature-title-row"><h2>{slide.title === 'Ideas en movimiento' ? t(slide.title) : slide.title}</h2><a href="#proyectos" aria-label={t('Ver proyectos')}><ArrowUpRight size={21} /></a></div>
            <p>{t(slide.description)}</p>
            <div className="tag-row">{slide.tags.map((tag) => <span className="tag" key={tag}>{tag === 'Móvil' ? t(tag) : tag}</span>)}</div>
          </div>
          <div className="feature-controls">
            <div className="slider-dots">{slides.map((item, index) => <button key={item.number} className={index === current ? 'active' : ''} onClick={() => select(index)} aria-label={`${t('Ir al proyecto')} ${index + 1}`} aria-pressed={index === current} />)}</div>
            <div className="slider-arrows"><button onClick={() => select(current - 1)} aria-label={t('Proyecto anterior')}><ArrowLeft size={17} /></button><button onClick={() => select(current + 1)} aria-label={t('Proyecto siguiente')}><ArrowRight size={17} /></button></div>
          </div>
        </div>
      </div>
      <div className="site-container hero-scroll"><a href="#sobre-mi"><ArrowDown size={15} /> {t('DESCUBRE MÁS')}</a><span>{t('PORTAFOLIO / 2026')}</span></div>
    </section>
  )
}
