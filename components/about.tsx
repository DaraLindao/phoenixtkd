"use client"

import { useEffect, useRef, useState } from "react"
import { cn } from "@/lib/utils"
import { Target, Users, Award, Heart } from "lucide-react"
import { TiltCard } from "@/components/ui/tilt-card"

const features = [
  {
    icon: Target,
    title: "Foco e Disciplina",
    description: "Desenvolva concentração e autocontrole através da prática milenar do Taekwondo.",
  },
  {
    icon: Users,
    title: "Comunidade Unida",
    description: "Faça parte de uma família de atletas que se apoiam e crescem juntos.",
  },
  {
    icon: Award,
    title: "Excelência",
    description: "Busque sempre a melhoria contínua e alcance seu potencial máximo.",
  },
  {
    icon: Heart,
    title: "Respeito",
    description: "Aprenda valores fundamentais que transcendem o tatame.",
  },
]

export function About() {
  const sectionRef = useRef<HTMLElement>(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.2 },
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section ref={sectionRef} id="sobre" className="py-24 lg:py-32 bg-gradient-to-b from-background to-secondary/30">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Image Side */}
          <div
            className={cn(
              "relative transition-all duration-1000",
              isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-12",
            )}
          >
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl group">
              <img
                src="/taekwondo-training-martial-arts-dojo.jpg"
                alt="Treino de Taekwondo"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-phoenix-deep/60 to-transparent" />
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 animate-shimmer" />
            </div>

            {/* Floating Badge with float animation */}
            <div className="absolute -bottom-6 -right-6 bg-card p-6 rounded-2xl shadow-xl border border-border animate-float">
              <p className="text-4xl font-bold phoenix-gradient-text">2025</p>
              <p className="text-sm text-muted-foreground">Fundado em</p>
            </div>
          </div>

          {/* Content Side */}
          <div
            className={cn(
              "transition-all duration-1000 delay-200",
              isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-12",
            )}
          >
            <span className="inline-block text-sm font-semibold text-phoenix-orange uppercase tracking-wider mb-4">
              Sobre o Dojo
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 text-pretty">
              Tradição e Modernidade no <span className="phoenix-gradient-text">Taekwondo</span>
            </h2>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              O dojo PHOENIX nasceu da paixão pelo Taekwondo e do desejo de compartilhar esta arte marcial milenar. Nossa
              missão é formar não apenas atletas, mas cidadãos íntegros, disciplinados e respeitosos.
            </p>
            <p className="text-lg text-muted-foreground mb-10 leading-relaxed">
              Com uma metodologia moderna aliada aos valores tradicionais, oferecemos um ambiente acolhedor para todas
              as idades e níveis de experiência.
            </p>

            {/* Features Grid - Now using TiltCard */}
            <div className="grid sm:grid-cols-2 gap-6">
              {features.map((feature, index) => (
                <TiltCard
                  key={feature.title}
                  maxTilt={6}
                  className={cn("group", isVisible && "animate-scale-in")}
                  style={{ animationDelay: `${(index + 3) * 100}ms` }}
                >
                  <div className="p-4 rounded-xl bg-card/50 border border-border hover:border-phoenix-orange/50 transition-all duration-300 hover:shadow-lg h-full">
                    <feature.icon className="w-8 h-8 text-phoenix-orange mb-3 transition-transform group-hover:scale-110" />
                    <h3 className="font-semibold mb-1">{feature.title}</h3>
                    <p className="text-sm text-muted-foreground">{feature.description}</p>
                  </div>
                </TiltCard>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
