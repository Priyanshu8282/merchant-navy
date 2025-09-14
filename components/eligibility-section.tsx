"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { CheckCircle, GraduationCap, Heart, Calendar } from "lucide-react"

const salaryRanges = [
  {
    position: "Deck Cadet",
    salary: "₹30,000 - ₹60,000",
    description: "Starting position with comprehensive training",
  },
  {
    position: "3rd Officer",
    salary: "₹4 - ₹10 lakhs",
    description: "Junior officer role with growing responsibilities",
  },
  {
    position: "2nd Officer",
    salary: "Similar to 3rd Officer",
    description: "Enhanced duties with potential for increases",
  },
  {
    position: "Chief Officer",
    salary: "Higher salary bracket",
    description: "Senior position with significant responsibilities",
  },
  {
    position: "Captain",
    salary: "₹20+ lakhs",
    description: "Highest rank with maximum earning potential",
  },
]

export function EligibilitySection() {
  return (
    <section id="eligibility" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Eligibility Requirements */}
          <div>
            <div className="flex items-center mb-6">
              <img
                src="/merchant-navy-officer-in-uniform-saluting.jpg"
                alt="Merchant Navy Officer"
                className="w-24 h-24 rounded-full object-cover mr-4"
              />
              <div>
                <h2 className="text-3xl font-bold mb-2">Eligibility Criteria</h2>
                <p className="text-muted-foreground">Check if you qualify for Merchant Navy</p>
              </div>
            </div>

            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <GraduationCap className="w-5 h-5 mr-2 text-primary" />
                    Minimum Qualification
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p>10th Pass, 12th Pass with any one stream (Art, Commerce, Science)</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Calendar className="w-5 h-5 mr-2 text-primary" />
                    Age Requirement
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p>17.5 to 26.5 Years</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Heart className="w-5 h-5 mr-2 text-primary" />
                    Medical Fitness
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p>Fit and no color blindness</p>
                </CardContent>
              </Card>

              <div className="bg-primary/10 p-4 rounded-lg">
                <p className="text-sm font-medium text-primary">
                  <CheckCircle className="w-4 h-4 inline mr-2" />
                  Note: Male only with age limit 17.5-26.5yrs
                </p>
              </div>
            </div>
          </div>

          {/* Salary Information */}
          <div>
            <h2 className="text-3xl font-bold mb-6">After Join Merchant Navy Salary</h2>

            <div className="space-y-4">
              {salaryRanges.map((item, index) => (
                <Card key={index} className="hover:shadow-md transition-shadow">
                  <CardContent className="p-4">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="font-semibold text-lg">{item.position}</h3>
                      <span className="text-primary font-bold">{item.salary}</span>
                    </div>
                    <p className="text-sm text-muted-foreground">{item.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>

          
          </div>
        </div>
      </div>
    </section>
  )
}
