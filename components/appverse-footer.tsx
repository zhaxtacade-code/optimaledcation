"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Instagram, Twitter, Youtube, MapPin, Phone, Mail } from "lucide-react"

interface FooterContent {
  tagline: string
  copyright: string
}

const defaultContent: FooterContent = {
  tagline: "Cultivating dreams through a global network of educational excellence and innovation.",
  copyright: "© 2025 — Optimal Education Network",
}

export function AppverseFooter() {
  const [content, setContent] = useState<FooterContent>(defaultContent)

  useEffect(() => {
    // Load content from localStorage
    const savedContent = localStorage.getItem("skitbit-content")
    if (savedContent) {
      try {
        const parsed = JSON.parse(savedContent)
        if (parsed.footer) {
          setContent(parsed.footer)
        }
      } catch (error) {
        console.error("Error parsing saved content:", error)
      }
    }
  }, [])

  return (
    <section className="bg-white text-foreground border-t border-border/50">
      {/* Contact CTA */}
      <div className="container mx-auto px-6 pt-20">
        <div className="flex flex-col items-center text-center max-w-2xl mx-auto">
          <h3 className="text-3xl md:text-5xl font-bold tracking-tight mb-6">
            Ready to <span className="text-primary italic font-serif">Cultivate</span> Your Future?
          </h3>
          <p className="text-muted-foreground mb-10 text-lg">
            Join a global community of learners and educators dedicated to excellence. Connect with us today to start
            your journey.
          </p>
          <Button
            asChild
            className="rounded-2xl bg-primary px-10 py-7 text-lg font-medium text-white shadow-xl shadow-primary/20 hover:bg-primary/90 transition-all"
          >
            <a href="https://wa.link/rc25na" target="_blank" rel="noopener noreferrer">
              Get in Touch
            </a>
          </Button>
        </div>
      </div>

      {/* Footer Content */}
      <footer className="container mx-auto px-6 py-20 mt-20">
        <div className="grid gap-12 md:grid-cols-[2fr_1fr]">
          {/* Brand */}
          <div className="space-y-6">
            <Link href="/" className="flex items-center group">
              <div className="relative h-40 w-40 sm:h-48 sm:w-48 md:h-56 md:w-56 lg:h-64 lg:w-64 xl:h-72 xl:w-72 group-hover:scale-105 transition-transform duration-200">
                <Image
                  src="/Screenshot_2025-12-30_144647-removebg-preview (1).png"
                  alt="OPTIMAL EDUCATION NETWORK"
                  width={288}
                  height={288}
                  className="h-full w-full object-contain"
                  priority
                />
              </div>
            </Link>
            <p className="text-muted-foreground leading-relaxed max-w-md">{content.tagline}</p>
            <div className="flex items-center gap-4">
              <div className="h-10 w-10 rounded-full bg-secondary flex items-center justify-center hover:bg-primary/10 transition-colors cursor-pointer">
                <Twitter className="h-5 w-5 text-primary" />
              </div>
              <div className="h-10 w-10 rounded-full bg-secondary flex items-center justify-center hover:bg-primary/10 transition-colors cursor-pointer">
                <Instagram className="h-5 w-5 text-primary" />
              </div>
              <div className="h-10 w-10 rounded-full bg-secondary flex items-center justify-center hover:bg-primary/10 transition-colors cursor-pointer">
                <Youtube className="h-5 w-5 text-primary" />
              </div>
            </div>
          </div>

          {/* Contact Information */}
          <div>
            <h5 className="font-bold text-sm uppercase tracking-widest mb-6">Contact</h5>
            <ul className="space-y-4 text-sm text-muted-foreground">
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                <span className="leading-relaxed">
                  P.O. Box 2170-00610 Mash Lodge, Room No.112 Captain Mungai Street, Eastleigh, Nairobi, Kenya
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-primary flex-shrink-0" />
                <a href="tel:+254700801595" className="hover:text-primary transition-colors">
                  +254 700 801595
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-primary flex-shrink-0" />
                <a href="mailto:info@optimal.education" className="hover:text-primary transition-colors">
                  info@optimal.education
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-primary flex-shrink-0" />
                <a href="mailto:oen.nbs@gmail.com" className="hover:text-primary transition-colors">
                  oen.nbs@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-20 pt-8 border-t border-border/50 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-muted-foreground">
          <p>{content.copyright}</p>
          <p className="font-medium text-primary/60 tracking-widest uppercase italic">Cultivate your Dreams</p>
        </div>
      </footer>
    </section>
  )
}
