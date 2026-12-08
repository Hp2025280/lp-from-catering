import type { Metadata, Viewport } from 'next'
import Script from 'next/script'
import { Berkshire_Swash, DM_Sans } from 'next/font/google'
import './globals.css'

const META_PIXEL_ID = '1630244754991784'

const sans = DM_Sans({ subsets: ['latin'], variable: '--font-dm-sans' })
const serif = Berkshire_Swash({ subsets: ['latin'], weight: '400', variable: '--font-playfair' })

export const metadata: Metadata = {
  title: 'Brazilian Catering in Peabody, MA | From Brazil Restaurant & Lounge',
  description: 'Bring Brazilian flavors to your next gathering with catering from From Brazil Restaurant & Lounge in Peabody, Massachusetts.',
}
export const viewport: Viewport = { themeColor: '#061b18', colorScheme: 'dark' }

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-US" className={`bg-background ${sans.variable} ${serif.variable}`}>
      <body className="font-sans antialiased">
        {children}
        <Script id="meta-pixel" strategy="afterInteractive">
          {`!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init','${META_PIXEL_ID}');fbq('track','PageView');`}
        </Script>
        <noscript>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img height="1" width="1" style={{ display: 'none' }} alt="" src={`https://www.facebook.com/tr?id=${META_PIXEL_ID}&ev=PageView&noscript=1`} />
        </noscript>
      </body>
    </html>
  )
}
