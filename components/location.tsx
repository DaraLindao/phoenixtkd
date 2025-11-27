"use client"

import { useEffect, useRef, useState } from "react"
import { cn } from "@/lib/utils"
import { MapPin, Clock, Phone, Navigation } from "lucide-react"
import { Button } from "@/components/ui/button"

export function Location() {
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
      id="localizacao"
      className="py-24 lg:py-32 bg-gradient-to-b from-secondary/30 to-background"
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
            Onde Estamos
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
            Venha Nos <span className="phoenix-gradient-text">Visitar</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            O dojo PHOENIX está localizado em um espaço amplo e moderno em Campo Mourão.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Info Cards */}
          <div
            className={cn(
              "space-y-6 transition-all duration-1000",
              isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-12",
            )}
          >
            {/* Address Card */}
            <div className="p-6 rounded-2xl bg-card border border-border hover:border-phoenix-orange/50 transition-all duration-300 group">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-phoenix-yellow/20 to-phoenix-orange/20 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                  <MapPin className="w-6 h-6 text-phoenix-orange" />
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-1">Endereço</h3>
                  <p className="text-muted-foreground">
                    Rua Santa Cruz, 1391
                    <br />
                    Campo Mourão - PR
                  </p>
                </div>
              </div>
            </div>

            {/* Hours Card */}
            <div className="p-6 rounded-2xl bg-card border border-border hover:border-phoenix-orange/50 transition-all duration-300 group">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-phoenix-yellow/20 to-phoenix-orange/20 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                  <Clock className="w-6 h-6 text-phoenix-orange" />
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-1">Horários</h3>
                  <p className="text-muted-foreground">
                    Segunda a Sexta: 18h - 21h
                    <br />
                    Sábado: 9h - 12h
                  </p>
                </div>
              </div>
            </div>

            {/* Phone Card */}
            <div className="p-6 rounded-2xl bg-card border border-border hover:border-phoenix-orange/50 transition-all duration-300 group">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-phoenix-yellow/20 to-phoenix-orange/20 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                  <Phone className="w-6 h-6 text-phoenix-orange" />
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-1">Contato</h3>
                  <p className="text-muted-foreground">(43) 99153-6202</p>
                </div>
              </div>
            </div>

            {/* CTA Button */}
            <a
              href="https://www.google.com/maps/search/?api=1&query=Rua+Santa+Cruz+1391+Campo+Mourao"
              target="_blank"
              rel="noopener noreferrer"
              className="block"
            >
              <Button
                size="lg"
                className="w-full bg-gradient-to-r from-phoenix-orange to-phoenix-red hover:from-phoenix-red hover:to-phoenix-deep text-primary-foreground shadow-lg hover:shadow-xl transition-all duration-300 gap-2"
              >
                <Navigation className="w-5 h-5" />
                Ver Rota no Google Maps
              </Button>
            </a>
          </div>

          {/* Map */}
          <div
            className={cn(
              "transition-all duration-1000 delay-200",
              isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-12",
            )}
          >
            <div className="aspect-[4/3] lg:aspect-auto lg:h-full rounded-2xl overflow-hidden shadow-xl border border-border">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3657.5!2d-52.3833!3d-24.0458!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94eff5a1a1a1a1a1%3A0x0!2sRua%20Santa%20Cruz%2C%201391%20-%20Campo%20Mour%C3%A3o%2C%20PR!5e0!3m2!1spt-BR!2sbr!4v1699999999999!5m2!1spt-BR!2sbr"
                width="100%"
                height="100%"
                style={{ border: 0, minHeight: "400px" }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Localização PHOENIX Taekwondo"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
