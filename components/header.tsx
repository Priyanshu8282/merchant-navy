"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Menu, X, Globe } from "lucide-react"

interface HeaderProps {
  onOpenForm: () => void
}

export function Header({ onOpenForm }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  useEffect(() => {
    // Add Google Translate script
    const script = document.createElement("script")
    script.src = "https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit"
    script.async = true
    document.head.appendChild(script)

    // Initialize Google Translate
    window.googleTranslateElementInit = () => {
      new window.google.translate.TranslateElement(
        {
          pageLanguage: "en",
          includedLanguages: "en,hi,bn,ta,te,ml,kn,gu,mr,pa,or,as,ur",
          layout: window.google.translate.TranslateElement.InlineLayout.SIMPLE,
          autoDisplay: false,
        },
        "google_translate_element",
      )
    }

    return () => {
      document.head.removeChild(script)
    }
  }, [])

  const handleApplyClick = () => {
    onOpenForm()
    setIsMobileMenuOpen(false)
  }

  return (
    <header
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled ? "bg-white/95 backdrop-blur-sm shadow-md" : "bg-transparent"
      }`}
    >
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-lg">MN</span>
            </div>
            <div>
              <h1 className={`text-xl font-bold ${isScrolled ? "text-gray-900" : "text-white drop-shadow-lg"}`}>
                Merchant Navy
              </h1>
              <p className={`text-sm ${isScrolled ? "text-gray-600" : "text-white/90 drop-shadow-md"}`}>
                Career Portal 2025
              </p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-6">
            <a
              href="#benefits"
              className={`hover:text-primary transition-colors ${
                isScrolled ? "text-gray-900" : "text-white drop-shadow-md"
              }`}
            >
              Benefits
            </a>
            <a
              href="#eligibility"
              className={`hover:text-primary transition-colors ${
                isScrolled ? "text-gray-900" : "text-white drop-shadow-md"
              }`}
            >
              Eligibility
            </a>
            <a
              href="#process"
              className={`hover:text-primary transition-colors ${
                isScrolled ? "text-gray-900" : "text-white drop-shadow-md"
              }`}
            >
              Process
            </a>
            <a
              href="#apply"
              className={`hover:text-primary transition-colors ${
                isScrolled ? "text-gray-900" : "text-white drop-shadow-md"
              }`}
            >
              Apply
            </a>
            <div className="flex items-center space-x-1">
              <Globe className={`w-4 h-4 ${isScrolled ? "text-gray-600" : "text-white/80"}`} />
              <div id="google_translate_element" className="google-translate-compact"></div>
            </div>
            <Button onClick={handleApplyClick} className="animate-bounce-custom">
              Apply Now
            </Button>
          </nav>

          {/* Mobile Menu Button */}
          <button className="md:hidden" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
            {isMobileMenuOpen ? (
              <X size={24} className={isScrolled ? "text-gray-900" : "text-white"} />
            ) : (
              <Menu size={24} className={isScrolled ? "text-gray-900" : "text-white"} />
            )}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <nav className={`md:hidden mt-4 pb-4 border-t ${isScrolled ? "border-gray-200" : "border-white/20"}`}>
            <div className="flex flex-col space-y-4 pt-4">
              <a
                href="#benefits"
                className={`hover:text-primary transition-colors ${isScrolled ? "text-gray-900" : "text-white"}`}
              >
                Benefits
              </a>
              <a
                href="#eligibility"
                className={`hover:text-primary transition-colors ${isScrolled ? "text-gray-900" : "text-white"}`}
              >
                Eligibility
              </a>
              <a
                href="#process"
                className={`hover:text-primary transition-colors ${isScrolled ? "text-gray-900" : "text-white"}`}
              >
                Process
              </a>
              <a
                href="#apply"
                className={`hover:text-primary transition-colors ${isScrolled ? "text-gray-900" : "text-white"}`}
              >
                Apply
              </a>
              <div className="flex items-center space-x-2">
                <Globe className={`w-4 h-4 ${isScrolled ? "text-gray-600" : "text-white/80"}`} />
                <span className={`text-sm ${isScrolled ? "text-gray-600" : "text-white/90"}`}>Translate:</span>
                <div id="google_translate_element_mobile" className="google-translate-compact"></div>
              </div>
              <Button onClick={handleApplyClick} className="w-full">
                Apply Now
              </Button>
            </div>
          </nav>
        )}
      </div>
    </header>
  )
}
