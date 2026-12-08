import type { Metadata, Viewport } from 'next'
import { Berkshire_Swash, DM_Sans } from 'next/font/google'
import './globals.css'

const sans = DM_Sans({ subsets: ['latin'], variable: '--font-dm-sans' })
const serif = Berkshire_Swash({ subsets: ['latin'], weight: '400', variable: '--font-playfair' })

export const metadata: Metadata = {
  title: 'Brazilian Catering in Peabody, MA | From Brazil Restaurant & Lounge',
  description: 'Bring Brazilian flavors to your next gathering with catering from From Brazil Restaurant & Lounge in Peabody, Massachusetts.',
}
export const viewport: Viewport = { themeColor: '#061b18', colorScheme: 'dark' }

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en-US" className={`bg-background ${sans.variable} ${serif.variable}`}><body className="font-sans antialiased">{children}</body></html>
}
