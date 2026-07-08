import type { Metadata } from 'next'
import { Inter, Plus_Jakarta_Sans, DM_Serif_Display, Outfit, Montserrat, Open_Sans, Playfair_Display, Space_Grotesk } from 'next/font/google'
import './globals.css'
import config from '../site.config.json'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
})

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-plus-jakarta',
})

const dmSerif = DM_Serif_Display({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-dm-serif',
})

const outfit = Outfit({
  subsets: ['latin'],
  variable: '--font-outfit',
})

const montserrat = Montserrat({
  subsets: ['latin'],
  variable: '--font-montserrat',
})

const openSans = Open_Sans({
  subsets: ['latin'],
  variable: '--font-open-sans',
})

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
})

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space-grotesk',
})

// Map font pairing names to CSS variable values
const FONT_MAP: Record<string, { heading: string; body: string }> = {
  'Bento': { heading: 'var(--font-plus-jakarta)', body: 'var(--font-inter)' },
  'Cinematic': { heading: 'var(--font-dm-serif)', body: 'var(--font-outfit)' },
  'Modern': { heading: 'var(--font-montserrat)', body: 'var(--font-open-sans)' },
  'Editorial': { heading: 'var(--font-playfair)', body: 'var(--font-inter)' },
  'Technical': { heading: 'var(--font-space-grotesk)', body: 'var(--font-inter)' },
  'Luxe': { heading: 'var(--font-playfair)', body: 'var(--font-inter)' },
}

const fontPairingName = (config as any).fontPairing || 'Bento'
const fonts = FONT_MAP[fontPairingName] || FONT_MAP['Bento']

export const metadata: Metadata = {
  title: `${config.businessName} | Professional Services`,
  description: config.tagline,
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <body
        className={`${inter.variable} ${plusJakarta.variable} ${dmSerif.variable} ${outfit.variable} ${montserrat.variable} ${openSans.variable} ${playfair.variable} ${spaceGrotesk.variable} antialiased bg-zinc-950 text-white`}
        style={{
          '--font-heading': fonts.heading,
          '--font-body': fonts.body,
          fontFamily: fonts.body,
        } as React.CSSProperties}
      >
        {children}
      </body>
    </html>
  )
}
