import { Resend } from "resend"
import { NextResponse } from "next/server"
import { siteConfig } from "@/data/site"

const getResend = () => {
  const apiKey = process.env.RESEND_API_KEY
  if (!apiKey) return null
  return new Resend(apiKey)
}

export async function POST(request: Request) {
  try {
    const resend = getResend()
    if (!resend) {
      return NextResponse.json({ error: "Email service not configured" }, { status: 500 })
    }

    const { name, email, message } = await request.json()

    if (!name || !email || !message) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    await resend.emails.send({
      from: "Portafolio <onboarding@resend.dev>",
      to: siteConfig.social.email,
      subject: `Nuevo mensaje de ${name} desde tu portafolio`,
      replyTo: email,
      text: `Nombre: ${name}\nEmail: ${email}\nMensaje: ${message}`,
      html: `
        <h2>Nuevo mensaje desde tu portafolio</h2>
        <p><strong>Nombre:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Mensaje:</strong></p>
        <p>${message}</p>
      `,
    })

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error(error)
    const message = error instanceof Error ? error.message : "Error sending email"
    return NextResponse.json({ error: message }, { status: 500 })
  }
}
