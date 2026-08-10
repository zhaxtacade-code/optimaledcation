"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { Menu, Compass, Award, ShieldCheck, Sparkles, Phone, ArrowUpRight, ChevronRight, GraduationCap } from "lucide-react"
import { useState, useEffect } from "react"
import { BrightCastLogo } from "./logo"
import { useLanguage } from "@/context/language-context"
import { LanguageSwitcher } from "./language-switcher"

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false)
  const { t } = useLanguage()

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const navLinks = [
    { href: "/", label: t("nav_home") },
    { href: "#guidance", label: t("nav_guidance") },
    { href: "#partnerships", label: t("nav_partnerships") },
    { href: "#services", label: t("nav_services") },
    { href: "#leadership", label: t("nav_leadership") },
  ]

  return (
    <header className="fixed top-0 left-0 right-0 z-50 p-4 sm:p-6 flex justify-center transition-all duration-300">
      <div
        className={`w-full max-w-7xl rounded-2xl border transition-all duration-300 flex items-center justify-between px-5 sm:px-8 py-3.5 sm:py-4 gap-4 relative ${scrolled
          ? "bg-[#0c0e17]/85 backdrop-blur-2xl border-white/15 shadow-[0_10px_30px_rgba(0,0,0,0.8)]"
          : "bg-slate-900/60 backdrop-blur-xl border-white/10 shadow-lg"
          }`}
      >
        {/* Brand Logo */}
        <Link href="/" className="flex items-center group transition-transform duration-300 hover:scale-105">
          <BrightCastLogo size="md" />
        </Link>

        {/* Navigation - Center */}
        <nav className="hidden lg:flex items-center gap-1.5 absolute left-1/2 -translate-x-1/2">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="px-4 py-2 text-[12px] font-semibold tracking-wider uppercase whitespace-nowrap text-slate-200 hover:text-amber-300 hover:bg-white/10 rounded-xl transition-all duration-200 relative group flex items-center gap-1.5"
            >
              <span>{link.label}</span>
              <span className="absolute bottom-0 left-1/2 w-0 h-0.5 bg-gradient-to-r from-amber-400 to-cyan-400 group-hover:w-3/4 group-hover:left-1/8 transition-all duration-300 rounded-full" />
            </Link>
          ))}
        </nav>

        {/* Action Button & Language Switcher - Right */}
        <div className="flex items-center gap-3 ml-auto lg:ml-0 z-10">
          <LanguageSwitcher />

          <div className="hidden sm:block">
            <Button
              asChild
              className="rounded-xl bg-gradient-to-r from-amber-500 via-amber-400 to-yellow-500 hover:from-amber-400 hover:to-amber-600 text-slate-950 font-bold px-5 py-2.5 shadow-[0_0_20px_rgba(245,158,11,0.35)] hover:shadow-[0_0_30px_rgba(245,158,11,0.6)] transition-all duration-300 flex items-center gap-2 group text-xs"
            >
              <a href="#contact">
                <span>{t("nav_counsel_btn")}</span>
                <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </Button>
          </div>
        </div>

        {/* Mobile Navigation Trigger */}
        <div className="lg:hidden flex items-center gap-2">
          <Sheet>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="h-10 w-10 text-white hover:bg-white/10 border border-white/15 rounded-xl"
              >
                <Menu className="h-5 w-5" />
                <span className="sr-only">Open menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="bg-[#0b0d17]/95 backdrop-blur-2xl border-l border-white/15 p-6 w-80 flex flex-col justify-between text-white">
              <div className="space-y-8">
                {/* Drawer Header */}
                <div className="pt-2 pb-6 border-b border-white/10 flex items-center justify-between">
                  <BrightCastLogo size="md" />
                </div>

                {/* Nav Links */}
                <nav className="flex flex-col gap-2">
                  {navLinks.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      className="flex items-center justify-between px-4 py-3 rounded-xl hover:bg-amber-500/10 hover:text-amber-400 text-slate-200 font-medium transition-all group text-sm"
                    >
                      <span>{link.label}</span>
                      <ChevronRight className="w-4 h-4 text-slate-500 group-hover:text-amber-400 group-hover:translate-x-1 transition-all" />
                    </Link>
                  ))}
                </nav>
              </div>

              {/* Drawer Bottom CTA */}
              <div className="pt-6 border-t border-white/10 space-y-3">
                <Button
                  asChild
                  className="w-full rounded-xl bg-gradient-to-r from-amber-500 to-yellow-400 text-black font-bold py-6 shadow-lg shadow-amber-500/20"
                >
                  <a href="#contact" className="flex items-center justify-center gap-2 text-sm">
                    <Sparkles className="w-5 h-5" />
                    <span>Executive Consultation</span>
                  </a>
                </Button>
                <p className="text-center text-xs text-slate-400">
                  Bright Cast Agency • Guidance & Leadership
                </p>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  )
}
