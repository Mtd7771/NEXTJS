import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import Navbar from '@/components/Navbar'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Moussa Thiam Diaw - Management & Développement Web',
  description:
    "Portfolio personnel présentant mon parcours en management du sport, mes compétences techniques en développement web et mes expériences professionnelles.",
  keywords:
    'moussa thiam diaw, management du sport, développement web, react, next.js, portfolio, power bi, communication digitale',
  authors: [{ name: 'Moussa Thiam Diaw' }],
  openGraph: {
    title: 'Moussa Thiam Diaw - Portfolio',
    description:
      "Découvrez mon profil, mes projets et mes compétences en management, communication et technologies web.",
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="fr">
      <body className={inter.className}>
        <Navbar />
        {children}
      </body>
    </html>
  )
}
