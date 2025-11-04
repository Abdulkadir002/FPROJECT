import type React from "react"
import type { Metadata } from "next"
import "@/src/index.css"

export const metadata: Metadata = {
  title: "HGM BUSINESS SOLUTIONS",
  description: "A comprehensive inventory management system for small and medium enterprises",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
