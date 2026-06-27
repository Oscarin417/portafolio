import Link from "next/link"
import type { Profile } from "@/data/profile"

export default function TerminalHero({
  profile,
  dictionary,
  lang,
}: {
  profile: Profile
  dictionary: Record<string, string>
  lang: string
}) {
  return (
    <section className="py-24 px-4 max-w-4xl mx-auto text-center">
      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs mb-8 border border-primary/20">
        <span className="w-2 h-2 rounded-full bg-primary blink" />
        {profile.availability}
      </div>
      <h1 className="text-5xl font-bold mb-4 glow-text">
        {dictionary.greeting}{" "}
        <span className="text-primary">{profile.name}</span>
      </h1>
      <div className="terminal-prompt text-xl text-muted-foreground mb-8">
        {dictionary.role}
      </div>
      <div className="flex items-center justify-center gap-4">
        <Link
          href={`/${lang}/projects`}
          className="px-6 py-3 rounded-lg bg-primary text-primary-foreground hover:opacity-90 transition-opacity"
        >
          {dictionary.cta}
        </Link>
        <Link
          href={`/${lang}/contact`}
          className="px-6 py-3 rounded-lg border border-border hover:border-primary/50 transition-colors"
        >
          {dictionary.contactMe}
        </Link>
      </div>
    </section>
  )
}
