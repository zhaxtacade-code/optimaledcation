"use client"

import React from "react"
import Image from "next/image"
import { Card, CardContent } from "@/components/ui/card"
import { Shield, Award, Linkedin, Mail, Compass, Star } from "lucide-react"
import { useLanguage } from "@/context/language-context"

type ExecutiveMember = {
  name: string
  role: string
  specialty: string
  description: string
  image: string
  credentials: string[]
}

export function Pricing() {
  const { t } = useLanguage()

  const leadershipBoard: ExecutiveMember[] = [
    {
      name: "Mohamed Mohamud Gure",
      role: t("founder_role"),
      specialty: t("founder_specialty"),
      description: t("founder_desc"),
      image: "/mahir-gure.png",
      credentials: [
        t("leadership_badge"),
        t("founder_role"),
        t("founder_specialty"),
        t("hero_badge"),
      ],
    },
  ]

  return (
    <section id="leadership" className="py-28 relative bg-[#07080e] border-t border-white/10">
      {/* Glow Orbs */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-amber-500/10 blur-[160px] rounded-full pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="text-xs font-bold tracking-[0.25em] text-amber-400 uppercase mb-3 flex items-center justify-center gap-2">
            <Shield className="w-4 h-4 text-amber-400" />
            <span>{t("leadership_badge")}</span>
          </p>
          <h2 className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight">
            {t("leadership_title")}
          </h2>
          <p className="text-slate-300 text-lg mt-4">
            {t("leadership_sub")}
          </p>
        </div>

        {/* Executive Card */}
        <div className="max-w-2xl mx-auto">
          {leadershipBoard.map((person, index) => (
            <Card
              key={index}
              className="bg-slate-900/60 backdrop-blur-2xl rounded-3xl overflow-hidden border border-white/12 shadow-[0_20px_50px_rgba(0,0,0,0.6)] hover:border-amber-400/50 transition-all duration-500 group flex flex-col justify-between"
            >
              <div>
                {/* Executive Circular Photo Frame */}
                <div className="relative w-full py-10 bg-gradient-to-b from-slate-900 via-[#0a0d1a] to-[#0c0f1c] overflow-hidden flex items-center justify-center">
                  <div className="absolute inset-0 bg-radial-gradient from-amber-500/15 via-transparent to-transparent opacity-80" />

                  <div className="relative w-64 h-64 sm:w-72 sm:h-72 rounded-full overflow-hidden border-4 border-amber-400/50 shadow-[0_0_50px_rgba(245,158,11,0.35)] group-hover:border-amber-300 transition-all duration-500">
                    <Image
                      src={person.image}
                      alt={person.name}
                      fill
                      className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />
                  </div>
                </div>

                <CardContent className="p-8 space-y-5">
                  <div>
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-400/30 text-[10px] font-bold text-amber-300 uppercase tracking-widest mb-3">
                      <Star className="w-3 h-3 text-amber-400 fill-amber-400" />
                      <span>{person.specialty}</span>
                    </span>
                    <h3 className="text-3xl font-extrabold text-white group-hover:text-amber-300 transition-colors">
                      {person.name}
                    </h3>
                    <p className="text-sm font-semibold text-cyan-400 mt-1 uppercase tracking-wider">
                      {person.role}
                    </p>
                  </div>

                  <p className="text-slate-300 text-base leading-relaxed">
                    {person.description}
                  </p>

                  {/* Credentials Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-5 border-t border-white/10">
                    {person.credentials.map((cred, idx) => (
                      <div key={idx} className="flex items-center gap-2.5 text-xs font-medium text-slate-200">
                        <Award className="w-4 h-4 text-amber-400 flex-shrink-0" />
                        <span>{cred}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </div>

              {/* Card Footer Action */}
              <div className="px-8 pb-8 pt-2">
                <a
                  href="#contact"
                  className="w-full py-4 rounded-2xl bg-gradient-to-r from-amber-500 via-amber-400 to-yellow-500 text-slate-950 text-sm font-bold transition-all flex items-center justify-center gap-2 shadow-[0_0_25px_rgba(245,158,11,0.3)] hover:shadow-[0_0_35px_rgba(245,158,11,0.5)]"
                >
                  <Mail className="w-4 h-4 text-slate-950" />
                  <span>{t("founder_cta")}</span>
                </a>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
