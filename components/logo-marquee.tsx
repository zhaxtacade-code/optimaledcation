"use client"

import React from "react"
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight, Sparkles } from "lucide-react"

export function LogoMarquee() {
  const universityPartners = [
    {
      name: "ALFA University College",
      logo: "/alfa-university-college-logo-removebg-preview.png",
      alt: "ALFA University College",
    },
    {
      name: "Multimedia University (MMU)",
      logo: "/mmu.png",
      alt: "MMU Multimedia University",
    },
    {
      name: "MAHSA University",
      logo: "/mahsa.png",
      alt: "MAHSA University",
    },
    {
      name: "SEGi University & Colleges",
      logo: "/ea-inst-logo-segi-university-colleges.webp",
      alt: "SEGi University & Colleges",
    },
    {
      name: "Infrastructure University Kuala Lumpur",
      logo: "/iukl-university.webp",
      alt: "Infrastructure University Kuala Lumpur (IUKL)",
    },
    {
      name: "UNIMY University",
      logo: "/university-malaysia-of-computer-science-and-engineering-unimy-removebg-preview.png",
      alt: "University Malaysia of Computer Science & Engineering (UNIMY)",
    },
    {
      name: "Universiti Teknologi MARA (UiTM)",
      logo: "/UiTM-logo-1-1024x432_sunxs6.png",
      alt: "Universiti Teknologi MARA",
    },
    {
      name: "University Cyberjaya",
      logo: "/cyberjaya.png",
      alt: "University Cyberjaya",
    },
    {
      name: "HELP University",
      logo: "/HELP-University-Logo-Vector.svg--300x138.png",
      alt: "HELP University",
    },
  ]

  return (
    <section className="py-20 relative bg-[#07080e] border-y border-white/10 overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        {/* Header matching user's requested style */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-12">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-amber-500/30 bg-amber-500/10 text-amber-400 text-xs font-bold uppercase tracking-widest mb-3">
              <Sparkles className="w-3.5 h-3.5" />
              <span>GLOBAL ACADEMIC NETWORK</span>
            </div>
            <h2 className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight">
              Our <span className="text-lime-400 bg-gradient-to-r from-lime-400 to-amber-400 bg-clip-text text-transparent">Partners</span>
            </h2>
          </div>

          <Button
            asChild
            variant="outline"
            className="rounded-xl border-white/20 bg-white/10 hover:bg-white/20 text-white font-semibold px-6 py-2.5 backdrop-blur-md"
          >
            <a href="#partnerships" className="flex items-center gap-2 text-xs">
              <span>Learn More</span>
              <ArrowRight className="w-4 h-4 text-lime-400" />
            </a>
          </Button>
        </div>
      </div>

      {/* Marquee Slider with White Cards matching user's reference image */}
      <div className="relative w-full overflow-hidden py-4">
        {/* Shadow Fades */}
        <div className="absolute top-0 left-0 bottom-0 w-24 bg-gradient-to-r from-[#07080e] to-transparent z-10 pointer-events-none" />
        <div className="absolute top-0 right-0 bottom-0 w-24 bg-gradient-to-l from-[#07080e] to-transparent z-10 pointer-events-none" />

        <div className="flex w-max animate-scroll-right gap-6 items-center px-4">
          {[...universityPartners, ...universityPartners].map((partner, index) => (
            <div
              key={index}
              className="flex-shrink-0 w-52 h-32 rounded-2xl bg-white p-4 flex items-center justify-center border border-white/20 shadow-[0_10px_30px_rgba(255,255,255,0.08)] hover:shadow-[0_15px_35px_rgba(132,204,22,0.25)] hover:scale-105 transition-all duration-300 group"
            >
              <div className="relative w-full h-full flex items-center justify-center">
                <Image
                  src={partner.logo}
                  alt={partner.alt}
                  fill
                  className="object-contain p-2 group-hover:scale-110 transition-transform duration-300"
                  sizes="200px"
                  priority={index < 8}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
