import type React from "react"
import type { Metadata } from "next"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import { Analytics } from "@vercel/analytics/next"
import { Suspense } from "react"
import "./globals.css"

export const metadata: Metadata = {
  title: "UWINK - Sistema de Gestão de Estacionamento",
  description:
    "Plataforma completa para gestão de estacionamentos com reconhecimento automático de placas, controle de saldos e relatórios em tempo real.",
  generator: "v0.app",
  keywords: ["estacionamento", "gestão", "OCR", "placas", "saldos", "relatórios"],
  authors: [{ name: "UWINK" }],
  openGraph: {
    title: "UWINK - Sistema de Gestão de Estacionamento",
    description: "Transforme seu estacionamento com tecnologia inteligente",
    type: "website",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="pt-BR">
      <body className={`font-sans ${GeistSans.variable} ${GeistMono.variable}`}>
        <Suspense fallback={null}>{children}</Suspense>
        <Analytics />
      </body>
    </html>
  )
}
