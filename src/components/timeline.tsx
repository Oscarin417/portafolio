import Link from "next/link"
import { ExternalLink, GitBranch } from "lucide-react"
import type { Project } from "@/data/projects"

export default function Timeline({
  projects,
  dict,
  lang,
}: {
  projects: readonly Project[]
  dict: Record<string, string>
  lang: string
}) {
  return (
    <div>
      <h2 className="text-2xl font-bold mb-8 terminal-prompt text-primary">{dict.title}</h2>
      <div className="space-y-6">
        {projects.map((project) => {
          const title = lang === "en" ? project.title : project.titleEs
          const description = lang === "en" ? project.description : project.descriptionEs
          return (
            <div key={project.id} className="p-6 rounded-lg bg-card border hover:border-primary/50 transition-colors">
              <h3 className="text-lg font-semibold mb-2">{title}</h3>
              <p className="text-sm text-muted-foreground mb-4">{description}</p>
              <div className="flex flex-wrap gap-1.5 mb-4">
                {project.technologies.map((tech) => (
                  <span key={tech} className="px-2 py-0.5 text-xs rounded bg-primary/10 text-primary border border-primary/20">
                    {tech}
                  </span>
                ))}
              </div>
              <div className="flex items-center gap-4 text-sm">
                {'liveUrl' in project && project.liveUrl && (
                  <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-primary hover:underline">
                    <ExternalLink className="w-3.5 h-3.5" />
                    {dict.liveDemo}
                  </a>
                )}
                {'githubUrl' in project && project.githubUrl && (
                  <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-muted-foreground hover:text-primary transition-colors">
                    <GitBranch className="w-3.5 h-3.5" />
                    {dict.github}
                  </a>
                )}
              </div>
            </div>
          )
        })}
      </div>
      <div className="mt-8 text-center">
        <Link href={`/${lang}/projects`} className="text-primary hover:underline text-sm">
          {dict.viewAll} &rarr;
        </Link>
      </div>
    </div>
  )
}
