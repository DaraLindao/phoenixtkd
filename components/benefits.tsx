"use client"

import { useEffect, useRef, useState } from "react"
import { cn } from "@/lib/utils"
import { Shield, Dumbbell, Brain, Users, Heart, Zap } from "lucide-react"
import { TiltCard } from "@/components/ui/tilt-card"

const benefits = [
  {
    icon: Shield,
    title: "Defesa Pessoal",
    description: "Aprenda técnicas eficazes de autodefesa e ganhe confiança para qualquer situação.",
  },
  {
    icon: Dumbbell,
    title: "Condicionamento Físico",
    description: "Desenvolva força, flexibilidade, resistência e coordenação motora completa.",
  },
  {
    icon: Brain,
    title: "Foco Mental",
    description: "Melhore concentração, disciplina e controle emocional através da prática.",
  },
  {
    icon: Users,
    title: "Vida Social",
    description: "Faça amizades, trabalhe em equipe e construa relacionamentos duradouros.",
  },
  {
    icon: Heart,
    title: "Saúde & Bem-estar",
    description: "Combata o estresse, melhore a postura e eleve sua qualidade de vida.",
  },
  {
    icon: Zap,
    title: "Autoconfiança",
    description: "Supere limites, conquiste objetivos e acredite no seu potencial máximo.",
  },
]

export function Benefits() {
  const sectionRef = useRef<HTMLElement>(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 },
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section
      ref={sectionRef}
      id="beneficios"
      className="py-24 lg:py-32 bg-gradient-to-b from-background via-phoenix-red/5 to-background"
    >
      <div className="container mx-auto px-4 lg:px-8">
        {/* Header */}
        <div
          className={cn(
            "text-center max-w-3xl mx-auto mb-16 transition-all duration-1000",
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8",
          )}
        >
          <span className="inline-block text-sm font-semibold text-phoenix-orange uppercase tracking-wider mb-4">
            Por que Taekwondo?
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 text-pretty">
            Benefícios que Transformam <span className="phoenix-gradient-text">Vidas</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            O Taekwondo vai muito além de chutes e socos. É uma filosofia de vida que desenvolve corpo, mente e
            espírito.
          </p>
        </div>

        {/* Benefits Grid - Now using TiltCard for 3D tilt effect */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {benefits.map((benefit, index) => (
            <TiltCard
              key={benefit.title}
              maxTilt={8}
              className={cn("group", isVisible && "animate-slide-up-fade")}
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="relative p-8 rounded-2xl bg-card border border-border transition-all duration-500 hover:border-phoenix-orange/50 hover:shadow-xl h-full">
                {/* Glow Effect on Hover */}
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-phoenix-yellow/10 via-phoenix-orange/10 to-phoenix-red/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                <div className="relative">
                  {/* Icon with glow pulse on hover */}
                  <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-phoenix-yellow/20 to-phoenix-orange/20 flex items-center justify-center mb-6 transition-all duration-300 group-hover:scale-110 group-hover:animate-glow-pulse">
                    <benefit.icon className="w-7 h-7 text-phoenix-orange" />
                  </div>

                  {/* Content */}
                  <h3 className="text-xl font-bold mb-3 transition-colors group-hover:text-primary">{benefit.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{benefit.description}</p>
                </div>
              </div>
            </TiltCard>
          ))}
        </div>
      </div>
    </section>
  )
}
