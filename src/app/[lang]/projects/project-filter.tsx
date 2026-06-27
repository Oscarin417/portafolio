"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { ExternalLink, GitBranch } from "lucide-react"
import { cn } from "@/lib/utils"
import type { Project } from "@/data/projects"

export function ProjectFilter({
  projects,
  categories,
  dict,
  lang,
}: {
  projects: readonly Project[]
  categories: string[]
  dict: Record<string, string>
  lang: string
}) {
  const [active, setActive] = useState("All")
  const allCategories = ["All", ...categories]
  const filtered = active === "All" ? projects : projects.filter(p => p.category === active)
  const sorted = [...filtered].sort((a, b) =>
    a.featured === b.featured ? 0 : a.featured ? -1 : 1
  )

  return (
    <div>
      <div className="flex flex-wrap gap-2 mb-8">
        {allCategories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActive(cat)}
            className={cn(
              "px-4 py-2 rounded-lg text-sm border transition-colors",
              active === cat
                ? "bg-primary text-primary-foreground border-primary"
                : "bg-card text-muted-foreground border-border hover:border-primary/50"
            )}
          >
            {cat}
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={active}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {sorted.map((project) => {
            const title = lang === "en" ? project.title : project.titleEs
            const description = lang === "en" ? project.description : project.descriptionEs

            return (
              <div
                key={project.id}
                className="group p-6 rounded-lg bg-card border hover:border-primary/50 transition-all hover:shadow-lg flex flex-col"
              >
                {project.featured && (
                  <div className="text-xs font-semibold text-primary mb-2 tracking-wider uppercase">
                    Featured
                  </div>
                )}
                <h3 className="text-lg font-semibold mb-2">{title}</h3>
                <p className="text-sm text-muted-foreground mb-4 line-clamp-3 flex-1">{description}</p>
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-0.5 text-xs rounded bg-primary/10 text-primary border border-primary/20"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="flex items-center gap-3 text-sm pt-2 border-t border-border">
                  {'liveUrl' in project && project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-primary hover:underline"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      {dict.liveDemo}
                    </a>
                  )}
                  {'githubUrl' in project && project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-muted-foreground hover:text-primary transition-colors"
                    >
                      <GitBranch className="w-3.5 h-3.5" />
                      {dict.github}
                    </a>
                  )}
                </div>
              </div>
            )
          })}
        </motion.div>
      </AnimatePresence>
    </div>
  )
}
