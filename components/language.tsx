'use client'

import { createContext, useContext, useEffect, useSyncExternalStore } from 'react'

type Language = 'es' | 'en'

const english = {
  'Inicio': 'Home', 'Sobre mí': 'About', 'Servicios': 'Services', 'Proyectos': 'Projects', 'Contacto': 'Contact',
  'Tarjeta digital': 'Digital card', 'VOLVER AL PORTAFOLIO': 'BACK TO PORTFOLIO',
  'Escanea mi tarjeta': 'Scan my card',
  'Código QR de la tarjeta digital': 'Digital business card QR code', 'Abrir tarjeta digital': 'Open digital card',
  'TARJETA DE PRESENTACIÓN DIGITAL': 'DIGITAL BUSINESS CARD',
  'Ingeniero de software': 'Software engineer',
  'Desarrollo soluciones digitales que convierten ideas en experiencias útiles.': 'I build digital solutions that turn ideas into useful experiences.',
  'Guardar contacto': 'Save contact', 'Hablemos de tu próximo proyecto.': 'Let’s talk about your next project.',
  'Una buena idea comienza con una conversación.': 'A great idea starts with a conversation.',
  'LLAMAR': 'CALL', 'CORREO': 'EMAIL', 'REDES': 'SOCIALS',
  'Portafolio completo en hteesoftware.com': 'Full portfolio at hteesoftware.com', 'HECHO PARA CONECTAR': 'MADE TO CONNECT',
  'Navegación principal': 'Main navigation', 'Abrir menú': 'Open menu', 'Cerrar menú': 'Close menu', 'Hablemos': 'Let’s talk',
  'INGENIERÍA DE SOFTWARE & TECNOLOGÍA': 'SOFTWARE ENGINEERING & TECHNOLOGY',
  'Ideas que se convierten en': 'Ideas that become', 'soluciones digitales.': 'digital solutions.',
  'Hola, soy Eduardo. Desarrollo software y soluciones tecnológicas para hacer que tus ideas funcionen en el mundo real.': 'Hi, I’m Eduardo. I develop software and technology solutions that bring your ideas to life.',
  'Explorar proyectos': 'Explore projects', 'DESARROLLO': 'DEVELOPMENT', 'SOPORTE IT': 'IT SUPPORT', 'SEGURIDAD': 'SECURITY',
  'PROYECTO DESTACADO': 'FEATURED PROJECT', 'DESARROLLO WEB': 'WEB DEVELOPMENT', 'APLICACIÓN DE ESCRITORIO': 'DESKTOP APPLICATION', 'DESARROLLO A MEDIDA': 'CUSTOM DEVELOPMENT',
  'Una solución para conectar negocios, clientes y tecnología.': 'A solution that connects businesses, customers, and technology.',
  'Herramientas para simplificar la gestión y el inventario.': 'Tools to simplify management and inventory.',
  'Ideas en movimiento': 'Ideas in motion', 'Experiencias digitales creadas alrededor de cada proyecto.': 'Digital experiences built around each project.',
  'Móvil': 'Mobile', 'Ver proyectos': 'View projects', 'Más proyectos': 'More projects', 'Ir al proyecto': 'Go to project', 'Proyecto anterior': 'Previous project', 'Proyecto siguiente': 'Next project', 'DESCUBRE MÁS': 'DISCOVER MORE', 'PORTAFOLIO / 2026': 'PORTFOLIO / 2026',
  '01 / SOBRE MÍ': '01 / ABOUT ME', '{ un poco de mí }': '{ about me }', 'Retrato de Eduardo Hernández': 'Portrait of Eduardo Hernández', 'INGENIERO DE SOFTWARE': 'SOFTWARE ENGINEER', 'MÁS ALLÁ DEL CÓDIGO': 'BEYOND THE CODE',
  'Tecnología con': 'Technology with', 'propósito.': 'purpose.',
  'Soy Eduardo Hernández, ingeniero de software. Me gusta transformar ideas y desafíos en soluciones prácticas que ayuden a las personas y a los negocios.': 'I’m Eduardo Hernández, a software engineer. I enjoy turning ideas and challenges into practical solutions that help people and businesses.',
  'Mi experiencia combina desarrollo web, móvil y de escritorio con soporte IT y formación en análisis SOC. Creo en la tecnología útil, clara y pensada para las personas.': 'My experience combines web, mobile, and desktop development with IT support and SOC analysis training. I believe in useful, clear, people-centered technology.',
  'MI CAJA DE HERRAMIENTAS': 'MY TOOLKIT',
  '02 / SERVICIOS': '02 / SERVICES', '< soluciones />': '< solutions />', 'LO QUE PUEDO HACER POR TI': 'HOW I CAN HELP', 'De la idea a la': 'From idea to', 'solución.': 'solution.',
  'Tecnología pensada para resolver necesidades reales y acompañar el crecimiento de tu proyecto.': 'Technology designed to solve real needs and support your project as it grows.',
  'Desarrollo de software': 'Software development', 'WEB · MÓVIL · ESCRITORIO': 'WEB · MOBILE · DESKTOP',
  'Soluciones digitales a medida, desde una idea inicial hasta una aplicación funcional.': 'Custom digital solutions, from an initial idea to a working application.',
  'Aplicaciones web y sitios a medida': 'Custom web applications and websites', 'Desarrollo de aplicaciones móviles y de escritorio': 'Mobile and desktop application development', 'Integración de APIs y bases de datos': 'API and database integration', 'Mantenimiento y evolución de software': 'Software maintenance and improvement',
  'Soporte IT': 'IT support', 'SOPORTE · EQUIPOS · REDES': 'SUPPORT · EQUIPMENT · NETWORKS',
  'Apoyo técnico para mantener tus equipos, sistemas y herramientas en funcionamiento.': 'Technical support to keep your equipment, systems, and tools running.',
  'Atención y seguimiento de tickets': 'Ticket handling and follow-up', 'Mantenimiento de equipos y sistemas': 'Equipment and systems maintenance', 'Configuración de redes y aplicaciones': 'Network and application setup', 'Diagnóstico de problemas de hardware y software': 'Hardware and software troubleshooting',
  'Análisis y monitoreo SOC': 'SOC analysis and monitoring', 'SEGURIDAD · MONITOREO': 'SECURITY · MONITORING',
  'Monitoreo y análisis de eventos para mejorar la visibilidad de tu entorno digital.': 'Event monitoring and analysis to improve visibility into your digital environment.',
  'Análisis de registros y eventos de seguridad': 'Security log and event analysis', 'Monitoreo y clasificación de alertas': 'Alert monitoring and triage', 'Investigación inicial de amenazas': 'Initial threat investigation', 'Apoyo en la visibilidad de activos': 'Asset visibility support',
  'Conocer servicio': 'Explore service', 'Cerrar detalles': 'Close details', 'Precios a consultar según las necesidades de tu proyecto.': 'Pricing is available upon request based on your project’s needs.', 'Solicitar información': 'Request information',
  '03 / PROYECTOS': '03 / PROJECTS', 'const ideas = realidad;': 'const ideas = reality;', 'UNA SELECCIÓN DE MI TRABAJO': 'A SELECTION OF MY WORK', 'Ideas hechas': 'Ideas brought to', 'realidad.': 'life.',
  'Una muestra de proyectos y soluciones en los que he puesto la tecnología al servicio de las personas.': 'A selection of projects and solutions where I’ve put technology to work for people.',
  'Sistema de gestión para barberías, citas y clientes.': 'A management system for barbershops, appointments, and clients.',
  'Una aplicación para gestionar citas, clientes y servicios de barbería.': 'An application for managing barbershop appointments, clients, and services.',
  'Herramienta de punto de venta y control de inventario.': 'A point-of-sale and inventory management tool.',
  'Una aplicación de escritorio enfocada en el punto de venta y la gestión de inventario.': 'A desktop application focused on point-of-sale and inventory management.',
  'Proyectos freelance': 'Freelance projects', 'Soluciones digitales creadas para distintas necesidades.': 'Digital solutions built for different needs.',
  'Proyectos de desarrollo personalizados, adaptados a las necesidades de cada cliente.': 'Custom development projects tailored to each client’s needs.',
  'Sistema de tickets para soporte IT': 'IT support ticketing system',
  'Sistema de tickets orientado al soporte IT.': 'A ticketing system for IT support.',
  'Un sistema de tickets enfocado en soporte IT.': 'A ticketing system focused on IT support.',
  'IMAGEN DEL PROYECTO · PRÓXIMAMENTE': 'PROJECT IMAGE · COMING SOON', 'Ver proyecto': 'View project', 'Cerrar proyecto': 'Close project', 'Imagen del proyecto': 'Project image', 'Próximamente': 'Coming soon', 'Imagen anterior': 'Previous image', 'Imagen siguiente': 'Next image',
  '04 / CONTACTO': '04 / CONTACT', '// construyamos algo': '// let’s build something', 'TU SIGUIENTE PROYECTO COMIENZA AQUÍ': 'YOUR NEXT PROJECT STARTS HERE',
  '¿Tienes una idea?': 'Have an idea?', 'Hablemos.': 'Let’s talk.',
  'Cuéntame qué tienes en mente. Juntos podemos encontrar la solución adecuada para tu proyecto.': 'Tell me what you have in mind. Together we can find the right solution for your project.',
  'ESCRÍBEME': 'EMAIL ME', 'México': 'Mexico', 'CUÉNTAME MÁS': 'TELL ME MORE', 'Envíame un mensaje': 'Send me a message',
  'Nombre': 'Name', 'Correo electrónico': 'Email address', 'Teléfono': 'Phone', 'Asunto': 'Subject', 'Mensaje': 'Message',
  'Tu nombre': 'Your name', 'Tu teléfono': 'Your phone', '¿En qué puedo ayudarte?': 'How can I help?', 'Cuéntame sobre tu proyecto...': 'Tell me about your project...', 'Preparar correo': 'Prepare email',
  'Se abrirá tu aplicación de correo para que puedas revisar y enviar el mensaje.': 'Your email app will open so you can review and send the message.',
  'Revisa tu aplicación de correo y envía el mensaje desde allí. Si no se abrió, escribe directamente a eduardoherdezt@gmail.com.': 'Check your email app and send your message from there. If it did not open, email eduardoherdezt@gmail.com directly.',
  'Correo': 'Email', 'No proporcionado': 'Not provided',
  'Diseño, tecnología y soluciones con propósito.': 'Design, technology, and solutions with purpose.', 'VOLVER ARRIBA': 'BACK TO TOP', 'HECHO CON ATENCIÓN AL DETALLE': 'MADE WITH ATTENTION TO DETAIL',
} as const

