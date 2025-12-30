"use client"

import { Button } from "@/components/ui/button"
import { useState } from "react"
import Image from "next/image"

export function LogoMarquee() {
  const [isPaused, setIsPaused] = useState(false)

  const logos = [
    { name: "University of Cyberjaya", image: "/cyberjaya.png" },
    { name: "Alfa University College", image: "/alfa-university-college-logo-removebg-preview.png" },
    { name: "MMU Multimedia University", image: "/mmu.png" },
    { name: "MAHSA University", image: "/mahsa.png" },
    { name: "SEGi University & Colleges", image: "/ea-inst-logo-segi-university-colleges.webp" },
    { name: "Infrastructure University Kuala Lumpur", image: "/iukl-university.webp" },
    { name: "UNIMY - University Malaysia of Computer Science & Engineering", image: "/university-malaysia-of-computer-science-and-engineering-unimy-removebg-preview.png" },
    { name: "UiTM - Universiti Teknologi MARA", image: "/UiTM-logo-1-1024x432_sunxs6.png" },
    { name: "HELP University", image: "/HELP-University-Logo-Vector.svg--300x138.png" },
  ]

  const LogoCard = ({ logo }: { logo: any }) => (
    <div className="flex-shrink-0 mx-4">
      <div className="w-32 h-32 sm:w-40 sm:h-40 lg:w-48 lg:h-48 rounded-3xl bg-white border-2 border-neutral-200 flex items-center justify-center overflow-hidden p-4 hover:border-lime-400 hover:shadow-2xl hover:shadow-lime-400/20 hover:scale-105 transition-all duration-300 shadow-lg">
        <div className="relative w-full h-full">
          <Image
            src={logo.image || "/placeholder.svg"}
            alt={logo.name}
            fill
            className="object-contain"
            sizes="(min-width: 1024px) 192px, (min-width: 640px) 160px, 128px"
          />
        </div>
      </div>
    </div>
  )

  return (
    <section className="py-16 sm:py-20 overflow-hidden bg-gradient-to-b from-neutral-100 via-neutral-50 to-neutral-100">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="flex flex-col items-center justify-between mb-12 sm:flex-row sm:items-center">
          <h2 className="text-4xl font-extrabold tracking-tight text-neutral-900 sm:text-5xl text-center sm:text-left">
            Our <span className="text-lime-500">Partners</span>
          </h2>
          <Button
            variant="outline"
            className="mt-4 sm:mt-0 liquid-glass hover:liquid-glass-enhanced text-neutral-700 border-neutral-300 bg-white/80 hover:bg-white"
          >
            Learn More
          </Button>
        </div>

        {/* Single Row Logo Marquee */}
        <div 
          className="relative"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <div className="flex overflow-hidden [mask-image:linear-gradient(to_right,transparent,white_5%,white_95%,transparent)]">
            <div
              className="flex animate-scroll-right whitespace-nowrap"
              style={{
                animationPlayState: isPaused ? "paused" : "running",
              }}
            >
              {[...logos, ...logos, ...logos, ...logos].map((logo, index) => (
                <LogoCard key={`logo-${index}`} logo={logo} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
