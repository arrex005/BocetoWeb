# Degree Startups - Sitio Web Completo

Plataforma web completa para conectar startups con inversores, construida con React, TypeScript y Tailwind CSS.

## 📋 Características

- ✅ 14 páginas completas totalmente funcionales
- ✅ Navegación responsive con menú móvil
- ✅ Formularios de contacto e inversión
- ✅ Sistema de routing con React Router
- ✅ Diseño moderno con Tailwind CSS
- ✅ Completamente en español

## 🏗️ Estructura del Proyecto

```
src/
├── app/
│   ├── components/        # Componentes reutilizables
│   │   ├── Header.tsx    # Navegación principal
│   │   ├── Footer.tsx    # Pie de página
│   │   └── Layout.tsx    # Layout general
│   ├── pages/            # Todas las páginas
│   │   ├── Home.tsx
│   │   ├── StartupApply.tsx
│   │   ├── StartupProcess.tsx
│   │   ├── StartupCriteria.tsx
│   │   ├── Investors.tsx
│   │   ├── PortfolioStartups.tsx
│   │   ├── PortfolioInvestment.tsx
│   │   ├── About.tsx
│   │   ├── Team.tsx
│   │   ├── Press.tsx
│   │   ├── Contact.tsx
│   │   ├── Terms.tsx
│   │   ├── Privacy.tsx
│   │   └── NotFound.tsx
│   ├── routes.tsx        # Configuración de rutas
│   └── App.tsx          # Componente principal
└── styles/              # Estilos globales
```

## 🚀 Instalación y Uso

### Requisitos previos
- Node.js 18+ 
- pnpm (recomendado) o npm

### Instalación

```bash
# Instalar dependencias
pnpm install
# o si usas npm
npm install
```

### Desarrollo

```bash
# Iniciar servidor de desarrollo
pnpm dev
# o
npm run dev
```

El sitio estará disponible en `http://localhost:5173`

### Producción

```bash
# Compilar para producción
pnpm build
# o
npm run build
```

Los archivos compilados estarán en la carpeta `dist/`

## 📄 Páginas Incluidas

1. **Inicio** - Página principal con hero y secciones destacadas
2. **Para Startups**
   - Aplicar - Formulario para aplicar tu startup
   - Proceso - Proceso de selección y aceleración
   - Criterios - Requisitos para aplicar
3. **Inversores** - Formulario para inversores interesados
4. **Portafolio**
   - Startups - Galería de startups del portafolio
   - Oportunidades - Oportunidades de inversión actuales
5. **Nosotros** - Información sobre la empresa
6. **Equipo** - Perfiles del equipo
7. **Prensa** - Notas de prensa y cobertura mediática
8. **Contacto** - Formulario de contacto completo
9. **Términos** - Términos y condiciones
10. **Privacidad** - Política de privacidad

## 🎨 Tecnologías Utilizadas

- **React 18.3** - Framework de UI
- **TypeScript** - Tipado estático
- **React Router 7** - Enrutamiento
- **Tailwind CSS 4** - Framework de estilos
- **Vite** - Build tool y dev server
- **Lucide React** - Iconos

## 📱 Características Responsive

- Menú de navegación adaptable a móvil
- Grids responsive en todas las páginas
- Formularios optimizados para móvil
- Imágenes y tipografía adaptativa

## 📝 Notas Importantes

- Los formularios actualmente muestran confirmaciones simuladas (no envían datos reales)
- Para integrar con un backend real, modifica las funciones `handleSubmit` en:
  - `src/app/pages/Contact.tsx`
  - `src/app/pages/Investors.tsx`
- Los emails están configurados como `info@degreestartups.com` - actualiza según necesites

## 🔧 Personalización

### Cambiar colores principales
Edita `src/styles/theme.css` para modificar la paleta de colores.

### Agregar nuevas páginas
1. Crea un nuevo archivo en `src/app/pages/`
2. Agrega la ruta en `src/app/routes.tsx`
3. Actualiza el Header/Footer si es necesario

### Modificar contenido
Todo el contenido está directamente en los componentes de las páginas para facilitar la edición.

## 📦 Despliegue

Este proyecto puede desplegarse en:
- Vercel
- Netlify
- GitHub Pages
- Cualquier hosting que soporte aplicaciones React/Vite

## 📧 Contacto

Para consultas: info@degreestartups.com

---

✨ **Proyecto completo y listo para usar** ✨
