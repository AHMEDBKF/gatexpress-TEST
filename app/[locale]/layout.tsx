import React from "react"
import type { Metadata } from "next"
import "../globals.css"
import { ThemeProvider } from "@/components/theme-provider"

export async function generateStaticParams() {
  return [{ locale: "ar" }, { locale: "en" }, { locale: "fr" }, { locale: "es" }]
}

export const metadata: Metadata = {
  title: "GatExpress - Transport & Logistics",
  description: "Professional transport and logistics solutions",
}

export default function RootLayout({
  children,
  params,
}: {
  children: React.ReactNode
  params: Promise<{ locale: string }>
}) {
  const { locale } = React.use(params)
  const isRTL = locale === "ar"

  return (
    <html lang={locale} dir={isRTL ? "rtl" : "ltr"} suppressHydrationWarning>
      <body 
        style={{ 
          fontFamily: isRTL ? 'system-ui, -apple-system, sans-serif' : 'system-ui, -apple-system, sans-serif'
        }} 
        suppressHydrationWarning
      >
        <ThemeProvider 
          attribute="class" 
          defaultTheme="light" 
          enableSystem={false}
          disableTransitionOnChange
          storageKey="gatexpress-theme"
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}
