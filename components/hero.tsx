"use client"

import { useEffect, useRef, useState } from "react"
import { Button } from "@/components/ui/button"
import { ChevronDown, MessageCircle, Play } from "lucide-react"
import { MagneticButton } from "@/components/ui/magnetic-button"
import { RippleButton } from "@/components/ui/ripple-button"

export function Hero() {
  const heroRef = useRef<HTMLDivElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!heroRef.current || !contentRef.current) return

      const { clientX, clientY } = e
      const { innerWidth, innerHeight } = window

      const xPercent = (clientX / innerWidth - 0.5) * 2
      const yPercent = (clientY / innerHeight - 0.5) * 2

      setMousePosition({ x: xPercent, y: yPercent })
      contentRef.current.style.transform = `translate(${xPercent * 10}px, ${yPercent * 10}px)`
    }

    window.addEventListener("mousemove", handleMouseMove)
    return () => window.removeEventListener("mousemove", handleMouseMove)
  }, [])

  return (
    <section ref={heroRef} className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Gradient Background with parallax */}
      <div
        className="absolute inset-0 bg-gradient-to-br from-phoenix-yellow/20 via-phoenix-orange/30 to-phoenix-red/40 transition-transform duration-200"
        style={{
          transform: `translate(${mousePosition.x * -5}px, ${mousePosition.y * -5}px)`,
        }}
      />

      {/* Animated Background Elements with enhanced parallax */}
      <div className="absolute inset-0 overflow-hidden">
        <div
          className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-phoenix-yellow/20 blur-3xl animate-pulse"
          style={{
            transform: `translate(${mousePosition.x * 20}px, ${mousePosition.y * 20}px)`,
          }}
        />
        <div
          className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full bg-phoenix-orange/20 blur-3xl animate-pulse"
          style={{
            transform: `translate(${mousePosition.x * -15}px, ${mousePosition.y * -15}px)`,
            animationDelay: "1000ms",
          }}
        />
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-phoenix-red/10 blur-3xl animate-pulse"
          style={{
            transform: `translate(calc(-50% + ${mousePosition.x * 10}px), calc(-50% + ${mousePosition.y * 10}px))`,
            animationDelay: "500ms",
          }}
        />
      </div>

      {/* Content */}
      <div
        ref={contentRef}
        className="relative z-10 container mx-auto px-4 text-center transition-transform duration-200 ease-out"
      >
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary/80 backdrop-blur-sm border border-border mb-8 animate-slide-up-fade">
          <span className="w-2 h-2 rounded-full bg-phoenix-orange animate-pulse" />
          <span className="text-sm font-medium text-secondary-foreground">Matrículas Abertas</span>
        </div>

        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-6 animate-slide-up-fade animation-delay-100">
          <span className="block text-foreground">Renasça Mais</span>
          <span className="phoenix-gradient-text">Forte</span>
        </h1>

        <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 animate-slide-up-fade animation-delay-200 text-pretty">
          Descubra o poder do Taekwondo no dojo PHOENIX. Arte marcial, disciplina, autoconfiança e superação em Campo
          Mourão.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-slide-up-fade animation-delay-300">
          <MagneticButton strength={20}>
            <a href="https://wa.me/5543991536202" target="_blank" rel="noopener noreferrer">
              <RippleButton
                size="lg"
                className="bg-gradient-to-r from-phoenix-orange to-phoenix-red hover:from-phoenix-red hover:to-phoenix-deep text-primary-foreground shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105 gap-2 px-8 py-6 text-lg group animate-glow-pulse"
              >
                <MessageCircle className="w-5 h-5 transition-transform group-hover:rotate-12" />
                Agende uma Aula Grátis
              </RippleButton>
            </a>
          </MagneticButton>

          <MagneticButton strength={20}>
            <Button
              size="lg"
              variant="outline"
              className="border-2 border-phoenix-orange/50 hover:border-phoenix-orange hover:bg-phoenix-orange/10 gap-2 px-8 py-6 text-lg group bg-transparent"
            >
              <Play className="w-5 h-5 transition-transform group-hover:scale-110" />
              Conheça o Dojo
            </Button>
          </MagneticButton>
        </div>

        {/* Stats with float animation */}
        <div className="grid grid-cols-3 gap-8 max-w-xl mx-auto mt-16 animate-slide-up-fade animation-delay-500">
          {[
            { value: "10+", label: "Anos de Experiência" },
            { value: "50+", label: "Alunos Formados" },
            { value: "20+", label: "Medalhas" },
          ].map((stat, index) => (
            <div key={stat.label} className="text-center animate-float" style={{ animationDelay: `${index * 200}ms` }}>
              <p className="text-3xl md:text-4xl font-bold phoenix-gradient-text">{stat.value}</p>
              <p className="text-sm text-muted-foreground mt-1">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll Indicator with magnetic effect */}
      <MagneticButton strength={15} className="absolute bottom-8 left-1/2 -translate-x-1/2">
        <a
          href="#sobre"
          className="flex flex-col items-center gap-2 text-muted-foreground hover:text-primary transition-colors animate-bounce"
        >
          <span className="text-sm">Scroll</span>
          <ChevronDown className="w-5 h-5" />
        </a>
      </MagneticButton>
    </section>
  )
}
