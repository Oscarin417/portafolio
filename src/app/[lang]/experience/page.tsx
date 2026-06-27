import { hasLocale, getDictionary } from "@/lib/dictionary"
import { notFound } from "next/navigation"
import { experience as experiences } from "@/data/experience"
import { MapPin } from "lucide-react"

export default async function Experience({ params }: PageProps<'/[lang]'>) {
  const { lang } = await params
  if (!hasLocale(lang)) notFound()
  const dict = await getDictionary(lang)

  return (
    <div className="grid-pattern min-h-screen">
      <div className="max-w-4xl mx-auto px-4 py-16">
        <h1 className="text-3xl font-bold mb-12 terminal-prompt text-primary">{dict.experience.title}</h1>

        <div className="space-y-8 relative before:absolute before:left-4 before:top-0 before:bottom-0 before:w-px before:bg-border">
          {experiences.map((exp) => {
            const description = lang === "en" ? exp.description : exp.descriptionEs
            const endLabel = exp.endDate || dict.experience.present

            return (
              <div key={exp.id} className="relative pl-12">
                <div className="absolute left-2.5 top-1 w-3 h-3 rounded-full bg-primary border-2 border-background" />
                <div className="p-6 rounded-lg bg-card border hover:border-primary/50 transition-colors">
                  <div className="flex flex-wrap items-start justify-between gap-2 mb-2">
                    <div>
                      <h3 className="text-lg font-semibold">{exp.role}</h3>
                      <p className="text-primary font-medium">{exp.company}</p>
                    </div>
                    <span className="flex items-center gap-1 text-sm text-muted-foreground shrink-0">
                      <MapPin className="w-3 h-3" />
                      {exp.location}
                    </span>
                  </div>
                  <div className="text-sm text-muted-foreground mb-4">
                    {exp.startDate} — {endLabel}
                  </div>
                  <ul className="space-y-2 mb-4">
                    {description.map((item, i) => (
                      <li key={i} className="text-sm text-muted-foreground flex gap-2">
                        <span className="text-primary mt-1 shrink-0">▹</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="flex flex-wrap gap-2">
                    {exp.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-1 text-xs rounded-md bg-primary/10 text-primary border border-primary/20"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
