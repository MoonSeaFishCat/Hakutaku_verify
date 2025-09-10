import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Hakutaku Verify',
  description: '验证码验证系统 - 支持攻击检测模式',
  generator: 'Next.js',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
