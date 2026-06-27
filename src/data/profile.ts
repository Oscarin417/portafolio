export type Profile = {
  name: string
  title: string
  specialty: string
  bio: string
  bioEs: string
  avatar: string
  location: string
  availability: string
  email: string
  stats: {
    experience: number
    projects: number
    clients: number
    certifications: number
  }
}

export const profile: Profile = {
  name: "Oscar Armando Ramirez Acevedo",
  title: "Desarrollador FullStack",
  specialty: "Django, React, Python, TypeScript",
  bio: "Desarrollador Fullstack con enfoque en Django y React. Me apasiona construir aplicaciones web con TypeScript y Python.",
  bioEs: "Desarrollador Fullstack con enfoque en Django y React. Me apasiona construir aplicaciones web con TypeScript y Python.",
  avatar: "/avatar.jpg",
  location: "",
  availability: "available",
  email: "ramirez.acevedo.oscararmando@gmail.com",
  stats: {
    experience: 2,
    projects: 5,
    clients: 0,
    certifications: 2,
  },
}
