"use client"

import { useState, useEffect } from "react"
import { Menu, X, MessageCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { PhoenixLogo } from "@/components/phoenix-logo"

const navLinks = [
  { href: "#sobre", label: "Sobre" },
  { href: "#professor", label: "Professor" },
  { href: "#beneficios", label: "Benefícios" },
  { href: "#galeria", label: "Galeria" },
  { href: "#localizacao", label: "Localização" },
  { href: "#contato", label: "Contato" },
]

export function Header() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
        scrolled ? "bg-background/95 backdrop-blur-md shadow-lg border-b border-border" : "bg-transparent",
      )}
    >
      <div className="container mx-auto px-4 lg:px-8">
        <nav className="flex items-center justify-between h-20">
          {/* Logo */}
          <a href="#" className="flex items-center gap-3 group">
            <PhoenixLogo className="w-12 h-12 transition-transform duration-300 group-hover:scale-110" />
            <span className="text-2xl font-bold phoenix-gradient-text">PHOENIX</span>
          </a>

          {/* Desktop Navigation */}
          <ul className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="relative text-sm font-medium text-foreground/80 hover:text-primary transition-colors duration-300 py-2 group"
                >
                  {link.label}
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-phoenix-yellow via-phoenix-orange to-phoenix-red transition-all duration-300 group-hover:w-full" />
                </a>
              </li>
            ))}
          </ul>

          {/* WhatsApp Button */}
          <a href="https://wa.me/5543991536202" target="_blank" rel="noopener noreferrer" className="hidden lg:flex">
            <Button className="bg-gradient-to-r from-phoenix-orange to-phoenix-red hover:from-phoenix-red hover:to-phoenix-deep text-primary-foreground shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 gap-2">
              <MessageCircle className="w-4 h-4" />
              WhatsApp
            </Button>
          </a>

          {/* Mobile Menu Button */}
          <button className="lg:hidden p-2 text-foreground" onClick={() => setIsOpen(!isOpen)} aria-label="Toggle menu">
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </nav>

        {/* Mobile Navigation */}
        <div
          className={cn(
            "lg:hidden fixed inset-x-0 top-20 bg-background/98 backdrop-blur-lg border-b border-border transition-all duration-500 ease-out",
            isOpen ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-4 pointer-events-none",
          )}
        >
          <ul className="flex flex-col p-6 gap-4">
            {navLinks.map((link, index) => (
              <li
                key={link.href}
                style={{ transitionDelay: `${index * 50}ms` }}
                className={cn(
                  "transition-all duration-300",
                  isOpen ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-4",
                )}
              >
                <a
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="block text-lg font-medium text-foreground hover:text-primary transition-colors py-2"
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li className="pt-4">
              <a href="https://wa.me/5543991536202" target="_blank" rel="noopener noreferrer">
                <Button className="w-full bg-gradient-to-r from-phoenix-orange to-phoenix-red text-primary-foreground gap-2">
                  <MessageCircle className="w-4 h-4" />
                  WhatsApp
                </Button>
              </a>
            </li>
          </ul>
        </div>
      </div>
    </header>
  )
}
