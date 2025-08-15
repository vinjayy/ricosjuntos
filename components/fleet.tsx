"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Users, Fuel, Shield } from "lucide-react"
import { BookingForm } from "./booking-form"

const cars = [
  {
    name: "INNOVA ZENIX",
    priceWithDriver: "1.000.000",
    priceWithFuel: "1.100.000",
    image: "/toyota-innova-zenix-silver.png",
    category: "MPV",
    passengers: "7-8",
    features: ["AC", "Audio System", "Comfortable Seats"],
  },
  {
    name: "INNOVA REBORN",
    priceWithDriver: "700.000",
    priceWithFuel: "800.000",
    image: "/toyota-innova-reborn-family-car.png",
    category: "MPV",
    passengers: "7-8",
    features: ["AC", "Audio System", "Family Friendly"],
  },
  {
    name: "TOYOTA FORTUNER TRD",
    priceWithDriver: "1.400.000",
    priceWithFuel: "1.500.000",
    image: "/toyota-fortuner-trd-black-suv.png",
    category: "SUV",
    passengers: "7",
    features: ["4WD", "Premium Interior", "Off-road Capable"],
  },
  {
    name: "ALPHARD TRANSFORMER",
    priceWithDriver: "2.700.000",
    priceWithFuel: "3.000.000",
    image: "/alphard.jpg",
    category: "Luxury Van",
    passengers: "7",
    features: ["Premium Luxury", "Captain Seats", "Entertainment System"],
  },
  {
    name: "MAZDA 3 HATCHBACK",
    priceWithDriver: "1.400.000",
    priceWithFuel: "1.500.000",
    image: "/red-mazda-3-hatchback.png",
    category: "Hatchback",
    passengers: "5",
    features: ["Sporty Design", "Fuel Efficient", "Modern Tech"],
  },
  {
    name: "TOYOTA FORTUNER GR 2.8",
    priceWithDriver: "1.700.000",
    priceWithFuel: "2.100.000",
    image: "/toyota-fortuner-gr-sport-white.png",
    category: "SUV",
    passengers: "7",
    features: ["GR Sport Package", "Powerful Engine", "Premium Features"],
  },
  {
    name: "MITSUBISHI PAJERO DAKAR",
    priceWithDriver: "1.700.000",
    priceWithFuel: "2.100.000",
    image: "/silver-pajero-dakar-offroad.png",
    category: "SUV",
    passengers: "7",
    features: ["Off-road Champion", "Robust Build", "Adventure Ready"],
  },
  {
    name: "MERCEDES E400",
    priceWithDriver: "3.000.000",
    priceWithFuel: "3.400.000",
    image: "/black-mercedes-e400.png",
    category: "Luxury Sedan",
    passengers: "5",
    features: ["Ultimate Luxury", "Premium Comfort", "Executive Class"],
  },
  {
    name: "MERCEDES E250",
    priceWithDriver: "2.500.000",
    priceWithFuel: "2.800.000",
    image: "/white-mercedes-e250-luxury.png",
    category: "Luxury Sedan",
    passengers: "5",
    features: ["Executive Style", "Comfort Ride", "Premium Interior"],
  },
  {
    name: "BMW 3 SERIES 320i",
    priceWithDriver: "3.000.000",
    priceWithFuel: "3.300.000",
    image: "/BMW.jpg",
    category: "Luxury Sedan",
    passengers: "5",
    features: ["Sport Luxury", "Dynamic Drive", "Premium Tech"],
  },
  {
    name: "BMW F30",
    priceWithDriver: "2.500.000",
    priceWithFuel: "2.800.000",
    image: "/bmw-f30-silver-sedan.png",
    category: "Luxury Sedan",
    passengers: "5",
    features: ["Sport Performance", "Luxury Interior", "Advanced Features"],
  },
  {
    name: "MERCY SPRINTER",
    priceWithDriver: "5.000.000",
    priceWithFuel: "5.500.000",
    image: "/sprinter.jpg",
    category: "Luxury Van",
    passengers: "12-16",
    features: ["Group Transport", "Spacious Interior", "Commercial Grade"],
  },
]

export function Fleet() {
  const [selectedCar, setSelectedCar] = useState<string | null>(null)

  const handleBookNow = (carName: string) => {
    setSelectedCar(carName)
  }

  const closeBookingForm = () => {
    setSelectedCar(null)
  }

  return (
    <>
      <section id="fleet" className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">Explore Our Fleet</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Pilih dari koleksi kendaraan premium kami yang terawat dengan baik dan siap mengantarkan perjalanan Anda
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {cars.map((car, index) => (
              <Card key={index} className="overflow-hidden hover:shadow-xl transition-shadow duration-300 group">
                <div className="relative overflow-hidden">
                  <img
                    src={car.image || "/placeholder.svg"}
                    alt={car.name}
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                    onError={(e) => {
                      e.currentTarget.src = `/placeholder.svg?height=300&width=500&text=${encodeURIComponent(car.name)}`
                    }}
                  />
                  <Badge className="absolute top-4 left-4 bg-black">{car.category}</Badge>
                </div>

                <CardContent className="p-6">
                  <div className="space-y-4">
                    <div>
                      <h3 className="text-xl font-bold text-gray-800 mb-2">{car.name}</h3>
                      <div className="flex items-center gap-4 text-sm text-gray-600">
                        <div className="flex items-center gap-1">
                          <Users size={16} />
                          <span>{car.passengers} orang</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Shield size={16} />
                          <span>Asuransi</span>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-600">Dengan Supir</span>
                        <span className="font-bold text-black">Rp {car.priceWithDriver}/12jam</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-600 flex items-center gap-1">
                          <Fuel size={14} />
                          Dengan Supir + BBM
                        </span>
                        <span className="font-bold text-black">Rp {car.priceWithFuel}/12jam</span>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {car.features.map((feature, idx) => (
                        <Badge key={idx} variant="secondary" className="text-xs">
                          {feature}
                        </Badge>
                      ))}
                    </div>

                    <Button onClick={() => handleBookNow(car.name)} className="w-full bg-black hover:bg-gray-800">
                      Book Now
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {selectedCar && <BookingForm carName={selectedCar} onClose={closeBookingForm} />}
    </>
  )
}
