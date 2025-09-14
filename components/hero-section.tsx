"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight, Anchor, ChevronLeft, ChevronRight } from "lucide-react"
import { useState, useEffect } from "react"

interface HeroSectionProps {
  onOpenForm: () => void
}

const heroImages = [
  {
    url: "/large-cruise-ship-sailing-on-blue-ocean-waters-pro.jpg",
    title: "Luxury Cruise Ships",
    subtitle: "Experience world-class hospitality at sea",
  },
  {
    url: "/merchant-navy-officers-on-ship-bridge-navigation-e.jpg",
    title: "Navigation Excellence",
    subtitle: "Master the art of maritime navigation",
  },
  {
    url: "/merchant-navy-training-classroom-with-students-lea.jpg",
    title: "Professional Training",
    subtitle: "World-class education and certification",
  },
  {
    url: "/cargo-ship-at-port-with-containers.jpg",
    title: "Global Commerce",
    subtitle: "Be part of international trade operations",
  },
]

export function HeroSection({ onOpenForm }: HeroSectionProps) {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [isAutoPlaying, setIsAutoPlaying] = useState(true)

  useEffect(() => {
    if (!isAutoPlaying) return

    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroImages.length)
    }, 5000)

    return () => clearInterval(interval)
  }, [isAutoPlaying])

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % heroImages.length)
    setIsAutoPlaying(false)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + heroImages.length) % heroImages.length)
    setIsAutoPlaying(false)
  }

  const goToSlide = (index: number) => {
    setCurrentSlide(index)
    setIsAutoPlaying(false)
  }

  return (
    <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0">
        {heroImages.map((image, index) => (
          <div
            key={index}
            className={`absolute inset-0 bg-cover bg-center bg-no-repeat bg-slate-800 transition-opacity duration-1000 ${
              index === currentSlide ? "opacity-100" : "opacity-0"
            }`}
            style={{
              backgroundImage: `url('${image.url}')`,
            }}
          >
            <div className="absolute inset-0 bg-gradient-to-r from-slate-900/90 via-primary/80 to-secondary/80"></div>
          </div>
        ))}
      </div>

      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-20 bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-full p-3 transition-all duration-300 group"
        aria-label="Previous slide"
      >
        <ChevronLeft className="w-6 h-6 text-white group-hover:scale-110 transition-transform" />
      </button>

      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-20 bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-full p-3 transition-all duration-300 group"
        aria-label="Next slide"
      >
        <ChevronRight className="w-6 h-6 text-white group-hover:scale-110 transition-transform" />
      </button>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex space-x-3">
        {heroImages.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              index === currentSlide ? "bg-white scale-125" : "bg-white/50 hover:bg-white/75"
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>

      {/* Content */}
      <div className="relative z-10 text-center text-white px-4 max-w-4xl mx-auto">
        <div className="animate-fade-in-up">
          <Anchor className="w-12 h-12 mx-auto mb-4 text-white drop-shadow-lg animate-pulse" />
          <h1 className="text-3xl md:text-5xl font-bold mb-4 text-balance drop-shadow-lg">
            Apply for Merchant Navy 2025
          </h1>
          <p className="text-lg md:text-xl mb-3 text-pretty opacity-90 drop-shadow-md transition-all duration-500">
            {heroImages[currentSlide].subtitle}
          </p>
          <p className="text-base md:text-lg mb-6 text-pretty opacity-80 drop-shadow-md">
            Kickstart your career with the Merchant Navy – Apply now and set sail towards a prestigious future!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              size="lg"
              onClick={onOpenForm}
              className="bg-white text-primary hover:bg-white/90 hover:scale-105 text-lg px-8 py-4 animate-bounce-custom shadow-lg transition-transform duration-300"
            >
              Apply Now <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-white text-white hover:bg-white hover:text-primary hover:scale-105 text-lg px-8 py-4 bg-transparent shadow-lg transition-all duration-300"
              onClick={() => document.getElementById("benefits")?.scrollIntoView({ behavior: "smooth" })}
            >
              Learn More
            </Button>
          </div>
        </div>

     
      </div>
    </section>
  )
}
