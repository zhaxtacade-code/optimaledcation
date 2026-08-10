"use client"

import React, { useState } from "react"
import Image from "next/image"
import { Sparkles, ArrowUpRight, Award, Eye, Zap, ShieldCheck } from "lucide-react"

export function PortfolioShowcase() {
    const [filter, setFilter] = useState("all")

    const projects = [
        {
            id: 1,
            title: "Aegis Capital Leadership Portal",
            category: "executive",
            tag: "Executive Portal",
            description: "A liquid glass investor relations platform delivering real-time board metrics and strategic telemetry.",
            impact: "$450M Capital Raised",
            image: "/bright-cast-hero.png",
            tech: ["Next.js", "Liquid Glass UI", "Real-Time Telemetry"],
        },
        {
            id: 2,
            title: "Solaris Global Brand Casting",
            category: "campaign",
            tag: "Media Casting",
            description: "International multi-channel launch campaign positioning Solaris as the premier clean energy brand.",
            impact: "18.5M Global Reach",
            image: "/global-education.jpg",
            tech: ["Brand Casting", "Multi-Channel PR", "Video Motion"],
        },
        {
            id: 3,
            title: "Vanguard Corporate Rebrand",
            category: "digital",
            tag: "Liquid Digital",
            description: "Complete modern liquid-glass web transformation with hyper-fast performance and glowing micro-interactions.",
            impact: "+320% Conversion",
            image: "/innovation-learning.jpg",
            tech: ["Vite", "Tailwind Glass", "Custom Micro-Animations"],
        },
    ]

    const filtered = filter === "all" ? projects : projects.filter((p) => p.category === filter)

    return (
        <section id="portfolio" className="py-28 relative bg-[#090b14] border-t border-white/10">
            <div className="container mx-auto px-6 relative z-10">
                {/* Title */}
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <p className="text-xs font-bold tracking-[0.25em] text-amber-400 uppercase mb-3 flex items-center justify-center gap-2">
                        <Sparkles className="w-4 h-4 text-amber-400" />
                        <span>FEATURED AGENCY SHOWCASE</span>
                    </p>
                    <h2 className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight">
                        Hot Liquid Glass{" "}
                        <span className="bg-gradient-to-r from-amber-300 via-amber-400 to-yellow-500 bg-clip-text text-transparent font-serif italic">
                            Case Studies
                        </span>
                    </h2>
                    <p className="text-slate-300 text-lg mt-4">
                        Explore how Bright Cast Agency transforms vision into industry leadership.
                    </p>
                </div>

                {/* Projects Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
                    {filtered.map((item) => (
                        <div
                            key={item.id}
                            className="group relative rounded-3xl overflow-hidden bg-slate-900/60 backdrop-blur-2xl border border-white/10 hover:border-amber-400/50 transition-all duration-500 hover:-translate-y-2 shadow-[0_20px_50px_rgba(0,0,0,0.6)] flex flex-col justify-between"
                        >
                            <div>
                                {/* Image Mockup */}
                                <div className="relative w-full h-56 overflow-hidden">
                                    <Image
                                        src={item.image}
                                        alt={item.title}
                                        fill
                                        className="object-cover transition-transform duration-700 group-hover:scale-110"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-[#0a0d18] via-black/30 to-transparent" />
                                    <div className="absolute top-4 left-4">
                                        <span className="px-3 py-1 rounded-full bg-black/60 backdrop-blur-md border border-amber-400/30 text-[10px] font-bold text-amber-300 uppercase tracking-wider">
                                            {item.tag}
                                        </span>
                                    </div>
                                    <div className="absolute bottom-4 right-4">
                                        <span className="px-3 py-1 rounded-xl bg-amber-500/20 backdrop-blur-md border border-amber-400/40 text-amber-300 text-xs font-bold flex items-center gap-1.5">
                                            <Zap className="w-3.5 h-3.5 fill-amber-400" />
                                            <span>{item.impact}</span>
                                        </span>
                                    </div>
                                </div>

                                <div className="p-6 space-y-3">
                                    <h3 className="text-xl font-bold text-white group-hover:text-amber-300 transition-colors">
                                        {item.title}
                                    </h3>
                                    <p className="text-slate-300 text-sm leading-relaxed">
                                        {item.description}
                                    </p>

                                    <div className="flex flex-wrap gap-2 pt-2">
                                        {item.tech.map((t, i) => (
                                            <span key={i} className="px-2.5 py-1 rounded-md bg-white/5 border border-white/10 text-[10px] text-slate-300 font-medium">
                                                {t}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            <div className="p-6 pt-0">
                                <a
                                    href="#contact"
                                    className="w-full py-3 rounded-xl bg-white/5 hover:bg-amber-500/10 hover:border-amber-400/40 border border-white/15 text-white hover:text-amber-300 text-xs font-bold transition-all flex items-center justify-center gap-2 group/btn"
                                >
                                    <span>Request Full Case Study</span>
                                    <ArrowUpRight className="w-4 h-4 transition-transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                                </a>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
