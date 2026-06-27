import { Code2, Briefcase, Mail } from "lucide-react"
import Link from "next/link"
import { siteConfig } from "@/data/site"

export default function Footer({ dictionary }: { dictionary: Record<string, string> }) {
  return (
    <footer className="border-t border-border py-8 px-4">
      <div className="max-w-6xl mx-auto flex flex-col items-center gap-4 text-sm text-muted-foreground">
        <div className="flex items-center gap-4">
          <Link href={siteConfig.social.github} target="_blank" rel="noopener noreferrer" className="hover:text-foreground transition-colors" aria-label="GitHub">
            <Code2 className="w-5 h-5" />
          </Link>
          <Link href={siteConfig.social.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-foreground transition-colors" aria-label="LinkedIn">
            <Briefcase className="w-5 h-5" />
          </Link>
          <Link href={`mailto:${siteConfig.social.email}`} className="hover:text-foreground transition-colors" aria-label="Email">
            <Mail className="w-5 h-5" />
          </Link>
        </div>
        <p>&copy; {new Date().getFullYear()} Oscar Armando Ramirez Acevedo. {dictionary.rights}</p>
        <p>{dictionary.builtWith}</p>
      </div>
    </footer>
  )
}
