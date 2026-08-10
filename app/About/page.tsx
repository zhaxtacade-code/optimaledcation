import React from "react";
import Link from "next/link";
import { BrightCastLogo } from "@/components/logo";
import { ShieldCheck, Compass, Sparkles, Award, ArrowRight } from "lucide-react";

export default function AboutPage() {
  const schemaData = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Bright Cast Agency",
    url: "https://brightcastagency.com",
    logo: "https://brightcastagency.com/bright-cast-logo.png",
    description:
      "Bright Cast Agency is a premier strategic guidance and liquid-glass digital agency serving leaders worldwide.",
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(schemaData),
        }}
      />

      <main className="min-h-screen bg-[#07080e] text-white py-24 px-6 md:px-12 lg:px-20">
        <div className="max-w-5xl mx-auto space-y-16">
          {/* Header */}
          <div className="flex flex-col items-center text-center space-y-6">
            <BrightCastLogo size="lg" />
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-amber-500/30 bg-amber-500/10 text-amber-300 text-xs font-bold tracking-widest uppercase">
              <Sparkles className="w-3.5 h-3.5" />
              <span>ABOUT BRIGHT CAST AGENCY</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight">
              Illuminating Leadership &{" "}
              <span className="bg-gradient-to-r from-amber-300 to-yellow-500 bg-clip-text text-transparent italic font-serif">
                Strategic Growth
              </span>
            </h1>
            <p className="text-slate-300 text-lg max-w-2xl">
              We empower visionary leaders and organizations with unyielding strategy, high-prestige positioning, and liquid-glass digital experiences.
            </p>
          </div>

          {/* Pillars */}
          <div className="grid gap-8 md:grid-cols-3">
            {[
              {
                icon: Compass,
                title: "Visionary Guidance",
                desc: "High-conviction executive advisory aligning board governance with market opportunity.",
              },
              {
                icon: ShieldCheck,
                title: "Unquestioned Trust",
                desc: "Insulating brand reputation and cultivating stakeholder confidence across global markets.",
              },
              {
                icon: Award,
                title: "Hot Digital Engineering",
                desc: "Architecting hyper-responsive, modern liquid-glass web applications built for peak impact.",
              },
            ].map((item, i) => {
              const Icon = item.icon;
              return (
                <div
                  key={i}
                  className="bg-slate-900/60 backdrop-blur-xl p-8 rounded-3xl border border-white/10 hover:border-amber-400/40 transition-all duration-300 space-y-4"
                >
                  <div className="w-12 h-12 rounded-2xl bg-amber-500/10 border border-amber-400/30 flex items-center justify-center text-amber-400">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-bold text-white">{item.title}</h3>
                  <p className="text-slate-300 text-sm leading-relaxed">{item.desc}</p>
                </div>
              );
            })}
          </div>

          {/* CTA */}
          <div className="text-center pt-8">
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl bg-gradient-to-r from-amber-500 to-yellow-400 text-black font-bold shadow-lg shadow-amber-500/20 hover:scale-105 transition-all"
            >
              <span>Back to Agency Home</span>
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </main>
    </>
  );
}
