import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Inter, Space_Grotesk } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' })
const spaceGrotesk = Space_Grotesk({ subsets: ['latin'], variable: '--font-space-grotesk', display: 'swap' })

const siteUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : 'http://localhost:3000'

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: 'Krushna Bhutare | Aspiring Data Scientist & ML Developer',
  description:
    'Portfolio of Krushna Sanjay Bhutare, a Computer Engineering student in Pune building data-driven solutions with Python, machine learning and FastAPI.',
  keywords: [
    'Krushna Bhutare',
    'Data Scientist',
    'Machine Learning',
    'Python Developer',
    'FastAPI',
    'Portfolio',
    'Pune',
  ],
  authors: [{ name: 'Krushna Bhutare', url: 'https://github.com/krushna127' }],
  generator: 'v0.app',
  openGraph: {
    title: 'Krushna Bhutare | Aspiring Data Scientist & ML Developer',
    description: 'Building intelligent, data-driven solutions with machine learning, data analysis and backend development.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Krushna Bhutare | Aspiring Data Scientist & ML Developer',
  },
}

export const viewport: Viewport = {
  colorScheme: 'dark',
  themeColor: '#08090D',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable} bg-background`}>
      <body className="font-sans antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
