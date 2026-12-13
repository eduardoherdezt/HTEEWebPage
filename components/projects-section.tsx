'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import { ArrowLeft, ArrowRight, ArrowUpRight, Image as ImageIcon, X } from 'lucide-react'
import { useLanguage, type TranslationKey } from './language'

type Media = { type: 'image' | 'video'; src: string; description: string } | null
type Project = { title: string; translatedTitle?: TranslationKey; type: TranslationKey; description: TranslationKey; tags: string[]; detail: TranslationKey; media: Media[] }

const projects: Project[] = [
  { title: 'SoftwareBarber', type: 'DESARROLLO WEB', description: 'Sistema de gestión para barberías, citas y clientes.', tags: ['PHP', 'MySQL', 'JavaScript'], detail: 'Una aplicación para gestionar citas, clientes y servicios de barbería.', media: [null, null, null] },
  { title: 'TCG Software', type: 'APLICACIÓN DE ESCRITORIO', description: 'Herramienta de punto de venta y control de inventario.', tags: ['Electron', 'JavaScript', 'CSS'], detail: 'Una aplicación de escritorio enfocada en el punto de venta y la gestión de inventario.', media: [null, null, null] },
  { title: 'Proyectos freelance', translatedTitle: 'Proyectos freelance', type: 'DESARROLLO A MEDIDA', description: 'Soluciones digitales creadas para distintas necesidades.', tags: ['Web', 'Móvil', 'Full Stack'], detail: 'Proyectos de desarrollo personalizados, adaptados a las necesidades de cada cliente.', media: [null, null, null] },
  { title: 'Sistema de tickets para soporte IT', translatedTitle: 'Sistema de tickets para soporte IT', type: 'SOPORTE IT', description: 'Sistema de tickets orientado al soporte IT.', tags: [], detail: 'Un sistema de tickets enfocado en soporte IT.', media: [null, null, null] },
]

export function ProjectsSection() {
  const { t } = useLanguage()
  const [selected, setSelected] = useState<(typeof projects)[number] | null>(null)
  const [image, setImage] = useState(0)
  const [carousel, setCarousel] = useState({ overflow: false, previous: false, next: false })
  const dialog = useRef<HTMLDialogElement>(null)
  const projectGrid = useRef<HTMLDivElement>(null)

  const updateCarousel = (grid: HTMLDivElement) => {
    const remaining = grid.scrollWidth - grid.clientWidth
    setCarousel({
      overflow: remaining > 1,
      previous: grid.scrollLeft > 1,
      next: grid.scrollLeft < remaining - 1,
    })
  }

  useEffect(() => {
    const grid = projectGrid.current
    if (!grid) return
    const observer = new ResizeObserver(() => updateCarousel(grid))
    const mutations = new MutationObserver(() => updateCarousel(grid))
    observer.observe(grid)
    mutations.observe(grid, { childList: true })
    return () => {
      observer.disconnect()
      mutations.disconnect()
    }
  }, [])

  const moveProjects = (direction: -1 | 1) => {
    const grid = projectGrid.current
    const card = grid?.querySelector<HTMLElement>('.project-card')
    if (!grid || !card) return
    const gap = Number.parseFloat(window.getComputedStyle(grid).columnGap) || 0
    grid.scrollBy({
      left: direction * (card.offsetWidth + gap),
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
    })
  }

  useEffect(() => {
    if (selected) dialog.current?.showModal()
  }, [selected])

  return (
    <section id="proyectos" className="section projects-section">
      <div className="site-container">
        <div className="section-label"><span>{t('03 / PROYECTOS')}</span><span className="code-float">{t('const ideas = realidad;')}</span></div>
        <div className="section-heading"><div><div className="eyebrow">{t('UNA SELECCIÓN DE MI TRABAJO')}</div><h2>{t('Ideas hechas')} <span>{t('realidad.')}</span></h2></div><p>{t('Una muestra de proyectos y soluciones en los que he puesto la tecnología al servicio de las personas.')}</p></div>
        <div id="project-carousel" ref={projectGrid} className="project-grid" role="region" aria-label={t('Proyectos')} onScroll={(event) => updateCarousel(event.currentTarget)}>
          {projects.map((project, index) => <button key={project.title} className="project-card" onClick={() => { setImage(0); setSelected(project) }}>
            <div className={`project-art project-art-${index + 1}`}><div className="project-art-grid" /><div className="project-symbol">{index === 0 ? 'S' : index === 1 ? 'T' : index === 3 ? 'IT' : '< />'}</div><span className="project-placeholder">{t('IMAGEN DEL PROYECTO · PRÓXIMAMENTE')}</span><span className="project-arrow"><ArrowUpRight size={19} /></span></div>
            <div className="project-content"><div className="project-type">{t(project.type)} <span>0{index + 1}</span></div><h3>{project.translatedTitle ? t(project.translatedTitle) : project.title}</h3><p>{t(project.description)}</p><div className="tag-row">{project.tags.map((tag) => <span className="tag" key={tag}>{tag === 'Móvil' ? t(tag) : tag}</span>)}</div><span className="card-link">{t('Ver proyecto')} <ArrowUpRight size={16} /></span></div>
          </button>)}
        </div>
        {carousel.overflow && <div className="project-carousel-controls">
          <span>{t('Más proyectos')}</span>
          <div className="slider-arrows">
            <button type="button" onClick={() => moveProjects(-1)} disabled={!carousel.previous} aria-controls="project-carousel" aria-label={t('Proyecto anterior')}><ArrowLeft size={17} /></button>
            <button type="button" onClick={() => moveProjects(1)} disabled={!carousel.next} aria-controls="project-carousel" aria-label={t('Proyecto siguiente')}><ArrowRight size={17} /></button>
          </div>
        </div>}
      </div>
      <dialog ref={dialog} className="portfolio-dialog project-dialog" onClose={() => setSelected(null)} onKeyDown={(event) => { if (event.key === 'Escape') { event.preventDefault(); event.currentTarget.close() } }} onClick={(event) => { if (event.target === event.currentTarget) event.currentTarget.close() }}>
        {selected && <div className="dialog-content"><button className="dialog-close" onClick={() => dialog.current?.close()} aria-label={t('Cerrar proyecto')}><X size={21} /></button><div className="eyebrow">{t(selected.type)}</div><h2>{selected.translatedTitle ? t(selected.translatedTitle) : selected.title}</h2><p>{t(selected.detail)}</p><div className="gallery-placeholder">{selected.media[image] ? (selected.media[image]?.type === 'video' ? <video className="gallery-media" src={selected.media[image]?.src} aria-label={selected.media[image]?.description} controls /> : <Image className="gallery-media" src={selected.media[image]!.src} alt={selected.media[image]!.description} width={800} height={500} unoptimized />) : <><ImageIcon size={32} /><span>{t('Imagen del proyecto')} {image + 1} · {t('Próximamente')}</span></>}<div className="gallery-controls"><button onClick={() => setImage((image + selected.media.length - 1) % selected.media.length)} aria-label={t('Imagen anterior')}><ArrowLeft size={18} /></button><span>{image + 1} / {selected.media.length}</span><button onClick={() => setImage((image + 1) % selected.media.length)} aria-label={t('Imagen siguiente')}><ArrowRight size={18} /></button></div></div><div className="tag-row">{selected.tags.map((tag) => <span className="tag" key={tag}>{tag === 'Móvil' ? t(tag) : tag}</span>)}</div></div>}
      </dialog>
    </section>
  )
}
