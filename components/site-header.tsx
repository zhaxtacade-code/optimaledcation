"use client"

import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { Menu, HelpCircle, Info, ChevronDown, Building2, Package, Twitter, Instagram, Facebook } from "lucide-react"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"
import { useState } from "react"

export function SiteHeader() {
  const [servicesOpen, setServicesOpen] = useState(false)

  const services = [
    {
      href: "#programs",
      label: "Academic Programs",
      icon: Building2,
      description: "Comprehensive curricula for all levels",
    },
    {
      href: "#partnerships",
      label: "Global Partnerships",
      icon: Package,
      description: "Connecting schools worldwide",
    },
    {
      href: "#training",
      label: "Teacher Training",
      icon: HelpCircle,
      description: "Empowering educators for the future",
    },
  ]

  const links = [
    { href: "/", label: "Home", icon: Building2 },
    { href: "#about", label: "About Us", icon: Info },
    { href: "#team", label: "Board Of Governors", icon: Building2 },
    { href: "#services", label: "Services", icon: Package },
    { href: "#contact", label: "Contacts", icon: HelpCircle },
  ]

  return (
    <header className="fixed top-0 left-0 right-0 z-50 p-4 sm:p-6 flex justify-center">
      <div className="w-full max-w-7xl education-glass rounded-2xl border border-white/40 shadow-lg backdrop-blur-xl flex items-center justify-between px-4 sm:px-6 py-3 sm:py-4 gap-4 relative">
        {/* Logo - Left */}
        <Link href="/" className="flex items-center group flex-shrink-0 z-10">
          <div className="relative h-16 w-40 sm:h-16 sm:w-48 md:h-20 md:w-56 lg:h-24 lg:w-64 group-hover:scale-105 transition-transform duration-200">
            <Image
              src="/Screenshot_2025-12-30_144647-removebg-preview (1).png"
              alt="OPTIMAL EDUCATION NETWORK"
              width={256}
              height={96}
              className="h-full w-full object-contain"
              priority
              unoptimized
            />
          </div>
        </Link>

        {/* Navigation - Center */}
        <nav className="hidden lg:flex items-center gap-0 absolute left-1/2 -translate-x-1/2">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="px-4 py-2.5 text-base font-medium text-foreground/90 hover:text-primary hover:bg-white/10 rounded-lg transition-all duration-200 relative group"
            >
              {link.label}
              <span className="absolute bottom-0 left-1/2 w-0 h-0.5 bg-primary group-hover:w-3/4 group-hover:left-1/8 transition-all duration-200"></span>
            </Link>
          ))}
        </nav>

        {/* Social Media Icons - Right */}
        <div className="flex items-center gap-3 ml-auto z-10">
          <div
            className="h-9 w-9 rounded-full bg-white/10 flex items-center justify-center"
            aria-label="Twitter"
          >
            <Twitter className="h-5 w-5 text-foreground/80" />
          </div>
          <a
            href="https://www.instagram.com/oen.mogadishu/"
            target="_blank"
            rel="noopener noreferrer"
            className="h-9 w-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-all duration-200 hover:scale-110"
            aria-label="Instagram"
          >
            <Instagram className="h-5 w-5 text-foreground/80 hover:text-primary" />
          </a>
          <a
            href="https://www.facebook.com/optimaleducationnetwork/"
            target="_blank"
            rel="noopener noreferrer"
            className="h-9 w-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-all duration-200 hover:scale-110"
            aria-label="Facebook"
          >
            <Facebook className="h-5 w-5 text-foreground/80 hover:text-primary" />
          </a>
        </div>

        {/* Mobile Nav */}
        <div className="lg:hidden">
          <Sheet>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="h-9 w-9 text-foreground/80 hover:text-primary hover:bg-white/10 border-0"
              >
                <Menu className="h-5 w-5" />
                <span className="sr-only">Open menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="bg-white/95 backdrop-blur-xl border-l border-gray-200/50 p-0 w-72 flex flex-col">
              {/* Brand Header */}
              <div className="flex items-center justify-center gap-3 px-6 py-4 border-b border-gray-100/50">
                <div className="relative h-10 w-20 flex-shrink-0">
                  <Image
                    src="/Screenshot_2025-12-30_144647-removebg-preview (1).png"
                    alt="OPTIMAL EDUCATION NETWORK"
                    width={80}
                    height={40}
                    className="h-10 w-20 object-contain"
                    unoptimized
                  />
                </div>
              </div>

              {/* Nav Links */}
              <nav className="flex flex-col gap-0.5 mt-4 px-3 text-gray-700">
                {links.map((l) => (
                  <Link
                    key={l.href}
                    href={l.href}
                    className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-primary/5 hover:text-primary transition-all duration-200 group"
                  >
                    <l.icon className="h-4 w-4 text-gray-400 group-hover:text-primary transition-colors" />
                    <span className="text-sm font-medium">{l.label}</span>
                  </Link>
                ))}
                
                <Collapsible open={servicesOpen} onOpenChange={setServicesOpen} className="mt-2">
                  <CollapsibleTrigger className="flex items-center justify-between w-full px-4 py-3 rounded-lg hover:bg-primary/5 hover:text-primary transition-all duration-200 group">
                    <div className="flex items-center gap-3">
                      <Building2 className="h-4 w-4 text-gray-400 group-hover:text-primary transition-colors" />
                      <span className="text-sm font-medium">Services</span>
                    </div>
                    <ChevronDown
                      className={`h-4 w-4 text-gray-400 group-hover:text-primary transition-all duration-200 ${servicesOpen ? "rotate-180" : ""}`}
                    />
                  </CollapsibleTrigger>
                  <CollapsibleContent>
                    <div className="flex flex-col gap-1 mt-1 ml-7 pl-4 border-l-2 border-primary/20">
                      {services.map((service) => (
                        <Link
                          key={service.href}
                          href={service.href}
                          className="flex items-center gap-3 py-2.5 px-2 rounded-lg hover:bg-primary/5 hover:text-primary transition-all duration-200 group"
                        >
                          <service.icon className="h-4 w-4 text-gray-400 group-hover:text-primary transition-colors" />
                          <span className="text-sm">{service.label}</span>
                        </Link>
                      ))}
                    </div>
                  </CollapsibleContent>
                </Collapsible>
              </nav>

              {/* Social Media Icons at Bottom */}
              <div className="mt-auto border-t border-gray-100/50 p-6 bg-gray-50/50">
                <div className="flex items-center justify-center gap-4">
                  <div
                    className="h-10 w-10 rounded-full bg-white flex items-center justify-center"
                    aria-label="Twitter"
                  >
                    <Twitter className="h-5 w-5 text-gray-600" />
                  </div>
                  <a
                    href="https://www.instagram.com/oen.mogadishu/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="h-10 w-10 rounded-full bg-white hover:bg-primary/10 flex items-center justify-center transition-all duration-200 hover:scale-110"
                    aria-label="Instagram"
                  >
                    <Instagram className="h-5 w-5 text-gray-600 hover:text-primary" />
                  </a>
                  <a
                    href="https://www.facebook.com/optimaleducationnetwork/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="h-10 w-10 rounded-full bg-white hover:bg-primary/10 flex items-center justify-center transition-all duration-200 hover:scale-110"
                    aria-label="Facebook"
                  >
                    <Facebook className="h-5 w-5 text-gray-600 hover:text-primary" />
                  </a>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  )
}
