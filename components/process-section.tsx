"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ArrowRight, FileText, Users, GraduationCap, Ship, Award } from "lucide-react"

const steps = [
  {
    number: "1",
    icon: FileText,
    title: "Apply Online",
    description: "Fill out the application form with your details and submit required documents.",
  },
  {
    number: "2",
    icon: Users,
    title: "Interview Process",
    description: "Attend the interview and counseling session with our maritime experts.",
  },
  {
    number: "3",
    icon: GraduationCap,
    title: "Training Program",
    description: "Complete the comprehensive training program at approved maritime institutes.",
  },
  {
    number: "4",
    icon: Ship,
    title: "Sea Training",
    description: "Gain practical experience through on-board training on merchant vessels.",
  },
  {
    number: "5",
    icon: Award,
    title: "Career Launch",
    description: "Start your prestigious career in the Merchant Navy with competitive salary.",
  },
]

interface ProcessSectionProps {
  onOpenForm?: () => void
}

export function ProcessSection({ onOpenForm }: ProcessSectionProps) {
  const handleApplyClick = () => {
    if (onOpenForm) {
      onOpenForm()
    } else {
      document.getElementById("application-form")?.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <section id="process" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">How To Join?</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Follow these simple steps to start your journey in the Merchant Navy
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-12">
          {steps.map((step, index) => (
            <div key={index} className="relative">
              <Card className="text-center hover:shadow-lg transition-all duration-300 hover:-translate-y-2">
                <CardContent className="p-6">
                  <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4 text-primary-foreground font-bold text-xl">
                    {step.number}
                  </div>
                  <step.icon className="w-8 h-8 text-primary mx-auto mb-3" />
                  <h3 className="font-semibold mb-2">{step.title}</h3>
                  <p className="text-sm text-muted-foreground text-pretty">{step.description}</p>
                </CardContent>
              </Card>

              {/* Arrow for desktop */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-1/2 -right-4 transform -translate-y-1/2">
                  <ArrowRight className="w-6 h-6 text-primary" />
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Training Images */}
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          <div className="relative rounded-lg overflow-hidden">
            <img src="/merchant-navy-training-classroom-with-students-lea.jpg" alt="Merchant Navy Training" className="w-full h-64 object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent flex items-end">
              <p className="text-white p-4 font-semibold">Professional Training Programs</p>
            </div>
          </div>
          <div className="relative rounded-lg overflow-hidden">
            <img src="/merchant-navy-officers-on-ship-bridge-navigation-e.jpg" alt="Ship Navigation Training" className="w-full h-64 object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent flex items-end">
              <p className="text-white p-4 font-semibold">Hands-on Ship Experience</p>
            </div>
          </div>
        </div>

        <div className="text-center">
          <Button size="lg" onClick={handleApplyClick} className="text-lg px-8 py-4">
            Apply Now <ArrowRight className="ml-2 w-5 h-5" />
          </Button>
        </div>
      </div>
    </section>
  )
}
