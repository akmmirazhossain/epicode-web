import type { Metadata } from 'next'
import Script from 'next/script'
import './globals.css'
import { Navbar } from "@/src/components/sections/Navbar";
import { Footer } from "@/src/components/sections/Footer";

export const metadata: Metadata = {
  title: 'Epicode IT - Code the Unimagined',
  description: 'Code the Unimagined. High-performance websites, mobile apps, and backend systems built to outpace your competitors.',
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/favicon.svg', type: 'image/svg+xml' },
      { url: '/icon.png', sizes: '192x192', type: 'image/png' },
    ],
    apple: [
      { url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' },
    ],
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <body className="min-h-screen bg-black text-[#dee3e6] flex flex-col antialiased selection:bg-[#19A7CE]/30 selection:text-white">
        {/* Google Analytics (gtag.js) */}
        <Script
          strategy="afterInteractive"
          src="https://www.googletagmanager.com/gtag/js?id=G-2BHERBSSMD"
        />
        <Script
          id="google-analytics"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'G-2BHERBSSMD');
            `,
          }}
        />
        
        <Navbar />
        <main className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  )
}
