'use client'

import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, Code2, MonitorCog, ShieldCheck, X } from 'lucide-react'
import { useLanguage } from './language'

const services = [
  { title: 'Desarrollo de software', subtitle: 'WEB · MÓVIL · ESCRITORIO', icon: Code2, description: 'Soluciones digitales a medida, desde una idea inicial hasta una aplicación funcional.', details: ['Aplicaciones web y sitios a medida', 'Desarrollo de aplicaciones móviles y de escritorio', 'Integración de APIs y bases de datos', 'Mantenimiento y evolución de software'] },
  { title: 'Soporte IT', subtitle: 'SOPORTE · EQUIPOS · REDES', icon: MonitorCog, description: 'Apoyo técnico para mantener tus equipos, sistemas y herramientas en funcionamiento.', details: ['Atención y seguimiento de tickets', 'Mantenimiento de equipos y sistemas', 'Configuración de redes y aplicaciones', 'Diagnóstico de problemas de hardware y software'] },
  { title: 'Análisis y monitoreo SOC', subtitle: 'SEGURIDAD · MONITOREO', icon: ShieldCheck, description: 'Monitoreo y análisis de eventos para mejorar la visibilidad de tu entorno digital.', details: ['Análisis de registros y eventos de seguridad', 'Monitoreo y clasificación de alertas', 'Investigación inicial de amenazas', 'Apoyo en la visibilidad de activos'] },
] as const

export function ServicesSection() {
  const { t } = useLanguage()
  const [selected, setSelected] = useState<(typeof services)[number] | null>(null)
  const dialog = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    if (selected) dialog.current?.showModal()
  }, [selected])

  return (
    <section id="servicios" className="section services-section">
      <div className="site-container">
        <div className="section-label"><span>{t('02 / SERVICIOS')}</span><span className="code-float">{t('< soluciones />')}</span></div>
        <div className="section-heading"><div><div className="eyebrow">{t('LO QUE PUEDO HACER POR TI')}</div><h2>{t('De la idea a la')} <span>{t('solución.')}</span></h2></div><p>{t('Tecnología pensada para resolver necesidades reales y acompañar el crecimiento de tu proyecto.')}</p></div>
        <div className="service-grid">
          {services.map((service, index) => {
            const Icon = service.icon
            return <button className="service-card" key={service.title} onClick={() => setSelected(service)}><div className="service-card-top"><span className="service-icon"><Icon size={25} /></span><span className="card-number">0{index + 1}</span></div><div className="service-subtitle">{t(service.subtitle)}</div><h3>{t(service.title)}</h3><p>{t(service.description)}</p><span className="card-link">{t('Conocer servicio')} <ArrowUpRight size={17} /></span></button>
          })}
        </div>
      </div>
      <dialog ref={dialog} className="portfolio-dialog" onClose={() => setSelected(null)} onKeyDown={(event) => { if (event.key === 'Escape') { event.preventDefault(); event.currentTarget.close() } }} onClick={(event) => { if (event.target === event.currentTarget) event.currentTarget.close() }}>
        {selected && <div className="dialog-content"><button className="dialog-close" onClick={() => dialog.current?.close()} aria-label={t('Cerrar detalles')}><X size={21} /></button><div className="eyebrow">{t(selected.subtitle)}</div><h2>{t(selected.title)}</h2><p>{t(selected.description)}</p><ul>{selected.details.map((detail) => <li key={detail}>{t(detail)}</li>)}</ul><p className="dialog-note">{t('Precios a consultar según las necesidades de tu proyecto.')}</p><a className="button button-primary" href="#contacto" onClick={() => dialog.current?.close()}>{t('Solicitar información')} <ArrowUpRight size={17} /></a></div>}
      </dialog>
    </section>
  )
}
