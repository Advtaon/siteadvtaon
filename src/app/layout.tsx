import type { Metadata } from "next"
import "./globals.css"

export const metadata: Metadata = {
  title: "ADVTÁON – Ecossistema de crescimento real para advogados",
  description: "Conteúdo, comunidade e prática — pra quem vive a advocacia todos os dias.",
  openGraph: {
    title: "ADVTÁON – Ecossistema de crescimento real para advogados",
    description: "Ecossistema de crescimento real para advogados",
    type: "website",
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="pt-BR" className="dark">
      <head>
        <link rel="icon" type="image/x-icon" href="/favicon.ico" />
        <link rel="preload" as="image" href="/images/Logo ADVTáOn-07.png" />
        <link rel="preconnect" href="https://bfxsuwczyaulusxlbeqo.supabase.co" />
        <link rel="dns-prefetch" href="https://bfxsuwczyaulusxlbeqo.supabase.co" />
      </head>
      <body className="bg-darker text-gray-100 font-sans antialiased">
        {children}
      </body>
    </html>
  )
}

