"use client"

import { useEffect, useRef, useState } from "react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Instagram, MessageCircle, Award, GraduationCap } from "lucide-react"
import { MagneticButton } from "@/components/ui/magnetic-button"
import { RippleButton } from "@/components/ui/ripple-button"

export function Professor() {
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
    <section
      ref={sectionRef}
      id="professor"
      className="py-24 lg:py-32 bg-gradient-to-b from-secondary/30 to-background relative overflow-hidden"
    >
      {/* Background Decoration */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-phoenix-orange/5 to-transparent" />

      <div className="container mx-auto px-4 lg:px-8 relative">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Content Side */}
          <div
            className={cn(
              "order-2 lg:order-1 transition-all duration-1000",
              isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-12",
            )}
          >
            <span className="inline-block text-sm font-semibold text-phoenix-orange uppercase tracking-wider mb-4">
              Conheça o Mestre
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
              Professor <span className="phoenix-gradient-text">Luiz Gabriel</span>
            </h2>
            <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
              Com mais de uma década dedicada ao Taekwondo, o Professor Luiz Gabriel é referência em Campo Mourão. Sua
              paixão pelo ensino e compromisso com o desenvolvimento integral de seus alunos fazem do PHOENIX um dojo
              único.
            </p>

            {/* Credentials */}
            <div className="flex flex-wrap gap-4 mb-8">
              {[
                { icon: GraduationCap, text: "Faixa Preta 3º Dan" },
                { icon: Award, text: "Instrutor Certificado" },
              ].map((item) => (
                <div
                  key={item.text}
                  className="flex items-center gap-2 px-4 py-2 rounded-full bg-secondary border border-border hover:border-phoenix-orange/50 transition-all duration-300"
                >
                  <item.icon className="w-4 h-4 text-phoenix-orange" />
                  <span className="text-sm font-medium">{item.text}</span>
                </div>
              ))}
            </div>

            <p className="text-muted-foreground mb-8 leading-relaxed">
              Sua metodologia combina técnicas tradicionais com abordagens modernas, criando um ambiente onde cada aluno
              pode evoluir em seu próprio ritmo, sempre buscando a excelência.
            </p>

            {/* Social Links - Added magnetic effect */}
            <div className="flex flex-wrap gap-4">
              <MagneticButton strength={25}>
                <a href="https://wa.me/5543991536202" target="_blank" rel="noopener noreferrer">
                  <RippleButton className="bg-gradient-to-r from-phoenix-orange to-phoenix-red hover:from-phoenix-red hover:to-phoenix-deep text-primary-foreground gap-2 group">
                    <MessageCircle className="w-4 h-4 transition-transform group-hover:rotate-12" />
                    Fale com o Professor
                  </RippleButton>
                </a>
              </MagneticButton>

              <MagneticButton strength={25}>
                <a href="https://www.instagram.com/taekwondocm/" target="_blank" rel="noopener noreferrer">
                  <Button
                    variant="outline"
                    className="border-2 border-phoenix-orange/50 hover:border-phoenix-orange hover:bg-phoenix-orange/10 gap-2 group bg-transparent"
                  >
                    <Instagram className="w-4 h-4 transition-transform group-hover:scale-110" />
                    Instagram
                  </Button>
                </a>
              </MagneticButton>
            </div>
          </div>

          {/* Image Side */}
          <div
            className={cn(
              "order-1 lg:order-2 transition-all duration-1000 delay-200",
              isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-12",
            )}
          >
            <div className="relative">
              <div className="relative aspect-[3/4] max-w-md mx-auto rounded-2xl overflow-hidden shadow-2xl phoenix-glow animate-glow-pulse">
                <img
                  src="/images/foto-20do-20treinador.jpg"
                  alt="Professor Luiz Gabriel"
                  className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-phoenix-deep/80 via-transparent to-transparent" />

                {/* Name Badge */}
                <div className="absolute bottom-6 left-6 right-6">
                  <h3 className="text-2xl font-bold text-primary-foreground">Luiz Gabriel</h3>
                  <p className="text-primary-foreground/80">Fundador & Mestre</p>
                </div>
              </div>

              {/* Decorative Elements with float animation */}
              <div className="absolute -top-4 -right-4 w-24 h-24 rounded-full bg-gradient-to-br from-phoenix-yellow to-phoenix-orange opacity-30 blur-xl animate-float" />
              <div
                className="absolute -bottom-4 -left-4 w-32 h-32 rounded-full bg-gradient-to-br from-phoenix-orange to-phoenix-red opacity-30 blur-xl animate-float"
                style={{ animationDelay: "1s" }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
