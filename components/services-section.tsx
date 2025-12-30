import { GraduationCap, School, Calendar, TrendingUp } from "lucide-react"

export function ServicesSection() {
  const services = [
    {
      title: "Tertiary Education Consultancy",
      description: "Offering course advisory, Career counseling and student recruitment.",
      icon: GraduationCap,
      color: "text-blue-600",
      bgColor: "bg-blue-50",
    },
    {
      title: "Learning Centers",
      description: "We bring the education to our prospective client by strategic collaboration with reputed and renowned universities worldwide. We specialize in tailor-made corporate training and executive education.",
      icon: School,
      color: "text-purple-600",
      bgColor: "bg-purple-50",
    },
    {
      title: "Event Management for Higher Education",
      description: "We organize education fair for higher Education institutions and prospective students who want to further their education.",
      icon: Calendar,
      color: "text-green-600",
      bgColor: "bg-green-50",
    },
    {
      title: "Business Solution Consultancy",
      description: "We assist other business owners that their business are facing the downward spiral with formulas or solution to revive it.",
      icon: TrendingUp,
      color: "text-orange-600",
      bgColor: "bg-orange-50",
    },
  ]

  return (
    <section id="services" className="py-16 sm:py-20 bg-gradient-to-b from-neutral-50 via-white to-neutral-50 scroll-mt-20">
      <div className="container mx-auto px-4">
        {/* Section Title */}
        <div className="text-center mb-12">
          <h2 className="text-4xl font-extrabold tracking-tight text-neutral-900 sm:text-5xl mb-4">
            Our <span className="text-lime-500">Services</span>
          </h2>
          <p className="text-lg text-neutral-600 max-w-2xl mx-auto">
            Comprehensive solutions for education and business growth
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-6xl mx-auto">
          {services.map((service, index) => {
            const Icon = service.icon
            return (
              <div
                key={index}
                className="bg-white rounded-2xl p-6 sm:p-8 border border-neutral-200 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
              >
                <div className={`${service.bgColor} w-16 h-16 rounded-xl flex items-center justify-center mb-6`}>
                  <Icon className={`${service.color} w-8 h-8`} />
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-neutral-900 mb-4">
                  {service.title}
                </h3>
                <p className="text-neutral-600 leading-relaxed text-sm sm:text-base">
                  {service.description}
                </p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

