"use client"

import React, { useState } from "react"
import { Compass, Monitor, Sparkles, LineChart, ArrowRight, ShieldCheck, Check } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useLanguage } from "@/context/language-context"

export function ServicesSection() {
  const [activeCategory, setActiveCategory] = useState<string>("all")
  const { t } = useLanguage()

  const services = [
    {
      id: "guidance",
      category: "Education Consultancy",
      title: "Tertiary Education Consultancy",
      subtitle: "Course Advisory, Career Counseling & Student Recruitment",
      description:
        "Offering expert course advisory, personalized career counseling, and direct student recruitment. Bright Cast Agency simplifies international admissions by recommending and linking ambitious students with premier accredited universities globally to fulfill their academic and professional potential.",
      icon: Compass,
      gradient: "from-amber-500 to-yellow-400",
      badge: "Accredited Admissions",
      deliverables: [
        "Personalized Course & Degree Advisory",
        "Professional Career Counseling",
        "Direct University Student Recruitment",
        "Scholarship & International Pathways",
      ],
    },
    {
      id: "digital",
      category: "Learning Centers",
      title: "University Learning Centers",
      subtitle: "Global Academic Collaboration & Executive Education",
      description:
        "We bring education directly to our prospective clients through strategic collaboration with reputed and renowned universities worldwide. Bright Cast Agency specializes in tailor-made corporate training, accredited degree programs, and executive education designed for sustainable success.",
      icon: Monitor,
      gradient: "from-cyan-400 to-blue-500",
      badge: "Global Academic Collaboration",
      deliverables: [
        "Strategic Collaboration with Reputed Universities",
        "Tailor-Made Corporate Training Programs",
        "Executive Education & Certification",
        "Accessible Global Learning Hubs",
      ],
    },
    {
      id: "casting",
      category: "Event Management",
      title: "Event Management for Higher Education",
      subtitle: "International Education Fairs & University Expos",
      description:
        "We organize premier education fairs and recruitment summits for higher education institutions and prospective students who want to further their education. Bright Cast Agency connects university deans directly with qualified candidates worldwide.",
      icon: Sparkles,
      gradient: "from-purple-400 to-pink-500",
      badge: "Annual Education Expos",
      deliverables: [
        "Higher Education Fairs & Expos",
        "Direct Deans & Student Networking",
        "International Academic Summits",
        "Onboarding & Event Management",
      ],
    },
    {
      id: "intelligence",
      category: "Business Solutions",
      title: "Business Solution Consultancy",
      subtitle: "Turnaround Strategies & Proven Growth Formulas",
      description:
        "We assist business owners whose enterprises are facing challenges or downward spirals. Bright Cast Agency provides proven strategic formulas, turnaround frameworks, and sustainable solutions to revive business growth and restore profitability.",
      icon: LineChart,
      gradient: "from-emerald-400 to-teal-500",
      badge: "Turnaround & Growth",
      deliverables: [
        "Business Revival & Growth Formulas",
        "Operational Restructuring & Diagnostics",
        "Market Repositioning Strategy",
        "Sustainable Revenue Solutions",
      ],
    },
  ]

  const filteredServices =
    activeCategory === "all"
      ? services
      : services.filter((s) => s.id === activeCategory || s.category.toLowerCase().includes(activeCategory))

  return (
    <section id="services" className="py-28 relative bg-[#090b14] border-t border-white/10">
      {/* Glow Orbs */}
      <div className="absolute top-1/3 right-1/4 w-80 h-80 bg-amber-500/10 blur-[140px] rounded-full pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="text-xs font-bold tracking-[0.25em] text-cyan-400 uppercase mb-3 flex items-center justify-center gap-2">
            <Sparkles className="w-4 h-4 text-cyan-400" />
            <span>{t("services_badge")}</span>
          </p>
          <h2 className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight">
            {t("services_title")}
          </h2>
          <p className="text-slate-300 text-lg mt-4">
            {t("services_desc")}
          </p>

          {/* Interactive Filter Pills */}
          <div className="flex flex-wrap items-center justify-center gap-2 mt-8">
            {[
              { id: "all", label: "All Services" },
              { id: "guidance", label: "Tertiary Education" },
              { id: "digital", label: "Learning Centers" },
              { id: "casting", label: "Event Management" },
              { id: "intelligence", label: "Business Solutions" },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveCategory(tab.id)}
                className={`px-5 py-2.5 rounded-xl text-xs font-bold transition-all duration-300 ${activeCategory === tab.id
                  ? "bg-gradient-to-r from-amber-500 to-yellow-400 text-slate-950 shadow-[0_0_20px_rgba(245,158,11,0.4)]"
                  : "bg-white/5 hover:bg-white/10 text-slate-300 border border-white/10"
                  }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {filteredServices.map((service) => {
            const Icon = service.icon
            return (
              <div
                key={service.id}
                className="group relative rounded-3xl p-8 bg-slate-900/60 backdrop-blur-2xl border border-white/10 hover:border-amber-400/50 transition-all duration-500 hover:-translate-y-2 flex flex-col justify-between"
                style={{
                  boxShadow: "0 20px 50px rgba(0,0,0,0.6)",
                }}
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className={`w-14 h-14 rounded-2xl bg-gradient-to-tr ${service.gradient} p-0.5 shadow-lg`}>
                      <div className="w-full h-full bg-[#0a0d18] rounded-[14px] flex items-center justify-center">
                        <Icon className="w-7 h-7 text-white group-hover:scale-110 transition-transform duration-300" />
                      </div>
                    </div>
                    <span className="px-3 py-1 rounded-full bg-white/10 border border-white/15 text-[11px] font-semibold text-amber-300">
                      {service.badge}
                    </span>
                  </div>

                  <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-amber-300 transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-xs font-semibold text-cyan-400 uppercase tracking-wider mb-4">
                    {service.subtitle}
                  </p>
                  <p className="text-slate-300 text-sm leading-relaxed mb-6">
                    {service.description}
                  </p>

                  {/* Deliverables checklist */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-4 border-t border-white/10">
                    {service.deliverables.map((item, idx) => (
                      <div key={idx} className="flex items-center gap-2 text-xs text-slate-300">
                        <Check className="w-3.5 h-3.5 text-amber-400 flex-shrink-0" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-8 pt-6 border-t border-white/10 flex items-center justify-between">
                  <span className="text-xs text-slate-400 font-medium">Tailored for Enterprise</span>
                  <a
                    href="#contact"
                    className="text-xs font-bold text-amber-400 hover:text-amber-300 flex items-center gap-1.5 group/link"
                  >
                    <span>Consult Strategist</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover/link:translate-x-1 transition-transform" />
                  </a>
                </div>
              </div>
            )
          })}
        </div>

        {/* Bottom Banner */}
        <div className="mt-20 text-center">
          <Button
            asChild
            className="rounded-2xl bg-gradient-to-r from-amber-500 via-amber-400 to-yellow-500 text-slate-950 font-bold px-8 py-6 text-base shadow-[0_0_30px_rgba(245,158,11,0.3)] hover:shadow-[0_0_40px_rgba(245,158,11,0.5)] transition-all"
          >
            <a href="#contact" className="flex items-center gap-2">
              <ShieldCheck className="w-5 h-5" />
              <span>Discuss Customized Executive Engagement</span>
            </a>
          </Button>
        </div>
      </div>
    </section>
  )
}
