"use client"

import { useState, useEffect, useRef } from "react"
import { cn } from "@/lib/utils"
import { X, ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { TiltCard } from "@/components/ui/tilt-card"

// Para alterar as fotos, basta trocar as URLs abaixo pelas novas URLs das imagens
const galleryImages = [
  {
    src: "/images/gallery-1.jpg",
    alt: "Equipe Phoenix Taekwondo em frente ao dojo",
  },
  {
    src: "/images/gallery-2.jpg",
    alt: "Equipe campeã na Copa Regional Norte e Noroeste 2025",
  },
  {
    src: "/images/gallery-6.jpg",
    alt: "Premiação na Copa Regional de Taekwondo 2025",
  },
  {
    src: "/images/gallery-4.jpg",
    alt: "Equipe Phoenix em competição estadual",
  },
  {
    src: "/images/gallery-5.jpg",
    alt: "Atletas retornando de campeonato",
  },
  {
    src: "/images/saveclip.jpg",
    alt: "Atleta campeão com medalha de ouro",
  },
]

export function Gallery() {
  const sectionRef = useRef<HTMLElement>(null)
  const [isVisible, setIsVisible] = useState(false)
  const [selectedImage, setSelectedImage] = useState<number | null>(null)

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

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (selectedImage === null) return
      if (e.key === "Escape") setSelectedImage(null)
      if (e.key === "ArrowLeft") navigateImage(-1)
      if (e.key === "ArrowRight") navigateImage(1)
    }

    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [selectedImage])

  const navigateImage = (direction: number) => {
    if (selectedImage === null) return
    const newIndex = selectedImage + direction
    if (newIndex >= 0 && newIndex < galleryImages.length) {
      setSelectedImage(newIndex)
    }
  }

  return (
    <section ref={sectionRef} id="galeria" className="py-24 lg:py-32 bg-gradient-to-b from-background to-secondary/30">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Header */}
        <div
          className={cn(
            "text-center max-w-3xl mx-auto mb-16 transition-all duration-1000",
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8",
          )}
        >
          <span className="inline-block text-sm font-semibold text-phoenix-orange uppercase tracking-wider mb-4">
            Galeria
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
            Momentos <span className="phoenix-gradient-text">PHOENIX</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Confira alguns registros dos nossos treinos, competições e conquistas.
          </p>
        </div>

        {/* Gallery Grid - Now using TiltCard for 3D effect */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 lg:gap-6">
          {galleryImages.map((image, index) => (
            <TiltCard
              key={index}
              maxTilt={5}
              className={cn(isVisible && "animate-scale-in")}
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <button
                onClick={() => setSelectedImage(index)}
                className="group relative aspect-[4/3] rounded-xl overflow-hidden cursor-pointer w-full"
              >
                <img
                  src={image.src || "/placeholder.svg"}
                  alt={image.alt}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-phoenix-deep/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 animate-shimmer pointer-events-none" />
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <span className="px-4 py-2 rounded-full bg-primary-foreground/90 text-foreground text-sm font-medium">
                    Ver foto
                  </span>
                </div>
              </button>
            </TiltCard>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {selectedImage !== null && (
        <div
          className="fixed inset-0 z-50 bg-background/95 backdrop-blur-md flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
        >
          <button
            className="absolute top-4 right-4 p-2 rounded-full bg-secondary hover:bg-secondary/80 transition-colors"
            onClick={() => setSelectedImage(null)}
          >
            <X className="w-6 h-6" />
          </button>

          <Button
            variant="ghost"
            size="icon"
            className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-secondary/80 hover:bg-secondary disabled:opacity-30"
            onClick={(e) => {
              e.stopPropagation()
              navigateImage(-1)
            }}
            disabled={selectedImage === 0}
          >
            <ChevronLeft className="w-6 h-6" />
          </Button>

          <img
            src={galleryImages[selectedImage].src || "/placeholder.svg"}
            alt={galleryImages[selectedImage].alt}
            className="max-w-full max-h-[80vh] rounded-xl shadow-2xl animate-scale-in"
            onClick={(e) => e.stopPropagation()}
          />

          <Button
            variant="ghost"
            size="icon"
            className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-secondary/80 hover:bg-secondary disabled:opacity-30"
            onClick={(e) => {
              e.stopPropagation()
              navigateImage(1)
            }}
            disabled={selectedImage === galleryImages.length - 1}
          >
            <ChevronRight className="w-6 h-6" />
          </Button>

          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
            {galleryImages.map((_, index) => (
              <button
                key={index}
                className={cn(
                  "w-2 h-2 rounded-full transition-all",
                  index === selectedImage
                    ? "bg-phoenix-orange w-6"
                    : "bg-muted-foreground/50 hover:bg-muted-foreground",
                )}
                onClick={(e) => {
                  e.stopPropagation()
                  setSelectedImage(index)
                }}
              />
            ))}
          </div>
        </div>
      )}
    </section>
  )
}
