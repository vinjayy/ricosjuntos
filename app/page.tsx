import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { Fleet } from "@/components/fleet"
import { About } from "@/components/about"
import { Terms } from "@/components/terms"
import { Contact } from "@/components/contact"
import { Footer } from "@/components/footer"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <Hero />
        <div className="h-px bg-gradient-to-r from-transparent via-gray-300 to-transparent"></div>
        <Fleet />
        <div className="h-px bg-gradient-to-r from-transparent via-gray-300 to-transparent"></div>
        <About />
        <div className="h-px bg-gradient-to-r from-transparent via-gray-300 to-transparent"></div>
        <Terms />
        <div className="h-px bg-gradient-to-r from-transparent via-gray-300 to-transparent"></div>
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
