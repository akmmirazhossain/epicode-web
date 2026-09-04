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
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500;600&display=swap" rel="stylesheet" />
      </head>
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
