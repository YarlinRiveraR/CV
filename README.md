# Portafolio Profesional - Yarlin Anyelis Rivera Rondón

## 📋 Descripción

Este es un portafolio web profesional, minimalista y responsive creado con **HTML5 semántico**, **CSS3 modular** y **JavaScript puro**, sin dependencias externas.

El portafolio incluye:
- Navegación responsiva con menú móvil
- Sección hero con información profesional
- Sección "Sobre Mí" con estadísticas
- Catálogo de habilidades técnicas y blandas
- Galería de proyectos destacados
- Sección de contacto con enlaces a redes sociales
- Diseño completamente responsive
- Animaciones suaves y transiciones
- Optimización de rendimiento

---

## 🗂️ Estructura de Archivos

```
portafolio/
├── index.html          # Archivo HTML principal (semántico)
├── styles.css          # Estilos CSS (modular y organizado)
├── script.js           # Funcionalidades JavaScript
├── profile.jpg         # Fotografía profesional
└── README.md           # Este archivo
```

---

## 🚀 Cómo Usar

### Opción 1: Abrir localmente
1. Descarga todos los archivos en una carpeta
2. Abre `index.html` en tu navegador web
3. ¡Listo! El portafolio estará funcionando

### Opción 2: Servir con un servidor local (recomendado)

**Con Python 3:**
```bash
python -m http.server 8000
```
Luego abre `http://localhost:8000` en tu navegador.

**Con Node.js (http-server):**
```bash
npx http-server
```

**Con Live Server (VS Code):**
1. Instala la extensión "Live Server"
2. Haz clic derecho en `index.html`
3. Selecciona "Open with Live Server"

---

## 🎨 Personalización

### Cambiar Colores
Abre `styles.css` y modifica las variables CSS en la sección `:root`:

```css
:root {
    --primary-color: #2563eb;      /* Color principal */
    --accent-color: #0ea5e9;       /* Color de acento */
    --text-primary: #1e293b;       /* Color de texto */
    --bg-primary: #ffffff;         /* Color de fondo */
    /* ... más variables */
}
```

### Cambiar Contenido
Edita `index.html` para actualizar:
- Nombre y descripción personal
- Habilidades técnicas y blandas
- Proyectos y descripciones
- Enlaces de contacto y redes sociales

### Cambiar Fotografía
Reemplaza `profile.jpg` con tu fotografía y asegúrate de que el nombre sea el mismo, o actualiza la referencia en `index.html`:

```html
<img src="tu-foto.jpg" alt="Yarlin Anyelis Rivera Rondón" class="profile-img">
```

---

## 📱 Características Responsivas

El portafolio se adapta perfectamente a:
- 📱 Dispositivos móviles (320px+)
- 📱 Tablets (768px+)
- 💻 Laptops (1024px+)
- 🖥️ Pantallas grandes (1920px+)

---

## ♿ Accesibilidad

- ✅ HTML semántico
- ✅ Contraste de colores adecuado
- ✅ Navegación por teclado
- ✅ Focus visible en elementos interactivos
- ✅ Respeta preferencias de movimiento reducido

---

## ⚡ Optimización de Rendimiento

- ✅ CSS minificado y organizado
- ✅ JavaScript sin librerías externas
- ✅ Imágenes optimizadas
- ✅ Lazy loading de imágenes
- ✅ Animaciones GPU-aceleradas

---

## 🔧 Funcionalidades JavaScript

### Menú Móvil
- Toggle automático en pantallas pequeñas
- Cierre al hacer clic en un enlace
- Cierre al hacer clic fuera del menú

### Navegación Suave
- Scroll suave al hacer clic en enlaces de navegación
- Compensación por altura de navbar sticky

### Animaciones al Scroll
- Elementos se animan al entrar en viewport
- Observador de intersección para mejor rendimiento

### Indicador de Navegación Activa
- Resalta el enlace correspondiente a la sección visible

### Parallax Suave
- Efecto parallax ligero en la sección hero

---

## 🌐 Despliegue

### GitHub Pages
1. Crea un repositorio en GitHub
2. Sube los archivos
3. Ve a Settings → Pages
4. Selecciona "Deploy from a branch"
5. Elige la rama `main` y carpeta `/root`
6. ¡Tu portafolio estará en línea!

### Netlify
1. Arrastra la carpeta a [netlify.com](https://netlify.com)
2. ¡Listo! Tu sitio estará en línea en segundos

### Vercel
1. Sube el código a GitHub
2. Conecta tu repositorio en [vercel.com](https://vercel.com)
3. ¡Vercel desplegará automáticamente!

### Servidor Propio
Copia los archivos a tu servidor web (Apache, Nginx, etc.) y sirve como contenido estático.

---

## 📧 Contacto

**Email:** yarlinanyelisrr@ufps.edu.co  
**LinkedIn:** [linkedin.com/in/yarlin-rivera/](https://www.linkedin.com/in/yarlin-rivera/)  
**GitHub:** [github.com/YarlinRiveraR/](https://github.com/YarlinRiveraR/)

---

## 📄 Licencia

Este portafolio es de uso personal. Siéntete libre de modificarlo y personalizarlo según tus necesidades.

---

## 🎯 Próximos Pasos

Considera agregar:
- [ ] Blog o sección de artículos
- [ ] Formulario de contacto funcional (con backend)
- [ ] Galería de imágenes de proyectos
- [ ] Sección de testimonios
- [ ] Sistema de temas (dark/light mode)
- [ ] Integración con CMS
- [ ] Análisis de visitantes

---

**Creado con ❤️ por Manus**  
*Versión 1.0.0 - 2024*
