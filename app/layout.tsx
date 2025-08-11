import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'GateExpress Logistics',
  description: 'نظام إدارة الخدمات اللوجستية المتكامل',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html suppressHydrationWarning>
      <body suppressHydrationWarning style={{ fontFamily: 'system-ui, -apple-system, sans-serif' }}>
        {children}
      </body>
    </html>
  )
}
