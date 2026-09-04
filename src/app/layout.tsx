import React from "react";
import type { Metadata } from "next";
import "@/src/index.css";

export const metadata: Metadata = {
  title: "Epicode IT - Code the Unimagined",
  description:
    "Code the Unimagined. High-performance websites, mobile apps, and backend systems built to outpace your competitors.",
  openGraph: {
    title: "Epicode IT - Code the Unimagined",
    description:
      "Code the Unimagined. High-performance websites, mobile apps, and backend systems built to outpace your competitors.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-black text-[#dee3e6] antialiased selection:bg-[#19A7CE]/30 selection:text-white overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
