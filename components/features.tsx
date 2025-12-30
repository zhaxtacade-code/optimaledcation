"use client"

import { useEffect, useState } from "react"
import Image from "next/image"
import { Globe, Briefcase, Target } from "lucide-react"

interface FeaturesContent {
  title: string
  subtitle: string
}

const defaultContent: FeaturesContent = {
  title: "What makes us the best studio for you.",
  subtitle: "Discover our unique approach to 3D animation",
}

export function Features() {
  const [content, setContent] = useState<FeaturesContent>(defaultContent)

  useEffect(() => {
    // Load content from localStorage
    const savedContent = localStorage.getItem("skitbit-content")
    if (savedContent) {
      try {
        const parsed = JSON.parse(savedContent)
        if (parsed.features) {
          setContent(parsed.features)
        }
      } catch (error) {
        console.error("Error parsing saved content:", error)
      }
    }
  }, [])

  return (
    <section id="programs" className="container mx-auto px-6 py-32 border-t border-border/50">
      <div className="max-w-4xl mb-20">
        <p className="text-sm font-bold tracking-widest text-primary uppercase mb-4">About Us</p>
        <h2 className="text-4xl md:text-6xl font-bold tracking-tight text-foreground">
          Optimal Education Network is a young and energetic global platform empowering people through educational tools, career counseling, and corporate training resources.
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {[
          {
            number: "01",
            title: "Optimal Education Network",
            description: "Optimal Education Network is a pioneer in making it feasible for people to fulfill their educational and career ambitions. supporting them in their journeys, uplift their careers, and much more, all at the comfort of our platform. Having internationally qualified and experienced personnel, we stay committed to building a prosperous present and empowered future for our valuable students that are pumped up as we simplify, recommend, and link them with the ideal course and university so that they can achieve success as they enjoy life to the fullest. We understand your unique needs and we're here for you.",
            image: "/global-education.jpg",
            icon: Globe,
          },
          {
            number: "02",
            title: "Optimal Education Network",
            description: "Our corporate training programs delivered with the industry's finest empower the client workforce to advance and achieve sustainable success in every component and dimension to become competent and concrete. Optimal Education Network plays a vital role by linking up executives and professionals with the support they need in development to help them reach the next level.",
            image: "/innovation-learning.jpg",
            icon: Briefcase,
          },
          {
            number: "03",
            title: "Our Mission & Vision",
            description: "OUR MISSION: To uplift the dreams of aspiring students and professionals and by providing an innovative and future ready learning ecosystem in order to cultivate knowledge while enabling them to seize the best opportunities and transform dreams into reality. To tailor empowered innovative experiences for organizations as we provide efficient and state-of-the-art services while inspiring people, preserving the essence of diversity, and nurturing long-term relationships so our clients reach their full potential socially and technically. OUR VISION: To be a renowned global educational network by creating learning opportunities where people can thrive and enjoy sustainable success.",
            image: "/teacher-training.jpg",
            icon: Target,
          },
        ].map((feature, i) => (
          <div key={i} className="group relative flex flex-col gap-6">
            <div className="relative aspect-[4/5] overflow-hidden rounded-3xl">
              <Image
                src={feature.image || "/placeholder.svg"}
                alt={feature.title}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <div className="absolute bottom-6 left-6 text-white">
                <span className="text-4xl font-serif italic opacity-50">{feature.number}</span>
              </div>
            </div>
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                {feature.icon && (
                  <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center">
                    <feature.icon className="h-6 w-6 text-primary" />
                  </div>
                )}
                <h3 className="text-2xl font-bold">{feature.title}</h3>
              </div>
              <div className="text-muted-foreground leading-relaxed space-y-4">
                {feature.description.includes("OUR MISSION:") ? (
                  <>
                    <div>
                      <p className="font-semibold text-foreground mb-2">OUR MISSION</p>
                      <p>{feature.description.split("OUR VISION:")[0].replace("OUR MISSION: ", "")}</p>
                    </div>
                    <div>
                      <p className="font-semibold text-foreground mb-2">OUR VISION</p>
                      <p>{feature.description.split("OUR VISION:")[1]}</p>
                    </div>
                  </>
                ) : (
                  <p>{feature.description}</p>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
