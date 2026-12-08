'use client'

import { useEffect } from 'react'
import { Phone, ArrowUpRight } from 'lucide-react'

const PHONE_NUMBER = '+19785321530'
const utmKeys = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content']

type AnalyticsWindow = Window & { dataLayer?: Record<string, unknown>[]; fbq?: (...args: unknown[]) => void }

function campaign() {
  const current = new URLSearchParams(window.location.search)
  try {
    const saved = JSON.parse(sessionStorage.getItem('catering_campaign') || '{}') as Record<string, string>
    for (const key of utmKeys) if (current.get(key)) saved[key] = current.get(key)!.slice(0, 200)
    sessionStorage.setItem('catering_campaign', JSON.stringify(saved))
    return saved
  } catch {
    return Object.fromEntries(utmKeys.flatMap(key => current.get(key) ? [[key, current.get(key)!.slice(0, 200)]] : []))
  }
}

function track(event: string, details: Record<string, unknown> = {}) {
  const payload = { ...campaign(), ...details }
  const analytics = window as AnalyticsWindow
  analytics.dataLayer = analytics.dataLayer || []
  analytics.dataLayer.push({ event, ...payload })
  if (typeof analytics.fbq === 'function') {
    analytics.fbq('trackCustom', event, payload)
    if (event === 'click_to_call') analytics.fbq('track', 'Contact', payload)
  }
}

export function Tracking() {
  useEffect(() => {
    track('page_view')
    const seen = new Set<Element>()
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !seen.has(entry.target)) {
          seen.add(entry.target)
          const name = (entry.target as HTMLElement).dataset.trackView
          if (name) track(name)
        }
      })
    }, { threshold: 0.25 })
    document.querySelectorAll('[data-track-view]').forEach(element => observer.observe(element))
    return () => observer.disconnect()
  }, [])
  return null
}

export function CallButton({ section, label = 'Call to order', compact = false, packageName }: { section: string; label?: string; compact?: boolean; packageName?: string }) {
  const className = `call-button ${compact ? 'call-button-compact' : ''}`
  return <a href={`tel:${PHONE_NUMBER}`} className={className} onClick={() => track('click_to_call', { section, ...(packageName ? { package: packageName } : {}), device: /Mobi|Android/i.test(navigator.userAgent) ? 'mobile' : 'desktop' })}><Phone size={17} />{label}{!compact && <ArrowUpRight size={17} />}</a>
}

export function PhoneNumber({ section }: { section: string }) {
  return <a className="phone-number" href={`tel:${PHONE_NUMBER}`} onClick={() => track('click_to_call', { section, device: /Mobi|Android/i.test(navigator.userAgent) ? 'mobile' : 'desktop' })}>(978) 532-1530</a>
}
