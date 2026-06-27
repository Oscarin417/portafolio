import { hasLocale, getDictionary } from "@/lib/dictionary"
import { notFound } from "next/navigation"
import Header from "@/components/header"
import Footer from "@/components/footer"

export async function generateStaticParams() {
  return [{ lang: "en" }, { lang: "es" }]
}

export default async function LangLayout({ children, params }: LayoutProps<'/[lang]'>) {
  const { lang } = await params
  if (!hasLocale(lang)) notFound()
  const dict = await getDictionary(lang)
  return (
    <>
      <Header dictionary={dict.nav} lang={lang} />
      <main className="min-h-screen">{children}</main>
      <Footer dictionary={dict.footer} />
    </>
  )
}
