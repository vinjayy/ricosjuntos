import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { AlertCircle, Clock, CreditCard, Shield, FileText } from "lucide-react"

export function Terms() {
  const terms = [
    {
      icon: CreditCard,
      title: "Booking & Deposit",
      content:
        "Booking valid setelah transfer deposit minimal Rp.100.000 atau kirim screenshot tiket pesawat/booking hotel via WhatsApp/email.",
    },
    {
      icon: Clock,
      title: "Durasi & Overtime",
      content:
        "Durasi sewa 12 jam. Overtime dikenakan biaya 10% dari harga sewa per jam. Pemakaian melebihi jam 24.00 ada tambahan fee driver Rp.100.000.",
    },
    {
      icon: CreditCard,
      title: "Sistem Pembayaran",
      content:
        "Bayar setiap hari setelah tour selesai ke driver atau transfer ke rekening. Pembayaran hari terakhir dikurangi deposit.",
    },
    {
      icon: AlertCircle,
      title: "Pembatalan",
      content: "Pembatalan sepihak 24 jam dari pemesanan, deposit hangus sebagai cancelation fee.",
    },
    {
      icon: Shield,
      title: "Asuransi & Kerusakan",
      content:
        "Sudah termasuk asuransi all risk. Kerusakan akibat kelalaian driver menjadi tanggung jawab Ricos Juntos Abadi. Tidak termasuk asuransi jiwa penumpang.",
    },
    {
      icon: FileText,
      title: "Ketentuan Lain",
      content:
        "Tidak ada biaya tambahan uang makan/tiping driver (sukarela). Booking hanya melalui Ricos Juntos Abadi, bukan langsung ke driver.",
    },
  ]

  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-800 mb-4">Syarat & Ketentuan</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Ketentuan sewa mobil dengan sopir untuk memastikan pelayanan terbaik bagi Anda
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {terms.map((term, index) => (
            <Card key={index} className="h-full hover:shadow-lg transition-shadow">
              <CardHeader>
                <CardTitle className="flex items-center gap-3 text-lg">
                  <term.icon className="w-6 h-6 text-purple-600" />
                  {term.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 leading-relaxed">{term.content}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-12 bg-purple-50 border border-purple-200 rounded-lg p-6">
          <div className="flex items-start gap-4">
            <AlertCircle className="w-6 h-6 text-purple-600 mt-1 flex-shrink-0" />
            <div>
              <h3 className="font-bold text-purple-800 mb-2">Penting!</h3>
              <p className="text-purple-700">
                Dengan melakukan transfer deposit, Anda secara otomatis menyetujui semua syarat dan ketentuan yang
                berlaku.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
