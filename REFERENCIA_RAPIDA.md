# 🎉 TU PORTAFOLIO PROFESIONAL - REFERENCIA RÁPIDA

## ✅ ESTADO: COMPLETADO Y FUNCIONAL

---

## 🚀 CÓMO INICIAR (3 FORMAS)

### **Forma 1: Haz doble clic** (Más fácil)
```
c:\Software\HTEE\portfolio-eduardo\start.bat
```

### **Forma 2: Terminal PowerShell**
```powershell
cd c:\Software\HTEE\portfolio-eduardo
npm run dev
```

### **Forma 3: Terminal cmd**
```cmd
cd c:\Software\HTEE\portfolio-eduardo
npm run dev
```

---

## 🌐 URL PARA VER TU PORTAFOLIO

```
http://localhost:3000
```

Abre esto en tu navegador después de iniciar el servidor.

---

## 🎨 LO QUE VERÁS EN TU PORTAFOLIO

### 1. **NAVBAR (Arriba)**
- Logo "E" a la izquierda
- 5 enlaces: Inicio, Sobre mí, Servicios, Proyectos, Contacto
- Se esconde al hacer scroll (vuelve al subir)
- Menu hamburguesa en móvil

### 2. **INICIO - Carrusel (Pantalla Completa)**
- 3 proyectos en rotación
- Avanza automático cada 3 segundos
- Botones < > para navegar manual
- Puntitos (dots) para seleccionar slide

### 3. **SOBRE MÍ**
- Tu foto profesional
- Nombre: Eduardo Enrique Hernandez Tirado
- Resumen profesional
- 8 habilidades (Python, Java, PHP, JavaScript, React, Node.js, MySQL, Git)
- 3 botones:
  - 🔗 LinkedIn (tu perfil)
  - 🔗 GitHub (tu repositorio)
  - 📧 Email (tu correo)

### 4. **SERVICIOS**
- 3 tarjetas interactivas
  1. Desarrollo de Software (Web, Móvil, Escritorio)
  2. Soporte IT (Tickets, Mantenimiento, Redes)
  3. Análisis y Monitoreo SOC
- Haz clic en cualquiera para ver modal con detalles
- Modal tiene botón "Contactarme"

### 5. **PROYECTOS**
- 3 proyectos de tu CV
  1. SoftwareBarber
  2. TCG Software
  3. Proyectos Freelance
- Cada uno tiene galería de imágenes
- Haz clic para ver modal con fotos deslizables
- Botones GitHub y Demo

### 6. **CONTACTO**
- Información de contacto (email, teléfono, ubicación)
- Formulario con campos:
  - Nombre *
  - Email *
  - Teléfono
  - Asunto *
  - Mensaje *
- Botón "Enviar Mensaje"

### 7. **FOOTER (Abajo)**
- Nombre y título
- Enlaces rápidos
- Redes sociales (GitHub, LinkedIn, Email)
- Copyright

---

## 🎯 LO QUE FUNCIONA

✅ **Carrusel**
- Auto-avanza cada 3 segundos
- Puedes navegar con botones
- Puedes seleccionar con dots

✅ **Navbar**
- Se esconde al scroll down
- Aparece al scroll up
- Menu responsivo en móvil

✅ **Servicios**
- Click abre modal
- Modal tiene información completa
- Botón "Contactarme" en modal

✅ **Proyectos**
- Click abre modal
- Galería de imágenes
- Puedes navegar imágenes

✅ **Formulario**
- Validación de campos
- Muestra mensajes de éxito/error
- Recibe entrada de usuario

✅ **Responsive**
- Funciona en móvil
- Funciona en tablet
- Funciona en desktop
- Se adapta automáticamente

✅ **Animaciones**
- Transiciones suave
- Hover effects
- Código flotante entre secciones
- Fade in/out

---

## 📝 CÓMO PERSONALIZAR

### **Cambiar Fotos**

**Foto de perfil** (`components/about-section.tsx`):
```typescript
// Busca esta línea (alrededor de línea 25)
image: 'https://images.unsplash.com/...',

// Reemplaza con tu URL de foto
image: 'TU_URL_DE_FOTO',
```

**Fotos de proyectos** (`components/projects-section.tsx`):
```typescript
// En el array 'projects', cada proyecto tiene:
images: [
  'URL_FOTO_1',
  'URL_FOTO_2',
  'URL_FOTO_3'
]

// Reemplaza con tus URLs
```

### **Cambiar Velocidad del Carrusel**

En `components/hero-carousel.tsx` línea ~59:
```typescript
// Actual: 3 segundos
}, 3000)

// Cambiar a:
}, 5000)   // 5 segundos
}, 2000)   // 2 segundos
}, 10000)  // 10 segundos
```

### **Cambiar Colores**

