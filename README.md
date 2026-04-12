# Portafolio Académico de Autoeficacia

Sitio estático desarrollado con Astro y Tailwind CSS para presentar un portafolio digital académico tipo blog. El proyecto organiza el contenido en torno a cuatro ejes: definición del proyecto, investigación, desarrollo del contenido e inteligencia artificial aplicada al contexto universitario.

## Características

- AstroJS con arquitectura modular y contenido local.
- Tailwind CSS con diseño responsive.
- Layout compartido con `Header` y `Footer` reutilizables.
- Blog resuelto con content collections y Markdown.
- SEO básico, accesibilidad base y estructura semántica.
- Sitio listo para desplegar en Netlify.

## Estructura principal

```text
/
├── public/
│   ├── favicon.svg
│   ├── robots.txt
│   └── images/
├── src/
│   ├── assets/
│   │   └── images/
│   ├── components/
│   │   ├── ai/
│   │   ├── content/
│   │   ├── home/
│   │   ├── layout/
│   │   ├── project/
│   │   ├── research/
│   │   ├── shared/
│   │   └── ui/
│   ├── content/
│   │   ├── blog/
│   │   └── config.ts
│   ├── data/
│   ├── layouts/
│   ├── pages/
│   ├── styles/
│   └── utils/
├── astro.config.mjs
├── netlify.toml
├── package.json
├── tailwind.config.mjs
└── tsconfig.json
```

## Instalación

```bash
npm install
```

## Desarrollo local

```bash
npm run dev
```

El proyecto quedará disponible, por defecto, en `http://localhost:4321`.

## Build de producción

```bash
npm run build
```

Para previsualizar el resultado:

```bash
npm run preview
```

## Crear nuevas entradas del blog

1. Agrega un nuevo archivo Markdown dentro de `src/content/blog/`.
2. Incluye los campos requeridos en el frontmatter:

```md
---
title: "Título"
description: "Resumen breve"
date: 2026-04-12
category: "Categoría"
tags:
  - etiqueta-1
  - etiqueta-2
featuredImage: "/images/mi-imagen.svg"
featuredImageAlt: "Descripción accesible"
draft: false
---
```

3. Guarda el contenido en Markdown. Astro generará la ruta automáticamente desde el `slug` del archivo.

## Despliegue en Netlify

1. Sube el proyecto a un repositorio Git.
2. Crea un nuevo sitio en Netlify conectado a ese repositorio.
3. Usa estos valores si Netlify no detecta la configuración:

- Build command: `npm run build`
- Publish directory: `dist`

4. Despliega.

El archivo `netlify.toml` ya deja definida esta configuración base.

## Personalización rápida

- Metadatos globales: `src/data/site.ts`
- Navegación: `src/data/navigation.ts`
- Contenidos base por sección: `src/data/*.ts`
- Estilos globales: `src/styles/global.css`
- Imágenes públicas: `public/images/`

## Notas

- El formulario de contacto es estático y compatible con formularios de Netlify.
- El sitio no usa base de datos ni autenticación.
- Todo el contenido de ejemplo está redactado en español y puede reemplazarse fácilmente.
