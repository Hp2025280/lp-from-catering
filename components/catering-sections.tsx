import { Users, PartyPopper, Briefcase, Gift, Sparkles, CalendarHeart, ChefHat, UtensilsCrossed, Phone, HeartHandshake } from 'lucide-react'
import { CallButton, PhoneNumber } from '@/components/catering-interactions'

const steps = [
  { number: '01', title: 'Choose Your Catering', text: 'Explore our catering options and choose what works best for your gathering.' },
  { number: '02', title: 'Give Us a Call', text: 'Speak directly with our team to place your order and confirm the details.' },
  { number: '03', title: 'Enjoy Your Brazilian Feast', text: 'Enjoy authentic Brazilian food with your family, friends, or guests.' },
]

export function HowItWorks() {
  return (
    <section className="how-section section" id="how-it-works">
      <div className="wrap">
        <div className="section-title">
          <div>
            <p className="eyebrow">Simple by design</p>
            <h2>How it <em>works.</em></h2>
          </div>
          <p>No checkout, no forms. One phone call and your order is on the way.</p>
        </div>
        <div className="steps">
          {steps.map(({ number, title, text }) => (
            <article key={number}>
              <span className="step-number">{number}</span>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
        <CallButton section="how_it_works" label="Call to place your order" />
      </div>
    </section>
  )
}

const occasions = [
  { icon: Users, label: 'Family Gatherings' },
  { icon: PartyPopper, label: 'Birthday Parties' },
  { icon: Briefcase, label: 'Corporate Events' },
  { icon: Gift, label: 'Holiday Celebrations' },
  { icon: Sparkles, label: 'Special Occasions' },
  { icon: CalendarHeart, label: 'Private Events' },
]

export function Occasions() {
  return (
    <section className="occasions" id="occasions">
      <div className="wrap occasions-layout">
        <div>
          <p className="eyebrow">Made for sharing</p>
          <h2>Perfect for every <em>occasion.</em></h2>
          <p>From an intimate family dinner to the office holiday party, our catering brings everyone around the same table — Brazilian style.</p>
        </div>
        <div className="occasion-list">
          {occasions.map(({ icon: Icon, label }) => (
            <div key={label}><Icon size={18} aria-hidden="true" />{label}</div>
          ))}
        </div>
      </div>
    </section>
  )
}

const benefits = [
  { icon: ChefHat, title: 'Authentic Brazilian Flavors', text: 'Dishes made the way they are served in Brazil, from feijoada to moqueca.' },
  { icon: UtensilsCrossed, title: 'Traditional Recipes', text: 'A menu built on classic Brazilian home cooking, prepared for groups.' },
  { icon: Phone, title: 'Convenient Ordering', text: 'One call is all it takes. No forms, no apps, no waiting for a reply.' },
  { icon: HeartHandshake, title: 'Direct Customer Service', text: 'You talk to our team, ask questions, and confirm every detail of your order.' },
]

export function WhyFromBrazil() {
  return (
    <section className="why section" id="why-from-brazil">
      <div className="wrap">
        <div className="section-title">
          <div>
            <p className="eyebrow">Why From Brazil</p>
            <h2>Cooked with <em>saudade.</em></h2>
          </div>
          <p>A Brazilian restaurant & lounge in Peabody, Massachusetts — now on your table.</p>
        </div>
        <div className="benefits">
          {benefits.map(({ icon: Icon, title, text }) => (
            <article key={title}>
              <Icon aria-hidden="true" />
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

const faq = [
  { q: 'How do I place a catering order?', a: 'Simply call us at (978) 532-1530. Our team will walk you through the menu, confirm your choices, and set everything up over the phone.' },
  { q: 'How many people does each option serve?', a: 'Our catering dishes are prepared for groups of at least 10 people. Call us with your headcount and we will help you plan the right amount of food.' },
  { q: 'How far in advance should I order?', a: 'For Christmas catering, orders should be placed by December 21 for delivery on December 24. Dates can change each season, so please call to confirm current deadlines.' },
  { q: 'Is pickup or delivery available?', a: 'Christmas orders are delivered on December 24. For other dates and pickup options, call our team and we will find what works best for you.' },
  { q: 'Can I customize my catering order?', a: 'Our team is happy to talk through the menu and your preferences by phone. Call us and we will do our best to accommodate your gathering.' },
  { q: 'What payment methods are accepted?', a: 'Payment details are confirmed when you place your order. Call our team and they will go over the accepted payment methods with you.' },
]

export function Faq() {
  return (
    <section className="faq-section" id="faq">
      <div className="wrap faq-layout">
        <div>
          <p className="eyebrow">Good to know</p>
          <h2>Frequently asked <em>questions.</em></h2>
          <p>Anything else on your mind? Our team is one call away.</p>
          <CallButton section="faq" label="Call with your question" />
        </div>
        <div className="faq-list">
          {faq.map(({ q, a }) => (
            <details key={q}>
              <summary>{q}<span aria-hidden="true">+</span></summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}

export function FinalCta() {
  return (
    <section className="final-cta" id="call-now">
      <div className="wrap">
        <p className="eyebrow">Christmas catering · Peabody, MA</p>
        <h2>Your next gathering deserves a taste of <em>Brazil.</em></h2>
        <p>Choose your catering, call our team, and bring authentic Brazilian flavors to your next gathering.</p>
        <CallButton section="final_cta" label="Call now to order" />
        <p className="final-phone">Or dial directly: <PhoneNumber section="final_cta_phone" /></p>
      </div>
    </section>
  )
}
