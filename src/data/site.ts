export const siteConfig = {
  name: "Oscar Armando Ramirez Acevedo",
  title: "Desarrollador FullStack",
  description:
    "Desarrollador Fullstack con enfoque en Django y React. Me apasiona construir aplicaciones web con TypeScript y Python.",
  url: "https://oscarin417.dev",
  social: {
    github: "https://github.com/Oscarin417",
    linkedin: "https://www.linkedin.com/in/oscar-armando-ramirez-acevedo-527b57293",
    email: "ramirez.acevedo.oscararmando@gmail.com",
  },
} as const

export type SiteConfig = typeof siteConfig
