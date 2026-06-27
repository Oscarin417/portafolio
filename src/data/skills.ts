export type SkillCategory = {
  category: string
  icon: string
  skills: { name: string; level: number }[]
}

export const skillCategories: SkillCategory[] = [
  {
    category: "Frontend",
    icon: "Monitor",
    skills: [
      { name: "React", level: 75 },
      { name: "Next.js", level: 70 },
      { name: "TypeScript", level: 70 },
      { name: "JavaScript", level: 75 },
      { name: "HTML/CSS", level: 80 },
    ],
  },
  {
    category: "Backend",
    icon: "Server",
    skills: [
      { name: "Django", level: 75 },
      { name: "FastAPI", level: 60 },
      { name: "Laravel", level: 60 },
      { name: "Python", level: 80 },
    ],
  },
  {
    category: "Bases de Datos",
    icon: "Database",
    skills: [
      { name: "MySQL", level: 80 },
    ],
  },
  {
    category: "DevOps",
    icon: "Container",
    skills: [
      { name: "Docker", level: 65 },
      { name: "Docker Compose", level: 60 },
      { name: "Git", level: 75 },
    ],
  },
]
