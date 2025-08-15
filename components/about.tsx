import { Card, CardContent } from "@/components/ui/card"
import { MapPin, Phone, Mail, Clock, Award, Users } from "lucide-react"

export function About() {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div>
              <h2 className="text-4xl font-bold text-gray-800 mb-6">Tentang PT RICOS JUNTOS ABADI</h2>
              <p className="text-lg text-gray-600 leading-relaxed mb-6">
                Kami adalah perusahaan rental mobil terpercaya yang berkomitmen memberikan layanan transportasi
                berkualitas tinggi. Dengan armada lengkap dan driver berpengalaman, kami siap melayani kebutuhan
                perjalanan Anda.
              </p>
              <p className="text-lg text-gray-600 leading-relaxed">
                Semua kendaraan kami dilengkapi dengan asuransi all risk dan dirawat secara berkala untuk memastikan
                keamanan dan kenyamanan perjalanan Anda.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <Award className="w-12 h-12 text-black mx-auto mb-3" />
                <h3 className="font-bold text-gray-800 mb-2">Terpercaya</h3>
                <p className="text-sm text-gray-600">Layanan profesional dan terpercaya</p>
              </div>
              <div className="text-center">
                <Users className="w-12 h-12 text-black mx-auto mb-3" />
                <h3 className="font-bold text-gray-800 mb-2">Berpengalaman</h3>
                <p className="text-sm text-gray-600">Driver berpengalaman dan ramah</p>
              </div>
              <div className="text-center">
                <Clock className="w-12 h-12 text-black mx-auto mb-3" />
                <h3 className="font-bold text-gray-800 mb-2">24/7 Service</h3>
                <p className="text-sm text-gray-600">Siap melayani kapan saja</p>
              </div>
            </div>
          </div>

          <Card className="shadow-lg">
            <CardContent className="p-8">
              <h3 className="text-2xl font-bold text-gray-800 mb-6">Informasi Kontak</h3>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <MapPin className="w-6 h-6 text-black mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold text-gray-800 mb-1">Alamat Kantor</h4>
                    <p className="text-gray-600">
                      Jalan Kamurang, Desa/Kelurahan Puspanegara
                      <br />
                      Kec. Citeureup, Kab. Bogor
                      <br />
                      Provinsi Jawa Barat 16810
                    </p>
                  </div>
                </div>

                {/* <div className="flex items-center gap-4">
                  <Phone className="w-6 h-6 text-black flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold text-gray-800 mb-1">Telepon</h4>
                    <p className="text-gray-600">08818080488</p>
                  </div>
                </div> */}

                <div className="flex items-center gap-4">
                  <Mail className="w-6 h-6 text-black flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold text-gray-800 mb-1">Email</h4>
                    <p className="text-gray-600">pt.ricosjuntosabadi2025@gmail.com</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
