import { hasLocale, getDictionary } from "@/lib/dictionary"
import { notFound } from "next/navigation"
import { projects } from "@/data/projects"
import { ProjectFilter } from "./project-filter"

export default async function Projects({ params }: PageProps<'/[lang]'>) {
  const { lang } = await params
  if (!hasLocale(lang)) notFound()
  const dict = await getDictionary(lang)
  const categories = [...new Set(projects.map(p => p.category))]

  return (
    <div className="grid-pattern min-h-screen">
      <div className="max-w-6xl mx-auto px-4 py-16">
        <h1 className="text-3xl font-bold mb-8 terminal-prompt text-primary">{dict.projects.title}</h1>
        <ProjectFilter projects={projects} categories={categories} dict={dict.projects} lang={lang} />
      </div>
    </div>
  )
}
