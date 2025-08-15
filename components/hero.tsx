"use client"

import { Button } from "@/components/ui/button"
import { Car, Shield, Clock, Users } from "lucide-react"

export function Hero() {
  const handleBookYourRide = () => {
    const whatsappUrl = `https://wa.me/628818080488?text=Halo, saya ingin booking mobil rental. Mohon informasi lebih lanjut tentang armada yang tersedia.`
    window.open(whatsappUrl, "_blank")
  }

  const handleViewFleet = () => {
    document.getElementById("fleet")?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <section id="home" className="bg-gradient-to-br from-gray-50 to-white py-20">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="text-4xl md:text-5xl font-bold text-gray-800 leading-tight">
                Discover Your Journey with <span className="text-black">PT RICOS JUNTOS ABADI</span>
              </h1>
              <p className="text-xl text-gray-600 leading-relaxed">
                Reliable Car Rentals Tailored for Your Needs. Nikmati perjalanan yang nyaman dan aman dengan armada
                terbaik kami.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button onClick={handleBookYourRide} size="lg" className="bg-black hover:bg-gray-800 text-lg px-8">
                Book Your Ride Today
              </Button>
              <Button onClick={handleViewFleet} size="lg" variant="outline" className="text-lg px-8 bg-transparent">
                Lihat Armada
              </Button>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-8">
              <div className="text-center">
                <Car className="w-8 h-8 text-black mx-auto mb-2" />
                <p className="text-sm font-medium text-gray-800">Armada Lengkap</p>
              </div>
              <div className="text-center">
                <Shield className="w-8 h-8 text-black mx-auto mb-2" />
                <p className="text-sm font-medium text-gray-800">Asuransi All Risk</p>
              </div>
              <div className="text-center">
                <Clock className="w-8 h-8 text-black mx-auto mb-2" />
                <p className="text-sm font-medium text-gray-800">24/7 Service</p>
              </div>
              <div className="text-center">
                <Users className="w-8 h-8 text-black mx-auto mb-2" />
                <p className="text-sm font-medium text-gray-800">Driver Berpengalaman</p>
              </div>
            </div>
          </div>

          <div className="relative">
            <img
              src="/luxury-car-rental-fleet.png"
              alt="PT Ricos Juntos Abadi Car Fleet"
              className="w-full h-auto rounded-lg shadow-2xl"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
