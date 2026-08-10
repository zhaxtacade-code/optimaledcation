import type React from "react"
import "./globals.css"
import type { Metadata } from "next"
import { Inter, Playfair_Display } from "next/font/google"
import Script from "next/script"
import { LanguageProvider } from "@/context/language-context"

const inter = Inter({ subsets: ["latin"], display: "swap", variable: "--font-sans" })
const playfair = Playfair_Display({ subsets: ["latin"], display: "swap", variable: "--font-serif" })

export const metadata: Metadata = {
  title: "Bright Cast Agency | Visionary Leadership & Strategic Growth",
  description:
    "Bright Cast Agency is a premier global agency empowering brands, enterprises, and visionary leaders with strategic guidance, hot liquid-glass digital experiences, and high-impact media casting.",
  keywords: [
    "Bright Cast Agency",
    "Leadership Agency",
    "Strategic Guidance",
    "Executive Advisory",
    "Digital Experience Agency",
    "Brand Casting",
  ],
  authors: [{ name: "Bright Cast Agency" }],
  openGraph: {
    title: "Bright Cast Agency | Visionary Leadership & Strategic Growth",
    description:
      "Illuminate your brand's future with elite guidance, liquid-glass digital platforms, and transformative leadership solutions.",
    images: ["/bright-cast-logo.png"],
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable} dark scroll-smooth`}>
      <head>
        <meta
          name="viewport"
          content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no, viewport-fit=cover"
        />

        {/* Dynamic Favicon */}
        <link rel="icon" href="/bright-cast-logo.png" />
      </head>
      <body className="bg-[#07080e] text-slate-100 antialiased selection:bg-amber-500 selection:text-black min-h-screen">
        <LanguageProvider>
          {/* Glowing Background Ambient Orbs */}
          <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
            <div className="absolute -top-40 -left-40 w-[600px] h-[600px] bg-amber-500/10 rounded-full blur-[140px] animate-pulse-slow" />
            <div className="absolute top-1/3 -right-40 w-[650px] h-[650px] bg-cyan-500/10 rounded-full blur-[160px] animate-pulse-slow" />
            <div className="absolute -bottom-40 left-1/4 w-[700px] h-[700px] bg-purple-600/10 rounded-full blur-[180px]" />
          </div>

          <div className="relative z-10">{children}</div>
        </LanguageProvider>
      </body>
    </html>
  )
}
