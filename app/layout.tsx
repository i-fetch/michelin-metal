import type { Metadata } from 'next'
import './globals.css'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

export const metadata: Metadata = {
  title: {
    default: 'Mechelin Metals Nigeria | Metal Recycling Solutions',
    template: '%s | Mechelin Metals Nigeria',
  },
  description:
    "Nigeria's foremost integrated metal recycling company. Sourcing, sorting, baling and distributing high-performance recycled raw materials across West Africa and globally.",
  keywords: [
    'metal recycling Nigeria',
    'aluminum waste',
    'ferrous metals',
    'scrap metal',
    'raw materials',
    'Anambra',
    'West Africa',
  ],
  metadataBase: new URL('https://mechelinmetals.com.ng'),
  openGraph: {
    type: 'website',
    locale: 'en_NG',
    siteName: 'Mechelin Metals Nigeria',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="antialiased">
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}
