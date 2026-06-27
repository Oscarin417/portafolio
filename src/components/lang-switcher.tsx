"use client"

import { usePathname, useRouter } from "next/navigation"
import { Globe } from "lucide-react"
import { Button } from "@/components/ui/button"

const locales = ["en", "es"] as const

export function LangSwitcher() {
  const pathname = usePathname()
  const router = useRouter()

  const currentLocale = locales.find((l) => pathname.startsWith(`/${l}`)) ?? "en"
  const nextLocale = currentLocale === "en" ? "es" : "en"

  const switchLocale = () => {
    const newPath = pathname.replace(/^\/[a-z]{2}/, `/${nextLocale}`)
    router.push(newPath)
  }

  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={switchLocale}
      aria-label={`Switch to ${nextLocale === "en" ? "English" : "Spanish"}`}
    >
      <Globe className="h-5 w-5" />
      <span className="sr-only">{nextLocale.toUpperCase()}</span>
    </Button>
  )
}
