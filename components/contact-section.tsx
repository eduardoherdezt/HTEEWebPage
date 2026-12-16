'use client'

import { useState } from 'react'
import { ArrowUpRight, Mail, MapPin } from 'lucide-react'
import { useLanguage } from './language'

const initialForm = { nombre: '', email: '', telefono: '', asunto: '', mensaje: '' }

export function ContactSection() {
  const { t } = useLanguage()
  const [form, setForm] = useState(initialForm)
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle')

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (status === 'sending') return
    setStatus('sending')
    try {
      const response = await fetch('https://formspree.io/f/xdezdoge', {
        method: 'POST',
        headers: { 'Accept': 'application/json', 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: form.nombre, email: form.email, phone: form.telefono, subject: form.asunto, message: form.mensaje }),
      })
      if (!response.ok) throw new Error(`Formspree returned HTTP ${response.status}`)
      setForm(initialForm)
      setStatus('success')
    } catch (error) {
      console.error('Unable to submit the contact form:', error)
      setStatus('error')
    }
  }

  return (
    <section id="contacto" className="section contact-section">
      <div className="site-container">
        <div className="section-label"><span>{t('04 / CONTACTO')}</span><span className="code-float">{t('// construyamos algo')}</span></div>
        <div className="contact-grid">
          <div className="contact-copy"><div className="eyebrow">{t('TU SIGUIENTE PROYECTO COMIENZA AQUÍ')}</div><h2>{t('¿Tienes una idea?')}<br /><span>{t('Hablemos.')}</span></h2><p>{t('Cuéntame qué tienes en mente. Juntos podemos encontrar la solución adecuada para tu proyecto.')}</p><a className="contact-email" href="mailto:eduardoherdezt@gmail.com"><span className="contact-icon"><Mail size={21} /></span><span><small>{t('ESCRÍBEME')}</small>eduardoherdezt@gmail.com</span><ArrowUpRight size={18} /></a><div className="contact-location"><MapPin size={17} /> Guaymas, Sonora, {t('México')}</div></div>
          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-heading"><div><span className="eyebrow">{t('CUÉNTAME MÁS')}</span><h3>{t('Envíame un mensaje')}</h3></div><ArrowUpRight size={20} /></div>
            <fieldset disabled={status === 'sending'}>
            <div className="form-row"><label>{t('Nombre')} *<input required value={form.nombre} onChange={(e) => setForm({ ...form, nombre: e.target.value })} placeholder={t('Tu nombre')} autoComplete="name" /></label><label>{t('Correo electrónico')} *<input required type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="tu@email.com" autoComplete="email" /></label></div>
            <div className="form-row"><label>{t('Teléfono')}<input type="tel" value={form.telefono} onChange={(e) => setForm({ ...form, telefono: e.target.value })} placeholder={t('Tu teléfono')} autoComplete="tel" /></label><label>{t('Asunto')} *<input required value={form.asunto} onChange={(e) => setForm({ ...form, asunto: e.target.value })} placeholder={t('¿En qué puedo ayudarte?')} /></label></div>
            <label>{t('Mensaje')} *<textarea required rows={4} value={form.mensaje} onChange={(e) => setForm({ ...form, mensaje: e.target.value })} placeholder={t('Cuéntame sobre tu proyecto...')} /></label>
            <button type="submit" className="button button-primary form-submit">{t(status === 'sending' ? 'Enviando...' : 'Enviar mensaje')} <ArrowUpRight size={17} /></button>
            </fieldset>
            <p className="form-note">{t('Tu mensaje se enviará mediante Formspree.')}</p>
            {status === 'success' && <p className="form-note" role="status">{t('Mensaje enviado. Gracias por contactarme.')}</p>}
            {status === 'error' && <p className="form-note form-error" role="alert">{t('No se pudo enviar el mensaje. Inténtalo de nuevo o escribe a eduardoherdezt@gmail.com.')}</p>}
          </form>
        </div>
      </div>
    </section>
  )
}