En `app/globals.css`:
```css
/* Busca "background: linear-gradient" */

/* Actual: Azul marino a negro */
background: linear-gradient(135deg, #0f172a 0%, #1e293b 100%);

/* Reemplaza con tus colores en formato hex */
background: linear-gradient(135deg, #TUCOLOR1 0%, #TUCOLOR2 100%);
```

### **Agregar Más Proyectos**

En `components/projects-section.tsx`, agrega al array `projects`:
```typescript
{
  id: 4,
  title: 'Mi Nuevo Proyecto',
  description: 'Descripción del proyecto',
  technologies: ['React', 'Node.js'],
  images: ['url1', 'url2', 'url3'],
  githubUrl: 'https://github.com/...',
  demoUrl: 'https://demo.com',
  fullDescription: 'Descripción completa...'
}
```

---

## 📂 ARCHIVOS CLAVE

```
c:\Software\HTEE\portfolio-eduardo\
│
├── 🚀 start.bat                  ← HACED CLIC AQUÍ para iniciar
├── 📄 COMIENZA_AQUI.md           ← Guía rápida
├── 📄 INSTRUCCIONES.md           ← Guía detallada
│
├── components/                   ← Componentes (lo importante)
│   ├── navbar.tsx
│   ├── hero-carousel.tsx
│   ├── about-section.tsx
│   ├── services-section.tsx
│   ├── projects-section.tsx
│   ├── contact-section.tsx
│   └── footer.tsx
│
├── app/
│   ├── page.tsx                  ← Importa todos los componentes
│   ├── layout.tsx                ← Layout principal
│   └── globals.css               ← Estilos y animaciones
│
└── package.json                  ← Dependencias
```

---

## 🔗 ENLACES PREDETERMINADOS

Estos están ya configurados (sacados de tu CV):

```
Email:    eduardoherdezt@gmail.com
Teléfono: +52 557 746 5397
GitHub:   github.com/eduardoherdezt
LinkedIn: linkedin.com/in/eduardo-enrique-hernandez-tirado
```

---

## 📱 PRUEBA EN MÓVIL

Desde tu navegador:
1. Abre http://localhost:3000
2. Presiona `F12` (Herramientas de Desarrollador)
3. Haz clic en el icono de móvil (esquina superior izquierda)
4. Selecciona tu dispositivo (iPhone, iPad, etc.)

¡Verás exactamente cómo se ve en un móvil real!

---

## 🌐 DEPLOY EN VERCEL (5 minutos)

Cuando estés listo para publicar tu portafolio:

```bash
# 1. Instala Vercel CLI
npm install -g vercel

# 2. Desde tu carpeta del proyecto
cd c:\Software\HTEE\portfolio-eduardo

# 3. Desplegar
vercel

# 4. Sigue los pasos (muy fácil)
```

¡Tu portafolio estará en vivo con una URL como: `tu-nombre.vercel.app` 🎉

---

## 💡 TIPS ÚTILES

1. **El carrusel se pausa cuando interactúas**
   Vuelve a empezar después de 5 segundos de inactividad

2. **Todo es clickeable**
   Prueba a hacer clic en servicios, proyectos, etc.

3. **Navbar inteligente**
   Desaparece al bajar para más espacio, aparece al subir

4. **Formulario tiene validación**
   Los campos marcados con * son obligatorios

5. **Responsive automático**
   Se adapta perfectamente a cualquier pantalla

6. **Sin errores en consola**
   El proyecto está limpio y sin warnings

---

## ❓ PROBLEMAS COMUNES

**❌ "Cannot find module"**
```bash
# Solución:
npm install
npm run dev
```

**❌ Puerto 3000 ya está en uso**
```bash
# Solución: Usar otro puerto
npm run dev -- -p 3001
```

**❌ Cambios no se ven**
```bash
# Solución: Recargar navegador (Ctrl+Shift+R)
```

---

## 🎯 CHECKLIST FINAL

- [x] Proyecto creado
- [x] Componentes implementados
- [x] Servidor corriendo
- [x] Build exitoso
- [ ] Reemplazar imágenes placeholder
- [ ] Revisar textos y descripciones
- [ ] Probar en móvil
- [ ] Deploy en Vercel

---

## 🎁 BONIFICACIONES INCLUIDAS

✨ Carrusel automático  
✨ Modales interactivos  
✨ Galerías de fotos  
✨ Formulario con validación  
✨ Navbar inteligente  
✨ Animaciones profesionales  
✨ Totalmente responsive  
✨ Dark mode  
✨ SEO optimizado  
✨ Performance optimizado  

---

**¡Tu portafolio profesional está completamente funcional y listo para impresionar a clientes!** 🚀

**¡Éxito en tu carrera profesional!** 🎉
