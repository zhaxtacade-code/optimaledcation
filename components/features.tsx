"use client"

import React from "react"
import { Compass, ShieldCheck, Zap, Award, CheckCircle2, ArrowRight } from "lucide-react"
import { useLanguage } from "@/context/language-context"

export function Features() {
  const { t } = useLanguage()

  const pillars = [
    {
      number: "01",
      icon: Compass,
      accent: "from-amber-500 to-yellow-400",
      borderGlow: "group-hover:border-amber-400/50",
      glowColor: "rgba(245, 158, 11, 0.15)",
      title: t("s1_title"),
      subtitle: t("hero_badge"),
      description: t("hero_desc"),
      highlights: [
        t("s1_title"),
        t("hero_stat_students"),
        t("hero_stat_universities"),
      ],
    },
    {
      number: "02",
      icon: ShieldCheck,
      accent: "from-cyan-400 to-blue-500",
      borderGlow: "group-hover:border-cyan-400/50",
      glowColor: "rgba(6, 182, 212, 0.15)",
      title: t("corporate_title"),
      subtitle: t("corporate_badge"),
      description: t("corporate_desc"),
      highlights: [
        t("corporate_title"),
        t("s2_title"),
        t("founder_role"),
      ],
    },
    {
      number: "03",
      icon: Zap,
      accent: "from-amber-400 to-orange-500",
      borderGlow: "group-hover:border-orange-400/50",
      glowColor: "rgba(249, 115, 22, 0.15)",
      title: t("mission_badge"),
      subtitle: t("mission_title"),
      description: `${t("mission_card_desc")} ${t("vision_card_desc")}`,
      highlights: [
        t("mission_card_title"),
        t("vision_card_title"),
        t("partners_badge"),
      ],
    },
  ]

  return (
    <section id="guidance" className="py-28 relative bg-[#07080e] border-t border-white/10">
      {/* Background Lighting */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-amber-500/10 blur-[150px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-cyan-500/10 blur-[150px] rounded-full pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-20">
          <p className="text-xs font-bold tracking-[0.25em] text-amber-400 uppercase mb-3 flex items-center justify-center gap-2">
            <Award className="w-4 h-4 text-amber-400" />
            <span>{t("mission_badge")}</span>
          </p>
          <h2 className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight">
            {t("mission_title")}
          </h2>
          <p className="mt-4 text-slate-300 text-lg">
            {t("hero_title_1")} Bright Cast Agency.
          </p>
        </div>

        {/* Pillars Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {pillars.map((pillar, i) => {
            const Icon = pillar.icon
            return (
              <div
                key={i}
                className={`group relative rounded-3xl p-8 bg-slate-900/60 backdrop-blur-xl border border-white/10 transition-all duration-500 hover:-translate-y-2 ${pillar.borderGlow} flex flex-col justify-between`}
                style={{
                  boxShadow: `0 10px 40px rgba(0,0,0,0.6)`,
                }}
              >
                {/* Accent Top Bar */}
                <div className={`h-1.5 w-24 rounded-full bg-gradient-to-r ${pillar.accent} mb-8`} />

                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-14 h-14 rounded-2xl bg-white/10 border border-white/15 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                      <Icon className="w-7 h-7 text-amber-400" />
                    </div>
                    <span className="text-4xl font-serif italic text-white/30 font-bold">
                      {pillar.number}
                    </span>
                  </div>

                  <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-amber-300 transition-colors">
                    {pillar.title}
                  </h3>
                  <p className="text-xs font-semibold text-cyan-400 uppercase tracking-widest mb-4">
                    {pillar.subtitle}
                  </p>
                  <p className="text-slate-300 text-sm leading-relaxed mb-6">
                    {pillar.description}
                  </p>
                </div>

                {/* Highlights List */}
                <div className="border-t border-white/10 pt-6 space-y-3">
                  {pillar.highlights.map((item, idx) => (
                    <div key={idx} className="flex items-center gap-2.5 text-xs font-medium text-slate-200">
                      <CheckCircle2 className="w-4 h-4 text-amber-400 flex-shrink-0" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            )
          })}
        </div>

        {/* Trust Banner Callout */}
        <div className="mt-16 rounded-3xl p-8 bg-gradient-to-r from-amber-500/10 via-slate-900/80 to-cyan-500/10 border border-white/15 backdrop-blur-xl flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center md:text-left">
            <h4 className="text-xl font-bold text-white flex items-center gap-2 justify-center md:justify-start">
              <ShieldCheck className="w-5 h-5 text-amber-400" />
              <span>{t("corporate_title")}</span>
            </h4>
            <p className="text-sm text-slate-300">
              {t("founder_role")} • Mohamed Mohamud Gure
            </p>
          </div>
          <a
            href="#contact"
            className="px-6 py-3 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white text-sm font-bold transition-all flex items-center gap-2 flex-shrink-0"
          >
            <span>{t("hero_cta_consult")}</span>
            <ArrowRight className="w-4 h-4 text-amber-400" />
          </a>
        </div>
      </div>
    </section>
  )
}
