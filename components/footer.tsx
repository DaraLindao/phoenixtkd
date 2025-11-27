import { PhoenixLogo } from "@/components/phoenix-logo"
import { Instagram, MessageCircle, MapPin, Heart } from "lucide-react"

const quickLinks = [
  { href: "#sobre", label: "Sobre" },
  { href: "#professor", label: "Professor" },
  { href: "#beneficios", label: "Benefícios" },
  { href: "#galeria", label: "Galeria" },
  { href: "#localizacao", label: "Localização" },
  { href: "#contato", label: "Contato" },
]

export function Footer() {
  return (
    <footer className="bg-gradient-to-b from-background to-muted/50 border-t border-border">
      <div className="container mx-auto px-4 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <a href="#" className="flex items-center gap-3 mb-6">
              <PhoenixLogo className="w-12 h-12" />
              <span className="text-2xl font-bold phoenix-gradient-text">PHOENIX</span>
            </a>
            <p className="text-muted-foreground mb-6 max-w-md leading-relaxed">
              Dojo de Taekwondo em Campo Mourão. Formando atletas e cidadãos através da arte marcial, disciplina e
              valores tradicionais.
            </p>
            <div className="flex gap-4">
              <a
                href="https://wa.me/5543991536202"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center hover:bg-phoenix-orange/20 hover:text-phoenix-orange transition-all duration-300"
                aria-label="WhatsApp"
              >
                <MessageCircle className="w-5 h-5" />
              </a>
              <a
                href="https://www.instagram.com/taekwondocm/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center hover:bg-phoenix-orange/20 hover:text-phoenix-orange transition-all duration-300"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold mb-6">Links Rápidos</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="text-muted-foreground hover:text-primary transition-colors">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-bold mb-6">Contato</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-phoenix-orange mt-0.5 flex-shrink-0" />
                <span className="text-muted-foreground">
                  Rua Santa Cruz, 1391
                  <br />
                  Campo Mourão - PR
                </span>
              </li>
              <li className="flex items-center gap-3">
                <MessageCircle className="w-5 h-5 text-phoenix-orange flex-shrink-0" />
                <span className="text-muted-foreground">(43) 99153-6202</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} PHOENIX Taekwondo. Todos os direitos reservados.
          </p>
          <p className="text-sm text-muted-foreground flex items-center gap-1">
            Feito com <Heart className="w-4 h-4 text-phoenix-red fill-phoenix-red" /> por Arthur Niraj
          </p>
        </div>
      </div>
    </footer>
  )
}
