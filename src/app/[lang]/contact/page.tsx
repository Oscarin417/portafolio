import { hasLocale, getDictionary } from "@/lib/dictionary"
import { notFound } from "next/navigation"
import { siteConfig } from "@/data/site"
import { ContactForm } from "./contact-form"
import { GitBranch, Globe, Mail } from "lucide-react"
import Link from "next/link"

export default async function Contact({ params }: PageProps<'/[lang]'>) {
  const { lang } = await params
  if (!hasLocale(lang)) notFound()
  const dict = await getDictionary(lang)

  return (
    <div className="grid-pattern min-h-screen">
      <div className="max-w-4xl mx-auto px-4 py-16">
        <h1 className="text-3xl font-bold mb-2 terminal-prompt text-primary">{dict.contact.title}</h1>
        <p className="text-muted-foreground mb-12">{dict.contact.subtitle}</p>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <ContactForm dict={dict.contact} />
          </div>

          <aside className="space-y-4">
            <div className="p-6 rounded-lg bg-card border space-y-4">
              <h3 className="font-semibold">Social</h3>
              <div className="space-y-3">
                <Link
                  href={siteConfig.social.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-muted-foreground hover:text-primary transition-colors"
                >
                  <GitBranch className="w-5 h-5" />
                  GitHub
                </Link>
                <Link
                  href={siteConfig.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-muted-foreground hover:text-primary transition-colors"
                >
                  <Globe className="w-5 h-5" />
                  LinkedIn
                </Link>
                <Link
                  href={`mailto:${siteConfig.social.email}`}
                  className="flex items-center gap-3 text-muted-foreground hover:text-primary transition-colors"
                >
                  <Mail className="w-5 h-5" />
                  Email
                </Link>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  )
}
