"use client"

import { useState, type FormEvent } from "react"
import { Send, Loader2 } from "lucide-react"

interface ContactFormDict {
  name: string
  email: string
  message: string
  send: string
  success: string
  error: string
}

export function ContactForm({ dict }: { dict: ContactFormDict }) {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle")
  const [errorMsg, setErrorMsg] = useState("")

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    setStatus("loading")
    setErrorMsg("")
    const formData = new FormData(form)
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        body: JSON.stringify({
          name: formData.get("name"),
          email: formData.get("email"),
          message: formData.get("message"),
        }),
        headers: { "Content-Type": "application/json" },
      })
      if (!res.ok) {
        const data = await res.json()
        throw new Error(data.error || "Failed")
      }
      setStatus("success")
      form.reset()
    } catch (e) {
      setStatus("error")
      setErrorMsg(e instanceof Error ? e.message : dict.error)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label htmlFor="name" className="text-sm font-medium mb-1 block">
          {dict.name}
        </label>
        <input
          id="name"
          name="name"
          required
          className="w-full px-4 py-2 rounded-lg bg-card border border-input focus:outline-none focus:ring-2 focus:ring-ring text-foreground"
        />
      </div>
      <div>
        <label htmlFor="email" className="text-sm font-medium mb-1 block">
          {dict.email}
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          className="w-full px-4 py-2 rounded-lg bg-card border border-input focus:outline-none focus:ring-2 focus:ring-ring text-foreground"
        />
      </div>
      <div>
        <label htmlFor="message" className="text-sm font-medium mb-1 block">
          {dict.message}
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          className="w-full px-4 py-2 rounded-lg bg-card border border-input focus:outline-none focus:ring-2 focus:ring-ring text-foreground resize-none"
        />
      </div>
      <button
        type="submit"
        disabled={status === "loading"}
        className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-primary text-primary-foreground hover:opacity-90 transition-opacity disabled:opacity-50"
      >
        {status === "loading" ? (
          <Loader2 className="w-4 h-4 animate-spin" />
        ) : (
          <Send className="w-4 h-4" />
        )}
        {dict.send}
      </button>
      {status === "success" && (
        <p className="text-primary text-sm">{dict.success}</p>
      )}
      {status === "error" && (
        <p className="text-destructive text-sm">{errorMsg || dict.error}</p>
      )}
    </form>
  )
}
