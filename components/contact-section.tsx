'use client'

import { useState } from 'react'
import { ArrowUpRight, Mail, MapPin } from 'lucide-react'
import { useLanguage } from './language'

export function ContactSection() {
  const { t } = useLanguage()
  const [form, setForm] = useState({ nombre: '', email: '', telefono: '', asunto: '', mensaje: '' })
  const [opened, setOpened] = useState(false)

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const body = `${t('Nombre')}: ${form.nombre}\n${t('Correo')}: ${form.email}\n${t('Teléfono')}: ${form.telefono || t('No proporcionado')}\n\n${form.mensaje}`
    window.location.href = `mailto:eduardoherdezt@gmail.com?subject=${encodeURIComponent(form.asunto)}&body=${encodeURIComponent(body)}`
    setOpened(true)
  }

  return (
    <section id="contacto" className="section contact-section">
      <div className="site-container">
        <div className="section-label"><span>{t('04 / CONTACTO')}</span><span className="code-float">{t('// construyamos algo')}</span></div>
        <div className="contact-grid">
          <div className="contact-copy"><div className="eyebrow">{t('TU SIGUIENTE PROYECTO COMIENZA AQUÍ')}</div><h2>{t('¿Tienes una idea?')}<br /><span>{t('Hablemos.')}</span></h2><p>{t('Cuéntame qué tienes en mente. Juntos podemos encontrar la solución adecuada para tu proyecto.')}</p><a className="contact-email" href="mailto:eduardoherdezt@gmail.com"><span className="contact-icon"><Mail size={21} /></span><span><small>{t('ESCRÍBEME')}</small>eduardoherdezt@gmail.com</span><ArrowUpRight size={18} /></a><div className="contact-location"><MapPin size={17} /> Guaymas, Sonora, {t('México')}</div></div>
          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-heading"><div><span className="eyebrow">{t('CUÉNTAME MÁS')}</span><h3>{t('Envíame un mensaje')}</h3></div><ArrowUpRight size={20} /></div>
            <div className="form-row"><label>{t('Nombre')} *<input required value={form.nombre} onChange={(e) => setForm({ ...form, nombre: e.target.value })} placeholder={t('Tu nombre')} autoComplete="name" /></label><label>{t('Correo electrónico')} *<input required type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="tu@email.com" autoComplete="email" /></label></div>
            <div className="form-row"><label>{t('Teléfono')}<input type="tel" value={form.telefono} onChange={(e) => setForm({ ...form, telefono: e.target.value })} placeholder={t('Tu teléfono')} autoComplete="tel" /></label><label>{t('Asunto')} *<input required value={form.asunto} onChange={(e) => setForm({ ...form, asunto: e.target.value })} placeholder={t('¿En qué puedo ayudarte?')} /></label></div>
            <label>{t('Mensaje')} *<textarea required rows={4} value={form.mensaje} onChange={(e) => setForm({ ...form, mensaje: e.target.value })} placeholder={t('Cuéntame sobre tu proyecto...')} /></label>
            <button type="submit" className="button button-primary form-submit">{t('Preparar correo')} <ArrowUpRight size={17} /></button>
            <p className="form-note">{t('Se abrirá tu aplicación de correo para que puedas revisar y enviar el mensaje.')}</p>
            {opened && <p className="form-note" role="status">{t('Revisa tu aplicación de correo y envía el mensaje desde allí. Si no se abrió, escribe directamente a eduardoherdezt@gmail.com.')}</p>}
          </form>
        </div>
      </div>
    </section>
  )
}
