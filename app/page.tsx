import Image from 'next/image'
import { ArrowDown } from 'lucide-react'
import { CallButton, PhoneNumber, Tracking } from '@/components/catering-interactions'
import { ChristmasMenu } from '@/components/christmas-menu'
import { HowItWorks, Occasions, WhyFromBrazil, Faq, FinalCta } from '@/components/catering-sections'

function Label({ children }: { children: React.ReactNode }) {
  return <p className="eyebrow">{children}</p>
}

export default function Page() {
  return (
    <main>
      <Tracking />
      <header className="site-header">
        <div className="header-inner wrap">
          <a href="#top" aria-label="From Brazil, home" className="logo"><Image src="/logo-green.png" alt="From Brazil Restaurant & Lounge" width={1254} height={1254} priority /></a>
          <div className="header-right"><a className="header-menu-link" href="#catering-menu">View menu</a><CallButton section="header" compact /></div>
        </div>
      </header>

      <section id="top" className="hero">
        <div className="hero-copy">
          <div className="hero-content">
            <Label>From Brazil · Holiday catering</Label>
            <h1>Christmas catering</h1>
            <p className="hero-description">Brazilian favorites for your holiday table. Explore the menu and call to order.</p>
            <div className="hero-actions"><CallButton section="hero" /><a className="menu-link" href="#catering-menu">View the menu <ArrowDown size={16} /></a></div>
            <p className="contact-note">Reservations & information: <PhoneNumber section="hero_phone" /></p>
          </div>
        </div>
        <div className="hero-image"><Image src="/hero-dishes.webp" alt="From Brazil dishes: chocolate cake, shrimp moqueca with rice, and crispy chicken wings" fill priority sizes="(max-width: 768px) 100vw, 55vw" className="cover" /><span className="image-caption">A taste of Brazil, made for sharing.</span></div>
      </section>

      <ChristmasMenu />
      <HowItWorks />
      <Occasions />
      <WhyFromBrazil />
      <Faq />
      <FinalCta />

      <footer><div className="wrap footer-inner"><span>FROM BRAZIL <small>RESTAURANT & LOUNGE</small></span><p>72 Walnut St. · Peabody, Massachusetts</p><span>Made for good moments.</span></div></footer>
      <div className="mobile-bar"><div><strong>Christmas catering</strong><span>Peabody, MA</span></div><CallButton section="mobile_bar" compact /></div>
    </main>
  )
}
