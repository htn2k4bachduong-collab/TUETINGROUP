import type { Metadata } from 'next'
import { ReactNode } from 'react'
import './globals.css'

export const metadata: Metadata = {
  title: 'Tuệ Tín Group JSC - Thương Mại Điện Tử & Phân Phối Đa Kênh',
  description: 'Công ty Cổ phần Tuệ Tín Group - Doanh nghiệp hàng đầu trong thương mại điện tử, bán buôn bán lẻ đa ngành và phân phối toàn quốc. Mã số thuế: 5702167626',
  keywords: 'Tuệ Tín Group, thương mại điện tử, phân phối, bán lẻ, Quảng Ninh, logistics',
  authors: [{ name: 'Tuệ Tín Group' }],
  openGraph: {
    type: 'website',
    locale: 'vi_VN',
    url: 'https://tuetingroup.vn',
    siteName: 'Tuệ Tín Group',
    description: 'Công ty Cổ phần Tuệ Tín Group - Thương mại điện tử & Phân phối',
  },
  viewport: {
    width: 'device-width',
    initialScale: 1,
    maximumScale: 1,
  },
}

export default function RootLayout({
  children,
}: {
  children: ReactNode
}) {
  return (
    <html lang="vi">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#0f172a" />
      </head>
      <body>
        {children}
      </body>
    </html>
  )
}
