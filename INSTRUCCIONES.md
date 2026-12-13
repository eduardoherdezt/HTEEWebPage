# 🚀 Portafolio Eduardo Hernandez

Portafolio profesional moderno construido con Next.js, React, TailwindCSS y Framer Motion.

## ✨ Características

- **Carrusel Hero** con autoplay (3 segundos) y navegación manual
- **Navbar** responsive que se esconde al scroll
- **Sección Sobre mí** con foto y enlaces a redes sociales
- **Servicios** con modales interactivos
  - Desarrollo de Software (Web, Móvil, Escritorio)
  - Soporte IT (Tickets, Mantenimiento, Redes)
  - Análisis y Monitoreo SOC
- **Galería de Proyectos** con imágenes y videos
- **Formulario de Contacto** funcional
- **Transiciones de código** animadas entre secciones
- **Colores azul marino y negro** con acentos en cyan
- **100% Responsive** y optimizado para todos los dispositivos
- **Dark mode** nativo

## 🛠️ Stack Tecnológico

```
Frontend:
├── Next.js 14+ (App Router)
├── React 18+
├── TypeScript
├── TailwindCSS
├── Framer Motion (animaciones)
├── Lucide React (iconos)
└── React Hook Form (formularios)
```

## 📦 Instalación

```bash
# Clonar o descargar el proyecto
cd portfolio-eduardo

# Instalar dependencias
npm install

# Iniciar servidor de desarrollo
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000) en tu navegador.

## 📱 Secciones

### 1. **Inicio (Hero)**
Carrusel de pantalla completa con tus proyectos principales. Auto-avanza cada 3 segundos.

### 2. **Sobre mí**
Presenta tu foto, resumen profesional, habilidades principales y enlaces a:
- LinkedIn
- GitHub
- Email de contacto

### 3. **Servicios**
Tres servicios principales con modales interactivos:
- Descripción detallada
- Especificaciones
- Información de precios

### 4. **Proyectos**
Galería de 3 proyectos con:
- Imágenes/videos (carousel dentro del modal)
- Descripción completa
- Tecnologías utilizadas
- Enlaces a GitHub y Demo

### 5. **Contacto**
Formulario con campos:
- Nombre *
- Email *
- Teléfono
- Asunto *
- Mensaje *

### 6. **Footer**
Enlaces rápidos, redes sociales y copyright.

## 🎨 Customización

### Cambiar fotos de proyectos
En `components/projects-section.tsx`, reemplaza las URLs en el array `projects`:

```typescript
images: [
  'https://tu-url-imagen-1.jpg',
  'https://tu-url-imagen-2.jpg',
  'https://tu-url-imagen-3.jpg',
]
```

### Cambiar información personal
En `components/about-section.tsx` y `components/footer.tsx`, actualiza:
- Nombre
- Email
- Teléfono
- URLs de redes sociales

### Cambiar colores
En `app/globals.css`, modifica los colores del gradiente:

```css
body {
  background: linear-gradient(135deg, #0f172a 0%, #1e293b 100%);
}
```

## 🚀 Deploy

### Vercel (Recomendado - Gratis)

1. Pushea tu código a GitHub
2. Ve a [vercel.com](https://vercel.com)
3. Importa tu repositorio
4. Haz clic en Deploy
5. ¡Listo! Tu sitio estará en vivo

```bash
# O desde terminal
npm install -g vercel
vercel
```

### Railway / Render

1. Conecta tu repositorio GitHub
2. Configura variables de entorno
3. Deploy automático

## 📧 Formulario de Contacto

El formulario está configurado para simulación local. Para producción, integra un servicio como:
- **Resend** (Recomendado para devs)
- **SendGrid**
- **Mailgun**
- **Formspree**

Instala Resend:
```bash
npm install resend
```

Y actualiza `components/contact-section.tsx` con tu API key.

## 🔧 Comandos Disponibles

```bash
# Desarrollo
npm run dev

# Build para producción
npm run build

# Ejecutar producción local
npm start

# Linting
npm run lint
```

## 📄 Estructura del Proyecto

```
portfolio-eduardo/
├── app/
│   ├── layout.tsx          # Layout principal
│   ├── page.tsx            # Página principal
│   ├── globals.css         # Estilos globales
│   └── favicon.ico
├── components/
│   ├── navbar.tsx          # Barra de navegación
│   ├── hero-carousel.tsx   # Carrusel principal
│   ├── about-section.tsx   # Sobre mí
│   ├── services-section.tsx # Servicios
│   ├── projects-section.tsx # Proyectos
│   ├── contact-section.tsx # Contacto
│   └── footer.tsx          # Pie de página
├── public/                 # Archivos estáticos
├── package.json
├── tailwind.config.ts      # Configuración de Tailwind
└── next.config.ts          # Configuración de Next.js
```

## 🎯 Próximos Pasos

1. ✅ Reemplaza las imágenes placeholder con tus fotos/videos reales
2. ✅ Actualiza toda la información personal
3. ✅ Integra un servicio de email (Resend)
4. ✅ Configura el dominio personalizado
5. ✅ Deploy en Vercel
6. ✅ Monitorea con Vercel Analytics

## 📞 Soporte

¿Problemas o dudas? Contacta a Eduardo:
- Email: eduardoherdezt@gmail.com
- Teléfono: +52 557 746 5397
- LinkedIn: linkedin.com/in/eduardo-enrique-hernandez-tirado
- GitHub: github.com/eduardoherdezt

## 📝 Licencia

Este proyecto es de uso personal. Siéntete libre de adaptarlo.

---

**Hecho con ❤️ usando Next.js, React y TailwindCSS**
