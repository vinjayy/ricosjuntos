import { MapPin, Phone, Mail, Clock } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-gray-800 text-white py-12">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="space-y-4">
            <h3 className="text-2xl font-bold text-white">PT RICOS JUNTOS ABADI</h3>
            <p className="text-gray-300 leading-relaxed">
              Penyedia layanan rental mobil terpercaya dengan armada lengkap dan pelayanan profesional.
            </p>
          </div>

          <div className="space-y-4">
            <h4 className="text-lg font-semibold">Layanan</h4>
            <ul className="space-y-2 text-gray-300">
              <li>Rental Mobil dengan Supir</li>
              <li>Paket Wisata</li>
              <li>Antar Jemput Bandara</li>
              <li>Perjalanan Bisnis</li>
            </ul>
          </div>

          <div className="space-y-4">
            <h4 className="text-lg font-semibold">Kontak</h4>
            <div className="space-y-3 text-gray-300">
              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-gray-400" />
                <span>08818080488</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-gray-400" />
                <span>pt.ricosjuntosabadi2025@gmail.com</span>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-gray-400 mt-1" />
                <span>Jalan Kamurang, Puspanegara, Citeureup, Bogor, Jawa Barat 16810</span>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <h4 className="text-lg font-semibold">Jam Operasional</h4>
            <div className="space-y-2 text-gray-300">
              <div className="flex items-center gap-3">
                <Clock className="w-4 h-4 text-gray-400" />
                <span>24/7 Service</span>
              </div>
              <p className="text-sm">Siap melayani kebutuhan transportasi Anda kapan saja</p>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-12 pt-8 text-center">
          <p className="text-gray-400">© 2025 PT RICOS JUNTOS ABADI. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
