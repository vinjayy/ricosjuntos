"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Phone, MessageCircle, MapPin, Mail } from "lucide-react"

export function Contact() {
  const handleWhatsApp = () => {
    const whatsappUrl = `https://wa.me/628818080488?text=Halo, saya ingin bertanya tentang layanan rental mobil PT RICOS JUNTOS ABADI.`
    window.open(whatsappUrl, "_blank")
  }

  return (
    <section id="contact" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-800 mb-4">We're Here to Help!</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Hubungi kami untuk booking atau pertanyaan seputar layanan rental mobil kami
          </p>
        </div>

        {/* <div className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8">
            <Card className="shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-3">
                  <Phone className="w-6 h-6 text-black" />
                  Hubungi Langsung
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h4 className="font-semibold text-gray-800 mb-2">WhatsApp / Telepon</h4>
                  <p className="text-gray-600 mb-3">08818080488</p>
                  <Button onClick={handleWhatsApp} className="bg-green-600 hover:bg-green-700 w-full">
                    <MessageCircle className="w-4 h-4 mr-2" />
                    Chat WhatsApp
                  </Button>
                </div> */}
              {/* </CardContent>
            </Card> */}

            <Card className="shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-3">
                  <MapPin className="w-6 h-6 text-black" />
                  Informasi Kontak
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h4 className="font-semibold text-gray-800 mb-2">Alamat Kantor</h4>
                  <p className="text-gray-600">
                    Jalan Kamurang, Desa/Kelurahan Puspanegara
                    <br />
                    Kec. Citeureup, Kab. Bogor
                    <br />
                    Provinsi Jawa Barat 16810
                  </p>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-800 mb-2 flex items-center gap-2">
                    <Mail className="w-4 h-4" />
                    Email
                  </h4>
                  <p className="text-gray-600">pt.ricosjuntosabadi2025@gmail.com</p>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="mt-8 bg-gray-50 border border-gray-200 rounded-lg p-6">
            <h3 className="font-bold text-gray-800 mb-4 text-center">Tips Booking:</h3>
            <div className="grid md:grid-cols-2 gap-4">
              <ul className="space-y-2 text-gray-700">
                <li>• Siapkan deposit minimal Rp.100.000</li>
                <li>• Tentukan tanggal dan durasi sewa</li>
              </ul>
              <ul className="space-y-2 text-gray-700">
                <li>• Pilih mobil sesuai kebutuhan</li>
                <li>• Konfirmasi rute perjalanan</li>
              </ul>
            </div>
          </div>
        
      
    </section>
  )
}
