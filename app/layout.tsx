import type { Metadata, Viewport } from "next"
import { Geist, Geist_Mono } from "next/font/google"

import "./globals.css"
import { PointerGlow, ScrollProgress } from "@/components/site/effects"
import { Footer } from "@/components/site/footer"
import { Header } from "@/components/site/header"
import { cn } from "@/lib/utils"

const geist = Geist({ subsets: ["latin"], variable: "--font-sans" })
const fontMono = Geist_Mono({ subsets: ["latin"], variable: "--font-mono" })

const description =
  "Sam Watts is a sports performance analyst turning match footage and data into decisions for clubs, academies, and national teams in 8+ sports."

export const metadata: Metadata = {
  metadataBase: new URL("https://sjowatts.github.io/Watts-Analysis/"),
  title: {
    default: "Sam Watts, Sports Performance Analyst | Watts Analysis",
    template: "%s | Watts Analysis",
  },
  description,
  openGraph: {
    type: "website",
    siteName: "Watts Analysis",
    title: "Sam Watts, Sports Performance Analyst | Watts Analysis",
    description,
    images: [{ url: "assets/social-preview.png", width: 1200, height: 630 }],
  },
  twitter: { card: "summary_large_image" },
  icons: { icon: `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/assets/logo.png` },
}

export const viewport: Viewport = { themeColor: "#000000", colorScheme: "dark" }

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={cn(
        "dark scroll-smooth antialiased",
        fontMono.variable,
        "font-sans",
        geist.variable
      )}
    >
      <body className="min-h-dvh overflow-x-clip bg-black text-[#f5f5f7]">
        <a
          href="#main"
          className="sr-only z-[60] rounded-full bg-[#0071e3] px-4 py-2 text-white focus:not-sr-only focus:fixed focus:top-4 focus:left-4"
        >
          Skip to content
        </a>
        <div className="aurora" aria-hidden="true" />
        <ScrollProgress />
        <PointerGlow />
        <Header />
        <main
          id="main"
          tabIndex={-1}
          className="mx-auto max-w-[1120px] px-5 pt-[60px] outline-none sm:px-8"
        >
          {children}
        </main>
        <Footer />
      </body>
    </html>
  )
}
