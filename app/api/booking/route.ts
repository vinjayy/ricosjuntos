import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const bookingData = await request.json()

    // Here you would typically send an email using a service like:
    // - Resend
    // - SendGrid
    // - Nodemailer
    // - Or any other email service

    // For demonstration, we'll log the booking data
    console.log("New booking received:", {
      carName: bookingData.carName,
      customerName: bookingData.name,
      phone: bookingData.phone,
      email: bookingData.email,
      address: bookingData.address,
      bookingDate: bookingData.bookingDate,
      duration: bookingData.duration,
      notes: bookingData.notes,
      timestamp: new Date().toISOString(),
    })

    // Email content that would be sent
    const emailContent = `
      BOOKING BARU - PT RICOS JUNTOS ABADI
      
      Mobil: ${bookingData.carName}
      
      Data Customer:
      - Nama: ${bookingData.name}
      - Telepon: ${bookingData.phone}
      - Email: ${bookingData.email || "Tidak disediakan"}
      - Alamat: ${bookingData.address}
      
      Detail Booking:
      - Tanggal: ${bookingData.bookingDate}
      - Durasi: ${bookingData.duration || "Tidak disebutkan"}
      - Catatan: ${bookingData.notes || "Tidak ada"}
      
      Waktu Booking: ${new Date().toLocaleString("id-ID")}
    `

    // In a real implementation, you would send this email to pt.ricosjuntosabadi2025@gmail.com
    // Example with a hypothetical email service:
    /*
    await emailService.send({
      to: 'pt.ricosjuntosabadi2025@gmail.com',
      subject: `Booking Baru: ${bookingData.carName} - ${bookingData.name}`,
      text: emailContent
    })
    */

    return NextResponse.json({
      success: true,
      message: "Booking berhasil diterima",
    })
  } catch (error) {
    console.error("Error processing booking:", error)
    return NextResponse.json({ success: false, message: "Terjadi kesalahan saat memproses booking" }, { status: 500 })
  }
}
