"use client"

import React, { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { BrightCastLogo } from "./logo"
import { useLanguage } from "@/context/language-context"
import {
  MapPin,
  Phone,
  Mail,
  ArrowRight,
  ShieldCheck,
  Sparkles,
  Twitter,
  Instagram,
  Linkedin,
  Facebook,
  Send,
  CheckCircle2,
} from "lucide-react"

export function AppverseFooter() {
  const [submitted, setSubmitted] = useState(false)
  const { t } = useLanguage()

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 5000)
  }

  return (
    <footer id="contact" className="bg-[#05060a] text-slate-200 border-t border-white/10 relative overflow-hidden">
      {/* Glow ambient background */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-amber-500/10 blur-[180px] rounded-full pointer-events-none" />

      {/* Executive Consultation Form Section */}
      <div className="container mx-auto px-6 pt-24 pb-16 relative z-10">
        <div className="max-w-5xl mx-auto rounded-3xl p-8 sm:p-12 bg-slate-900/70 backdrop-blur-2xl border border-white/15 shadow-[0_20px_70px_rgba(0,0,0,0.8)]">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left Info */}
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-amber-500/30 bg-amber-500/10 text-amber-300 text-xs font-bold uppercase tracking-widest">
                <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                <span>{t("footer_briefing_badge")}</span>
              </div>
              <h3 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                {t("footer_briefing_title")}
              </h3>
              <p className="text-slate-300 text-sm leading-relaxed">
                {t("footer_briefing_desc")}
              </p>

              <div className="space-y-3 pt-2">
                <div className="flex items-center gap-3 text-xs text-slate-300 font-medium">
                  <ShieldCheck className="w-4 h-4 text-amber-400 flex-shrink-0" />
                  <span>{t("mission_card_title")}</span>
                </div>
                <div className="flex items-center gap-3 text-xs text-slate-300 font-medium">
                  <ShieldCheck className="w-4 h-4 text-cyan-400 flex-shrink-0" />
                  <span>{t("vision_card_title")}</span>
                </div>
              </div>
            </div>

            {/* Right Contact Form */}
            <div className="bg-[#090b14] p-6 sm:p-8 rounded-2xl border border-white/10 shadow-inner">
              {submitted ? (
                <div className="py-12 text-center space-y-4">
                  <div className="w-16 h-16 rounded-full bg-amber-500/20 border border-amber-400/50 text-amber-400 flex items-center justify-center mx-auto animate-bounce">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h4 className="text-xl font-bold text-white">{t("form_success_title")}</h4>
                  <p className="text-xs text-slate-300 max-w-xs mx-auto">
                    {t("form_success_desc")}
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">{t("form_name")}</label>
                    <Input
                      required
                      placeholder="e.g. Eleanor Vance, Managing Director"
                      className="bg-white/5 border-white/15 text-white placeholder:text-slate-500 focus:border-amber-400 rounded-xl"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">{t("form_email")}</label>
                    <Input
                      required
                      type="email"
                      placeholder="name@organization.com"
                      className="bg-white/5 border-white/15 text-white placeholder:text-slate-500 focus:border-amber-400 rounded-xl"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">{t("form_message")}</label>
                    <Textarea
                      required
                      rows={3}
                      placeholder="..."
                      className="bg-white/5 border-white/15 text-white placeholder:text-slate-500 focus:border-amber-400 rounded-xl"
                    />
                  </div>

                  <Button
                    type="submit"
                    className="w-full py-6 rounded-xl bg-gradient-to-r from-amber-500 via-amber-400 to-yellow-500 text-slate-950 font-bold shadow-[0_0_25px_rgba(245,158,11,0.4)] hover:shadow-[0_0_35px_rgba(245,158,11,0.7)] transition-all flex items-center justify-center gap-2"
                  >
                    <span>{t("form_submit")}</span>
                    <Send className="w-4 h-4" />
                  </Button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="container mx-auto px-6 py-16 border-t border-white/10 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Brand Col */}
          <div className="space-y-4 md:col-span-1">
            <BrightCastLogo size="md" />
            <p className="text-xs text-slate-400 leading-relaxed mt-3">
              {t("hero_desc")}
            </p>
            <div className="flex items-center gap-3 pt-2">
              <div className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-slate-300">
                <Twitter className="w-4 h-4" />
              </div>
              <div className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-slate-300">
                <Instagram className="w-4 h-4" />
              </div>
              <div className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-slate-300">
                <Linkedin className="w-4 h-4" />
              </div>
              <div className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-slate-300">
                <Facebook className="w-4 h-4" />
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h5 className="text-xs font-bold uppercase tracking-widest text-amber-400">Navigation</h5>
            <ul className="space-y-2 text-xs text-slate-300">
              <li><a href="/" className="hover:text-amber-300 transition-colors">{t("nav_home")}</a></li>
              <li><a href="#guidance" className="hover:text-amber-300 transition-colors">{t("nav_guidance")}</a></li>
              <li><a href="#services" className="hover:text-amber-300 transition-colors">{t("nav_services")}</a></li>
              <li><a href="#leadership" className="hover:text-amber-300 transition-colors">{t("nav_leadership")}</a></li>
              <li><a href="#partnerships" className="hover:text-amber-300 transition-colors">{t("nav_partnerships")}</a></li>
            </ul>
          </div>

          {/* Agency Capabilities */}
          <div className="space-y-3">
            <h5 className="text-xs font-bold uppercase tracking-widest text-cyan-400">Capabilities</h5>
            <ul className="space-y-2 text-xs text-slate-300">
              <li><a href="#services" className="hover:text-amber-300 transition-colors">{t("s1_title")}</a></li>
              <li><a href="#services" className="hover:text-amber-300 transition-colors">{t("s2_title")}</a></li>
              <li><a href="#services" className="hover:text-amber-300 transition-colors">{t("s3_title")}</a></li>
              <li><a href="#services" className="hover:text-amber-300 transition-colors">{t("s4_title")}</a></li>
              <li><a href="#services" className="hover:text-amber-300 transition-colors">{t("corporate_title")}</a></li>
            </ul>
          </div>

          {/* Global Offices & Contact */}
          <div className="space-y-3">
            <h5 className="text-xs font-bold uppercase tracking-widest text-amber-400">Global Hubs</h5>
            <ul className="space-y-3 text-xs text-slate-300">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-amber-400 mt-0.5 flex-shrink-0" />
                <span>Malaysia • Kuala Lumpur</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-cyan-400 flex-shrink-0" />
                <a href="tel:+60183641850" className="hover:text-amber-300 transition-colors">+60 18 364 1850</a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-amber-400 flex-shrink-0" />
                <a href="mailto:Mgure255@gmail.com" className="hover:text-amber-300 transition-colors">Mgure255@gmail.com</a>
              </li>
            </ul>
          </div>
        </div>


        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-slate-400">
          <p>© {new Date().getFullYear()} Bright Cast Agency. All Rights Reserved.</p>
          <p className="font-semibold text-amber-400/80 tracking-widest uppercase italic">
            Illuminate Leadership • Empower Vision
          </p>
        </div>
      </div>
    </footer>
  )
}
