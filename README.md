# Website Congre

Una landing page moderna y cinematográfica para medios de comunicación de iglesia, construida con React, Vite y TailwindCSS.

![Preview](reference.png)

## 📋 Descripción

Este proyecto es una página web de una sola página (SPA) diseñada para mostrar mensajes, series y contenido multimedia de una iglesia. Presenta un diseño oscuro y minimalista con énfasis en el contenido visual, siguiendo las mejores prácticas de diseño moderno para medios eclesiásticos.

## ✨ Características

- **Diseño Dark Mode**: Tema oscuro moderno con alto contraste y estética cinematográfica
- **Hero Section**: Sección principal con imagen de fondo a pantalla completa y gradiente oscuro
- **Carrusel de Mensajes**: Navegación horizontal de mensajes recientes con tarjetas de video
- **Serie Actual**: Visualización de episodios de la serie en curso con diseño de dos columnas
- **Grid de Series Anteriores**: Cuadrícula de 3 columnas con efecto hover
- **Responsive**: Diseño completamente adaptable a diferentes tamaños de pantalla
- **Animaciones Suaves**: Transiciones y efectos hover para mejorar la experiencia del usuario

## 🛠️ Tecnologías

- **React 18.3.1**: Biblioteca de interfaz de usuario
- **Vite 6.0.5**: Herramienta de construcción y desarrollo rápido
- **TailwindCSS 3.4.17**: Framework de CSS utilitario
- **PostCSS**: Procesador de CSS
- **Autoprefixer**: Plugin de PostCSS para compatibilidad de navegadores

## 📁 Estructura del Proyecto

```
website_congre/
├── src/
│   ├── components/          # Componentes reutilizables
│   │   ├── Navbar.jsx       # Barra de navegación superior
│   │   ├── Footer.jsx       # Pie de página
│   │   ├── MessageCard.jsx  # Tarjeta de mensaje/video
│   │   ├── SeriesCard.jsx   # Tarjeta de serie
│   │   └── SectionHeader.jsx # Encabezado de sección
│   ├── sections/            # Secciones principales de la página
│   │   ├── HeroSection.jsx  # Sección hero principal
│   │   ├── RecentMessages.jsx # Carrusel de mensajes recientes
│   │   ├── CurrentSeries.jsx  # Serie actual con episodios
│   │   └── PreviousSeries.jsx # Grid de series anteriores
│   ├── App.jsx              # Componente principal de la aplicación
│   ├── main.jsx             # Punto de entrada de React
│   └── index.css            # Estilos globales y configuración de Tailwind
├── design.json              # Sistema de diseño y especificaciones
├── tailwind.config.js       # Configuración de TailwindCSS
├── vite.config.js           # Configuración de Vite
├── postcss.config.js        # Configuración de PostCSS
├── index.html               # HTML principal
└── package.json             # Dependencias y scripts
```

## 🎨 Sistema de Diseño

El proyecto sigue un sistema de diseño completo definido en `design.json`, que incluye:

### Paleta de Colores
- **Fondo Principal**: `#0E0E0E`
- **Superficie**: `#181818`
- **Texto Primario**: `#FFFFFF`
- **Texto Secundario**: `#CCCCCC`
- **Acento**: Teal/Cyan (`#00D2C6`)

### Tipografía
- **Hero Title**: 40px, Bold, -1 tracking
- **Section Title**: 28px, Semibold
- **Card Title**: 20px, Semibold
- **Body**: 16px, Regular
- **Small Label**: 14px, Medium, Uppercase

### Espaciado
- **Global Padding**: 24px
- **Section Spacing**: 56px
- **Component Spacing**: 20px

### Border Radius
- **Small**: 6px
- **Medium**: 12px
- **Large**: 20px

## 🚀 Instalación

1. **Clonar el repositorio** (o navegar al directorio del proyecto)

2. **Instalar dependencias**:
```bash
npm install
```

## 💻 Comandos Disponibles

### Modo Desarrollo
Inicia el servidor de desarrollo con hot-reload:
```bash
npm run dev
```
La aplicación estará disponible en `http://localhost:5173`

### Construir para Producción
Genera la versión optimizada para producción:
```bash
npm run build
```
Los archivos se generarán en la carpeta `dist/`

### Vista Previa de Producción
Previsualiza la versión de producción localmente:
```bash
npm run preview
```

## 🎯 Componentes Principales

### Navbar
Barra de navegación transparente sobre el hero con:
- Logo a la izquierda
- Enlaces de navegación centrados
- Perfil/configuración a la derecha

### HeroSection
Sección principal con:
- Imagen de fondo a pantalla completa
- Gradiente oscuro de superposición
- Etiqueta de "Latest Message"
- Título principal
- Descripción
- Etiquetas de metadata
- Botón de acción primario

### RecentMessages
Carrusel horizontal de mensajes con:
- Tarjetas con aspecto 16:9
- Miniaturas de video
- Icono de reproducción superpuesto
- Título y fecha

### CurrentSeries
Diseño de dos columnas con:
- Imagen de portada de la serie (izquierda)
- Lista vertical de episodios (derecha)
- Número de episodio, título y nombre del orador

### PreviousSeries
Grid de 3 columnas con:
- Tarjetas de series anteriores
- Imágenes con título superpuesto
- Efecto de zoom ligero al hover

## 🎭 Interacciones y Animaciones

- **Imágenes**: Fade-in suave
- **Tarjetas**: Escala 1.03 al hover
- **Botones**: Cambio de opacidad al hover
- **Carrusel**: Scroll con snap a tarjeta, indicadores de puntos

## 📱 Responsive Design

El diseño está optimizado para:
- **Desktop**: Layout completo con todas las características
- **Tablet**: Ajuste de grids y carruseles
- **Mobile**: Layout de una columna con navegación adaptada

## 🔧 Configuración de TailwindCSS

El proyecto utiliza una configuración personalizada de Tailwind que incluye:
- Colores personalizados del sistema de diseño
- Espaciado personalizado
- Border radius personalizado
- Tipografía personalizada

Ver `tailwind.config.js` para más detalles.

## 📄 Licencia

Este proyecto es privado y está destinado únicamente para uso interno.

## 👤 Autor

Juan Manuel Fierro

---

**Nota**: Este proyecto fue diseñado siguiendo las especificaciones del sistema de diseño definido en `design.json`, asegurando consistencia visual y una experiencia de usuario premium.
