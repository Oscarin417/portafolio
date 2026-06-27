"use client"

import { useState } from "react"
import Link from "next/link"
import { Menu, X } from "lucide-react"
import { ThemeToggle } from "@/components/theme-toggle"
import { LangSwitcher } from "@/components/lang-switcher"
import { Button } from "@/components/ui/button"

export default function Header({ dictionary, lang }: { dictionary: Record<string, string>; lang: string }) {
  const [mobileOpen, setMobileOpen] = useState(false)
  const links = [
    { href: `/${lang}`, label: dictionary.home },
    { href: `/${lang}/about`, label: dictionary.about },
    { href: `/${lang}/experience`, label: dictionary.experience },
    { href: `/${lang}/projects`, label: dictionary.projects },
    { href: `/${lang}/certifications`, label: dictionary.certifications },
    { href: `/${lang}/contact`, label: dictionary.contact },
  ]
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-md">
      <nav className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        <Link href={`/${lang}`} className="font-bold text-lg text-primary font-mono tracking-tight">
          ~/portfolio
        </Link>
        <div className="hidden md:flex items-center gap-6">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              {link.label}
            </Link>
          ))}
          <div className="flex items-center gap-1">
            <LangSwitcher />
            <ThemeToggle />
          </div>
        </div>
        <div className="flex md:hidden items-center gap-1">
          <LangSwitcher />
          <ThemeToggle />
          <Button variant="ghost" size="icon" onClick={() => setMobileOpen(!mobileOpen)}>
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>
      </nav>
      {mobileOpen && (
        <div className="md:hidden border-t border-border bg-background">
          <div className="max-w-6xl mx-auto px-4 py-4 flex flex-col gap-3">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="text-sm text-muted-foreground hover:text-foreground transition-colors py-1"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </header>
  )
}
