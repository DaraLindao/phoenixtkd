import type React from "react"
import type { Metadata } from "next"
import { Sora } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const sora = Sora({
  subsets: ["latin"],
  variable: "--font-sora",
})

export const metadata: Metadata = {
  title: "PHOENIX Taekwondo | Dojo em Campo Mourão",
  description:
    "Treine Taekwondo com Professor Luiz Gabriel no dojo PHOENIX. Arte marcial, disciplina e superação em Campo Mourão.",
  keywords: ["taekwondo", "arte marcial", "campo mourão", "phoenix", "luiz gabriel", "dojo"],
    generator: 'v0.app'
}

export const viewport = {
  themeColor: "#d4580a",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="pt-BR">
      <body className={`${sora.className} font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
