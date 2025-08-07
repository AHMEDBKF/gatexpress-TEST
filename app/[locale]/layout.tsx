import type React from "react"
import type { Metadata } from "next"
import { Inter, Cairo } from "next/font/google"
import "../globals.css"
import { ThemeProvider } from "@/components/theme-provider"

const inter = Inter({ subsets: ["latin"] })
const cairo = Cairo({ subsets: ["arabic"] })

export async function generateStaticParams() {
  return [{ locale: "ar" }, { locale: "en" }, { locale: "fr" }, { locale: "es" }]
}

export const metadata: Metadata = {
  title: "GatExpress - Transport & Logistics",
  description: "Professional transport and logistics solutions",
}

export default async function RootLayout({
  children,
  params,
}: {
  children: React.ReactNode
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  const isRTL = locale === "ar"

  return (
    <html lang={locale} dir={isRTL ? "rtl" : "ltr"} suppressHydrationWarning>
      <body className={isRTL ? cairo.className : inter.className} suppressHydrationWarning>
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
