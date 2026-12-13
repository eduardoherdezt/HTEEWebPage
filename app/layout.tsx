import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import './globals.css'

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
})

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
})

export const metadata: Metadata = {
  title: 'Eduardo Hernandez - Ingeniero de Software',
  description:
    'Portafolio profesional de Eduardo Hernandez. Desarrollador de Software, Especialista en Soporte IT y Analista SOC.',
  keywords: [
    'Software Developer',
    'Web Development',
    'Mobile Development',
    'IT Support',
    'SOC Analyst',
  ],
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body>
        {children}
      </body>
    </html>
  )
}

