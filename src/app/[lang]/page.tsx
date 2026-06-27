import { hasLocale, getDictionary } from "@/lib/dictionary"
import { notFound } from "next/navigation"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import TerminalHero from "@/components/terminal-hero"
import Timeline from "@/components/timeline"
import SkillCard from "@/components/skill-card"
import { profile } from "@/data/profile"
import { projects } from "@/data/projects"
import { skillCategories } from "@/data/skills"

export default async function Home({ params }: PageProps<'/[lang]'>) {
  const { lang } = await params
  if (!hasLocale(lang)) notFound()
  const dict = await getDictionary(lang)
  const featuredProjects = projects.filter(p => p.featured)

  const stats = [
    { value: `${profile.stats.experience}+`, label: dict.stats.experience },
    { value: String(profile.stats.projects), label: dict.stats.projects },
    { value: String(profile.stats.clients), label: dict.stats.clients },
    { value: String(profile.stats.certifications), label: dict.stats.certifications },
  ]

  return (
    <div className="grid-pattern">
      <TerminalHero profile={profile} dictionary={dict.hero} lang={lang} />

      <section className="py-16 px-4 max-w-6xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="p-6 rounded-lg bg-card text-card-foreground border text-center"
            >
              <div className="text-3xl font-bold text-primary">{stat.value}</div>
              <div className="text-sm text-muted-foreground mt-1">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {skillCategories.length > 0 && (
        <section className="py-16 px-4 max-w-6xl mx-auto">
          <h2 className="text-2xl font-bold mb-8 terminal-prompt text-primary">{dict.skills.title}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {skillCategories.map((cat) => (
              <SkillCard key={cat.category} category={cat} />
            ))}
          </div>
        </section>
      )}

      {featuredProjects.length > 0 && (
        <section className="py-16 px-4 max-w-6xl mx-auto">
          <Timeline projects={featuredProjects} dict={dict.projects} lang={lang} />
        </section>
      )}

      <section className="py-24 px-4 text-center bg-gradient-to-b from-background to-card">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-3xl font-bold mb-4">
            {lang === "en" ? "Let's Build Something Together" : "Construyamos Algo Juntos"}
          </h2>
          <p className="text-muted-foreground mb-8">
            {lang === "en"
              ? "I'm always open to discussing new projects, creative ideas, or opportunities."
              : "Siempre estoy abierto a discutir nuevos proyectos, ideas creativas u oportunidades."}
          </p>
          <Link
            href={`/${lang}/contact`}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-primary text-primary-foreground hover:opacity-90 transition-opacity"
          >
            {dict.hero.contactMe}
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  )
}
