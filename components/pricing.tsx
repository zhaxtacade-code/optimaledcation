"use client"

import Image from "next/image"
import { Card, CardContent } from "@/components/ui/card"

type PersonInfo = {
  name: string
  role: string
  description: string
  image: string
}

const people: PersonInfo[] = [
  {
    name: "Faysal Xuseen Mire",
    role: "Director Group Public Relations, Golis Telecom",
    description: "More than 26 years working experience in Corporate industry. Started his career in Dahabshiil Badhan managing cash and remittance activities. Joined Golis Telecom Somalia, the largest Telecom in Somalia as site Manager in 2003. Currently Director Group Public Relations of Golis Telecom. Completed Masters of Business Administration and Masters of Education.",
    image: "/Faysal Xuseen Mire.jpeg",
  },
  {
    name: "Dr. Salah Adam Khalifah Idris",
    role: "Lecturer, SIMAD University",
    description: "Researcher, trainer and lecturer with more than 22 years of experience in Education. Besides teaching, Dr. Salah Adam Khalifah Idris is also a corporate Trainer with experience in both corporate and education fields. Currently working as Lecturer in SIMAD University.",
    image: "/SALAH_ADAM_KHALIFAH_IDRIS-removebg-preview.png",
  },
  {
    name: "Dr. Abdullahi Abdi Shabel",
    role: "Managing Partner, Raa'id Law Firm",
    description: "Seasoned legal scholar and professional with extensive experience in law, education, and human resource management. Holds a Ph.D. in Law from the International University of Africa, with a focus on criminal responsibility for administrative corruption in Somali law. Over two decades of experience in leadership roles, including as Legal Office Director and Human Resource Director at Golis Telecom Somalia, and as a lecturer and Board of Trustees member at East Africa University.",
    image: "/Dr._ABDULLAHI_ABDI_SHABEL-removebg-preview.png",
  },
]

export function Pricing() {
  return (
    <section id="team" className="py-16 sm:py-20 bg-gradient-to-b from-neutral-50 via-white to-neutral-50">
      <div className="container mx-auto px-4">
        {/* Section Title */}
        <div className="text-center mb-12">
          <h2 className="text-4xl font-extrabold tracking-tight text-neutral-900 sm:text-5xl mb-4">
            Our <span className="text-lime-500">Team</span>
          </h2>
          <p className="text-lg text-neutral-600 max-w-2xl mx-auto">
            Meet our team of experts
          </p>
        </div>

        {/* People Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {people.map((person, index) => (
            <Card
              key={index}
              className="bg-white rounded-2xl overflow-hidden border border-neutral-200 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
            >
              <div className="relative w-full h-80 bg-white overflow-hidden flex items-center justify-center">
                <Image
                  src={person.image}
                  alt={person.name}
                  fill
                  className={index === 1 ? "object-contain" : "object-cover object-top"}
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
              </div>
              <CardContent className="p-6 sm:p-8">
                <h3 className="text-xl sm:text-2xl font-bold text-neutral-900 mb-3">{person.name}</h3>
                <p className="text-lime-600 font-semibold mb-4 text-sm sm:text-base">{person.role}</p>
                <p className="text-neutral-600 leading-relaxed text-sm sm:text-base">{person.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
