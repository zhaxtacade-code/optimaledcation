"use client"

import React from "react"
import { Button } from "@/components/ui/button"
import { Sparkles, ArrowRight, Compass } from "lucide-react"
import { useLanguage } from "@/context/language-context"

export function Hero() {
  const { t } = useLanguage()

  return (
    <section className="relative min-h-[85vh] flex items-center justify-center overflow-hidden pt-36 pb-20 bg-[#07080e]">
      {/* Dynamic Background Light Rays & Grid */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Radiant Mesh */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[500px] bg-gradient-to-tr from-amber-500/20 via-orange-500/10 to-cyan-500/15 blur-[150px] rounded-full pointer-events-none" />
        <div className="absolute top-10 right-10 w-96 h-96 bg-cyan-500/15 blur-[130px] rounded-full" />

        {/* Subtle Futuristic Grid lines */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />
      </div>

      <div className="container mx-auto px-6 relative z-10 text-center">
        {/* Pill Badge */}
        <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-amber-500/30 bg-amber-500/10 backdrop-blur-md text-xs font-bold uppercase tracking-[0.2em] text-amber-300 shadow-[0_0_20px_rgba(245,158,11,0.2)] mb-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-amber-400"></span>
          </span>
          <span className="flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            <span>{t("hero_badge")}</span>
          </span>
        </div>

        {/* Main Headline */}
        <h1 className="max-w-6xl mx-auto text-4xl sm:text-6xl md:text-7xl lg:text-[6rem] font-extrabold tracking-tight text-white leading-[1.05] mb-8">
          {t("hero_title_1")} <br />
          <span className="bg-gradient-to-r from-amber-200 via-amber-400 to-amber-500 bg-clip-text text-transparent font-serif italic">
            {t("hero_title_2")}
          </span>
        </h1>

        {/* Subtitle */}
        <p className="max-w-3xl mx-auto text-base sm:text-lg md:text-xl text-slate-300 font-normal leading-relaxed mb-10">
          {t("hero_desc")}
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button
            asChild
            className="h-14 px-8 text-base font-bold rounded-2xl bg-gradient-to-r from-amber-500 via-amber-400 to-yellow-500 text-slate-950 shadow-[0_0_30px_rgba(245,158,11,0.4)] hover:shadow-[0_0_45px_rgba(245,158,11,0.7)] hover:scale-[1.03] transition-all duration-300 group"
          >
            <a href="#contact" className="flex items-center gap-3">
              <span>{t("hero_cta_consult")}</span>
              <ArrowRight className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" />
            </a>
          </Button>

          <Button
            asChild
            variant="outline"
            className="h-14 px-8 text-base font-semibold rounded-2xl border-white/20 bg-white/5 hover:bg-white/10 text-white backdrop-blur-xl hover:border-amber-400/40 transition-all duration-300"
          >
            <a href="#services" className="flex items-center gap-2">
              <Compass className="w-5 h-5 text-cyan-400" />
              <span>{t("hero_cta_services")}</span>
            </a>
          </Button>
        </div>
      </div>
    </section>
  )
}

