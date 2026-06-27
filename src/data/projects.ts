export const projects = [
  {
    id: "1",
    title: "Barber-app",
    titleEs: "Barber-app",
    description:
      "A barber shop management app that allows owners to manage appointments and barbers, and clients to search for barbershops and book appointments.",
    descriptionEs:
      "Aplicación de gestión de barberías que permite a dueños administrar citas y barberos, y a clientes buscar barberías y agendar citas.",
    image: "/project-1.jpg",
    technologies: ["Next.js", "MySQL", "Docker", "Prisma", "Docker Compose"],
    liveUrl: "https://barber-app-iota-nine.vercel.app/",
    githubUrl: "",
    featured: true,
    category: "web",
    year: 2026,
  },
  {
    id: "2",
    title: "Coming Soon",
    titleEs: "Próximamente",
    description: "Project details coming soon.",
    descriptionEs: "Detalles del proyecto próximamente.",
    image: "/project-2.jpg",
    technologies: [],
    liveUrl: "",
    githubUrl: "",
    featured: false,
    category: "web",
    year: 2025,
  },
  {
    id: "3",
    title: "Coming Soon",
    titleEs: "Próximamente",
    description: "Project details coming soon.",
    descriptionEs: "Detalles del proyecto próximamente.",
    image: "/project-3.jpg",
    technologies: [],
    liveUrl: "",
    githubUrl: "",
    featured: false,
    category: "web",
    year: 2025,
  },
]

export type Project = (typeof projects)[0]
