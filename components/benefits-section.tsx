"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Briefcase, Plane, Medal, Compass, DollarSign, Globe } from "lucide-react"
import { useEffect, useRef, useState } from "react"

const benefits = [
  {
    icon: Briefcase,
    title: "Career Growth",
    description:
      "Rapid career advancement with clear promotion pathways and leadership opportunities in the maritime industry.",
  },
  {
    icon: Globe,
    title: "International Travel",
    description:
      "Explore the world while working. Visit exotic ports and experience diverse cultures across the globe.",
  },
  {
    icon: Medal,
    title: "Prestigious Job",
    description: "Join an elite profession with high social status and respect in the maritime community.",
  },
  {
    icon: Compass,
    title: "Adventure & Experience",
    description: "Experience life at sea with unique challenges and adventures that land-based jobs cannot offer.",
  },
  {
    icon: DollarSign,
    title: "High Salary",
    description: "Competitive salary packages starting from ₹30,000 to ₹60,000 per month with tax-free benefits.",
  },
  {
    icon: Plane,
    title: "Free Travel & Accommodation",
    description: "Company-provided accommodation, meals, and travel expenses covered during your maritime career.",
  },
]

export function BenefitsSection() {
  const [visibleCards, setVisibleCards] = useState<number[]>([])
  const cardRefs = useRef<(HTMLDivElement | null)[]>([])

  useEffect(() => {
    const observers = cardRefs.current.map((ref, index) => {
      if (!ref) return null

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setVisibleCards((prev) => [...prev, index])
          }
        },
        { threshold: 0.1 },
      )

      observer.observe(ref)
      return observer
    })

    return () => {
      observers.forEach((observer) => observer?.disconnect())
    }
  }, [])

  return (
    <section id="benefits" className="py-20 bg-muted">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance animate-scale-in">
            Why Choose Merchant Navy?
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty animate-fade-in animate-delay-200">
            Discover the incredible benefits and opportunities that await you in the prestigious Merchant Navy career.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          <div className="relative overflow-hidden rounded-lg shadow-lg hover-lift animate-slide-in-left">
            <img
              src="/cargo-ship-at-port-with-containers.jpg"
              alt="Cargo ship at sea"
              className="w-full h-48 object-cover hover:scale-110 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300">
              <div className="absolute bottom-4 left-4 text-white">
                <h3 className="font-semibold">Global Commerce</h3>
                <p className="text-sm">International cargo operations</p>
              </div>
            </div>
          </div>
          <div className="relative overflow-hidden rounded-lg shadow-lg hover-lift animate-fade-in animate-delay-200">
            <img
              src="/merchant-navy-officers-on-ship-bridge-navigation-e.jpg"
              alt="Naval officer on bridge"
              className="w-full h-48 object-cover hover:scale-110 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300">
              <div className="absolute bottom-4 left-4 text-white">
                <h3 className="font-semibold">Navigation Excellence</h3>
                <p className="text-sm">Advanced bridge operations</p>
              </div>
            </div>
          </div>
          <div className="relative overflow-hidden rounded-lg shadow-lg hover-lift animate-slide-in-right animate-delay-300">
            <img
              src="/merchant-navy-training-classroom-with-students-lea.jpg"
              alt="International port"
              className="w-full h-48 object-cover hover:scale-110 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300">
              <div className="absolute bottom-4 left-4 text-white">
                <h3 className="font-semibold">Professional Training</h3>
                <p className="text-sm">World-class education</p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => (
            <Card
              key={index}
              ref={(el) => (cardRefs.current[index] = el)}
              className="group hover-lift hover-glow transition-all duration-500 animate-scale-in opacity-100"
            >
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-primary/20 group-hover:animate-float transition-all duration-300">
                  <benefit.icon className="w-8 h-8 text-primary group-hover:scale-110 transition-transform duration-300" />
                </div>
                <h3 className="text-xl font-semibold mb-3 group-hover:text-primary transition-colors duration-300">
                  {benefit.title}
                </h3>
                <p className="text-muted-foreground text-pretty group-hover:text-foreground transition-colors duration-300">
                  {benefit.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
