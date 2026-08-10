"use client"

import React from "react"
import Image from "next/image"
import { GraduationCap, School, Globe, Calendar, CheckCircle2, ArrowRight, BookOpen } from "lucide-react"

export function UniversityPartners() {
    const universityLogos = [
        {
            name: "ALFA University College",
            logo: "/alfa-university-college-logo-removebg-preview.png",
            region: "Malaysia & Global Alliance",
            specialty: "Design, Business & Tech",
        },
        {
            name: "Multimedia University (MMU)",
            logo: "/mmu.png",
            region: "Global Tech Pioneer",
            specialty: "Computer Science & Engineering",
        },
        {
            name: "MAHSA University",
            logo: "/mahsa.png",
            region: "International Medical Alliance",
            specialty: "Healthcare, Medicine & Science",
        },
        {
            name: "SEGi University & Colleges",
            logo: "/ea-inst-logo-segi-university-colleges.webp",
            region: "Global Education Network",
            specialty: "Business & Engineering",
        },
        {
            name: "Infrastructure University Kuala Lumpur",
            logo: "/iukl-university.webp",
            region: "Infrastructure & Technology",
            specialty: "Civil Engineering & Business",
        },
        {
            name: "UNIMY University",
            logo: "/university-malaysia-of-computer-science-and-engineering-unimy-removebg-preview.png",
            region: "Digital Technology",
            specialty: "AI & Software Engineering",
        },
        {
            name: "Universiti Teknologi MARA (UiTM)",
            logo: "/UiTM-logo-1-1024x432_sunxs6.png",
            region: "Chartered University",
            specialty: "Public Policy & Management",
        },
        {
            name: "University Cyberjaya",
            logo: "/cyberjaya.png",
            region: "Healthcare & Tech",
            specialty: "Pharmacy & Tech Innovation",
        },
    ]

    const universityServices = [
        {
            icon: GraduationCap,
            title: "Tertiary Education & University Admissions",
            subtitle: "Course Advisory & Direct Student Recruitment",
            description:
                "Providing expert guidance, career counseling, and direct admission pathways to accredited universities worldwide.",
            stats: "50+ Partner Institutions",
        },
        {
            icon: School,
            title: "University Learning Centers",
            subtitle: "Tailor-made Executive & Degree Certification",
            description:
                "Collaborating with reputed international universities to deliver executive education, corporate training, and accredited degree programs.",
            stats: "Global Accreditation",
        },
        {
            icon: Calendar,
            title: "Global Higher Education Fairs",
            subtitle: "Connecting Students with University Deans",
            description:
                "Organizing premier higher education expos, university fairs, and recruitment summits for prospective students and academic leaders.",
            stats: "Annual Expos & Summits",
        },
        {
            icon: BookOpen,
            title: "Academic & Executive Development",
            subtitle: "Scholarships & Professional Certification",
            description:
                "Linking professionals, researchers, and students with university scholarship programs, faculty development, and specialized courses.",
            stats: "10,000+ Students Guided",
        },
    ]

    return (
        <section id="partnerships" className="py-28 relative bg-[#07080e] border-t border-white/10">
            {/* Background Glow */}
            <div className="absolute top-1/2 left-0 w-96 h-96 bg-amber-500/10 blur-[160px] rounded-full pointer-events-none" />
            <div className="absolute bottom-0 right-0 w-96 h-96 bg-lime-500/10 blur-[160px] rounded-full pointer-events-none" />

            <div className="container mx-auto px-6 relative z-10">
                {/* Section Title */}
                <div className="text-center max-w-3xl mx-auto mb-20">
                    <p className="text-xs font-bold tracking-[0.25em] text-lime-400 uppercase mb-3 flex items-center justify-center gap-2">
                        <GraduationCap className="w-4 h-4 text-lime-400" />
                        <span>ACCREDITED HIGHER EDUCATION ALLIANCE</span>
                    </p>
                    <h2 className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight">
                        Our Official{" "}
                        <span className="bg-gradient-to-r from-lime-400 via-amber-400 to-yellow-400 bg-clip-text text-transparent font-serif italic">
                            University Partners
                        </span>
                    </h2>
                    <p className="text-slate-300 text-lg mt-4">
                        Bright Cast Agency collaborates with renowned international universities to deliver world-class higher education, student recruitment, and academic advisory.
                    </p>
                </div>

                {/* University Logos Grid (Matching User's Reference Image) */}
                <div>
                    <div className="flex items-center justify-between mb-8">
                        <h3 className="text-sm font-bold uppercase tracking-widest text-white flex items-center gap-2">
                            <School className="w-4 h-4 text-lime-400" />
                            <span>Chartered University Network</span>
                        </h3>
                        <span className="text-xs text-slate-400 font-medium">Direct Admissions & Scholarship Partners</span>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
                        {universityLogos.map((uni, idx) => (
                            <div
                                key={idx}
                                className="group relative rounded-2xl bg-white p-5 border border-white/20 shadow-md hover:shadow-xl hover:shadow-lime-500/20 hover:-translate-y-1 transition-all duration-300 flex flex-col items-center justify-center text-center"
                            >
                                <div className="relative w-full h-24 mb-3">
                                    <Image
                                        src={uni.logo}
                                        alt={uni.name}
                                        fill
                                        className="object-contain p-1 group-hover:scale-105 transition-transform duration-300"
                                        sizes="(max-width: 768px) 50vw, 25vw"
                                    />
                                </div>
                                <div className="w-full pt-3 border-t border-slate-100">
                                    <h4 className="text-xs font-bold text-slate-900 line-clamp-1">{uni.name}</h4>
                                    <p className="text-[10px] text-slate-500 font-medium mt-0.5">{uni.specialty}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

            </div>
        </section>
    )
}

