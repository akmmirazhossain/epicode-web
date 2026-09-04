import type { Metadata } from 'next'
import './globals.css'
import { Navbar } from "@/src/components/sections/Navbar";
import { Footer } from "@/src/components/sections/Footer";

export const metadata: Metadata = {
  title: 'Epicode IT - Code the Unimagined',
  description: 'Code the Unimagined. High-performance websites, mobile apps, and backend systems built to outpace your competitors.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <body className="min-h-screen bg-black text-[#dee3e6] flex flex-col antialiased selection:bg-[#19A7CE]/30 selection:text-white">
        <Navbar />
        <main className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  )
}
