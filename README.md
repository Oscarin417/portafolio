# Portfolio — Oscar Armando Ramirez Acevedo

Portafolio personal construido con Next.js 16, TypeScript y Tailwind CSS v4.

## Stack

- **Framework:** Next.js 16 (App Router)
- **Lenguaje:** TypeScript
- **Estilos:** Tailwind CSS v4
- **Animaciones:** Framer Motion
- **Íconos:** Lucide React
- **Email:** Resend
- **Modo oscuro:** next-themes

## Características

- Multi-idioma (Español / Inglés) con i18n por `proxy.ts`
- Modo oscuro/claro con toggle
- Diseño con estética terminal / dev
- SSG (Static Site Generation) con `generateStaticParams`
- SEO con `next/metadata`
- Formulario de contacto funcional con Resend
- Página 404 personalizada

## Estructura

```
src/
├── app/
│   ├── [lang]/          → Rutas con idioma (en, es)
│   ├── api/contact/     → Endpoint para el formulario
│   ├── layout.tsx       → Layout raíz
│   └── globals.css      → Estilos globales
├── components/          → Componentes UI y layout
├── data/                → Datos del portafolio (editar aquí)
├── dictionaries/        → Traducciones en.json / es.json
├── lib/                 → Utilidades
└── proxy.ts             → i18n locale detection
```

## Desarrollo

```bash
npm install
npm run dev
```

## Despliegue en Vercel

1. Conecta el repo a [Vercel](https://vercel.com)
2. Agrega la variable de entorno:

   | Variable | Valor |
   |---|---|
   | `RESEND_API_KEY` | Tu API key de Resend |

3. Despliega

## Personalizar datos

Edita los archivos en `src/data/` para cambiar tu información personal, proyectos, experiencia y habilidades. Las traducciones están en `src/dictionaries/`.
