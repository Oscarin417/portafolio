import { hasLocale, getDictionary } from "@/lib/dictionary"
import { notFound } from "next/navigation"
import { certifications } from "@/data/certifications"
import { ExternalLink, Award } from "lucide-react"

export default async function Certifications({ params }: PageProps<'/[lang]'>) {
  const { lang } = await params
  if (!hasLocale(lang)) notFound()
  const dict = await getDictionary(lang)

  return (
    <div className="grid-pattern min-h-screen">
      <div className="max-w-6xl mx-auto px-4 py-16">
        <h1 className="text-3xl font-bold mb-12 terminal-prompt text-primary">{dict.certifications.title}</h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {certifications.map((cert) => (
            <div
              key={cert.id}
              className="p-6 rounded-lg bg-card border hover:border-primary/50 transition-colors"
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                  <Award className="w-6 h-6 text-primary" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold mb-1">{cert.name}</h3>
                  <p className="text-sm text-primary mb-1">{cert.issuer}</p>
                  <p className="text-xs text-muted-foreground mb-1">{cert.date}</p>
                  {cert.credentialId && (
                    <p className="text-xs text-muted-foreground mb-3">
                      ID: {cert.credentialId}
                    </p>
                  )}
                  <a
                    href={cert.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-sm text-primary hover:underline"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    {dict.certifications.viewCredential}
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
