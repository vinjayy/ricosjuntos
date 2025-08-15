"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Menu, X } from "lucide-react"

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const handleBooking = () => {
    const fleetSection = document.getElementById("fleet")
    if (fleetSection) {
      fleetSection.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-4">
            <img src="/logo-rja.png" alt="PT RICOS JUNTOS ABADI Logo" className="h-10 w-auto" />
            <div className="text-xl font-bold text-gray-800">PT RICOS JUNTOS ABADI</div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <a href="#home" className="text-gray-600 hover:text-black transition-colors">
              Beranda
            </a>
            <a href="#fleet" className="text-gray-600 hover:text-black transition-colors">
              Armada
            </a>
            <a href="#about" className="text-gray-600 hover:text-black transition-colors">
              Tentang
            </a>
            <a href="#contact" className="text-gray-600 hover:text-black transition-colors">
              Kontak
            </a>
            <Button onClick={handleBooking} className="bg-black hover:bg-gray-800">
              Booking Sekarang
            </Button>
          </nav>

          {/* Mobile Menu Button */}
          <button className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t">
            <nav className="flex flex-col space-y-4">
              <a href="#home" className="text-gray-600 hover:text-black transition-colors">
                Beranda
              </a>
              <a href="#fleet" className="text-gray-600 hover:text-black transition-colors">
                Armada
              </a>
              <a href="#about" className="text-gray-600 hover:text-black transition-colors">
                Tentang
              </a>
              <a href="#contact" className="text-gray-600 hover:text-black transition-colors">
                Kontak
              </a>
              <Button onClick={handleBooking} className="bg-black hover:bg-gray-800 w-full">
                Booking Sekarang
              </Button>
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}
