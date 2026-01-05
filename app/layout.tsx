import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import '@/styles/globals.css'
import '@/styles/theme.css'
import { ThemeProvider } from '@/providers/theme-provider'
import { Toaster } from '@/packages/ui'
import { defaultMetadata } from '@/lib/seo/default-metadata'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = defaultMetadata

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
            <Navbar />
            <main className="flex-grow">{children}</main>
            <Footer />
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  )
}
