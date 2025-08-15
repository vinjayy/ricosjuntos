import type React from "react"
import type { Metadata } from "next"
import { DM_Sans } from "next/font/google"
import "./globals.css"

const dmSans = DM_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-dm-sans",
})

export const metadata: Metadata = {
  title: "PT RICOS JUNTOS ABADI - Rental Mobil Terpercaya",
  description:
    "Layanan rental mobil dengan supir terpercaya di Bogor. Armada lengkap, asuransi all risk, pelayanan 24/7.",
  keywords: "rental mobil, sewa mobil, rental mobil bogor, sewa mobil dengan supir",
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="id" className={`${dmSans.variable} antialiased`}>
      <body className="font-sans">{children}</body>
    </html>
  )
}
