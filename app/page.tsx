import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { About } from "@/components/about"
import { Professor } from "@/components/professor"
import { Benefits } from "@/components/benefits"
import { Gallery } from "@/components/gallery"
import { Location } from "@/components/location"
import { Contact } from "@/components/contact"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen overflow-x-hidden">
      <Header />
      <Hero />
      <About />
      <Professor />
      <Benefits />
      <Gallery />
      <Location />
      <Contact />
      <Footer />
    </main>
  )
}
