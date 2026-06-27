import { hasLocale, getDictionary } from "@/lib/dictionary"
import { notFound } from "next/navigation"
import { profile } from "@/data/profile"
import { skillCategories } from "@/data/skills"
import { siteConfig } from "@/data/site"
import { MapPin, Briefcase, Mail } from "lucide-react"
import Link from "next/link"

export default async function About({ params }: PageProps<'/[lang]'>) {
  const { lang } = await params
  if (!hasLocale(lang)) notFound()
  const dict = await getDictionary(lang)
  const bio = lang === "en" ? profile.bio : profile.bioEs

  return (
    <div className="grid-pattern min-h-screen">
      <div className="max-w-6xl mx-auto px-4 py-16">
        <h1 className="text-3xl font-bold mb-8 terminal-prompt text-primary">{dict.about.title}</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <p className="text-muted-foreground leading-relaxed">{bio}</p>

            <h2 className="text-2xl font-bold mt-12 mb-6 terminal-prompt text-primary">{dict.skills.title}</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {skillCategories.map((cat) => (
                <div key={cat.category} className="p-4 rounded-lg bg-card border">
                  <h3 className="font-semibold text-primary mb-3">{cat.category}</h3>
                  <div className="space-y-2">
                    {cat.skills.map((skill) => (
                      <div key={skill.name} className="flex items-center justify-between">
                        <span className="text-sm">{skill.name}</span>
                        <div className="w-24 h-2 bg-muted rounded-full overflow-hidden">
                          <div
                            className="h-full bg-primary rounded-full transition-all"
                            style={{ width: `${skill.level}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <aside className="space-y-4">
            <div className="p-6 rounded-lg bg-card border space-y-4">
              <div className="flex items-center gap-3">
                <MapPin className="w-5 h-5 text-primary shrink-0" />
                <div>
                  <div className="text-sm text-muted-foreground">Location</div>
                  <div className="font-medium">{profile.location}</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Briefcase className="w-5 h-5 text-primary shrink-0" />
                <div>
                  <div className="text-sm text-muted-foreground">Availability</div>
                  <div className="font-medium text-primary">{profile.availability}</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-primary shrink-0" />
                <div>
                  <div className="text-sm text-muted-foreground">Email</div>
                  <Link
                    href={`mailto:${siteConfig.social.email}`}
                    className="font-medium hover:text-primary transition-colors"
                  >
                    {siteConfig.social.email}
                  </Link>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  )
}