export type TranslationKey = keyof typeof english
type LanguageContextValue = { language: Language; setLanguage: (language: Language) => void; t: (key: TranslationKey) => string }
const LanguageContext = createContext<LanguageContextValue | null>(null)

let fallbackLanguage: Language | null = null
let detectedLanguage: Language = 'es'
let storageUnavailable = false

function getManualLanguage(): Language | null {
  if (!storageUnavailable) {
    try {
      const saved = window.localStorage.getItem('portfolio-language')
      return saved === 'es' || saved === 'en' ? saved : null
    } catch (error) {
      storageUnavailable = true
      console.error('Unable to read the saved language preference:', error)
    }
  }
  return fallbackLanguage
}

function getLanguage(): Language {
  return getManualLanguage() ?? detectedLanguage
}

function subscribeLanguage(callback: () => void) {
  window.addEventListener('storage', callback)
  window.addEventListener('portfolio-language-change', callback)
  return () => {
    window.removeEventListener('storage', callback)
    window.removeEventListener('portfolio-language-change', callback)
  }
}

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const language = useSyncExternalStore<Language>(subscribeLanguage, getLanguage, () => 'es')

  useEffect(() => {
    document.documentElement.lang = language
    document.title = language === 'es' ? 'Eduardo Hernandez - Ingeniero de Software' : 'Eduardo Hernandez - Software Engineer'
  }, [language])

  useEffect(() => {
    if (getManualLanguage()) return

    const preferred = (navigator.languages?.[0] ?? navigator.language ?? 'es').toLowerCase()
    detectedLanguage = preferred.startsWith('es') ? 'es' : 'en'
    window.dispatchEvent(new Event('portfolio-language-change'))
  }, [])

  const changeLanguage = (next: Language) => {
    fallbackLanguage = next
    if (!storageUnavailable) {
      try {
        window.localStorage.setItem('portfolio-language', next)
      } catch (error) {
        storageUnavailable = true
        console.error('Unable to save the language preference:', error)
      }
    }
    window.dispatchEvent(new Event('portfolio-language-change'))
  }

  return <LanguageContext.Provider value={{ language, setLanguage: changeLanguage, t: (key) => language === 'en' ? english[key] : key }}>{children}</LanguageContext.Provider>
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (!context) throw new Error('useLanguage must be used within LanguageProvider')
  return context
}
