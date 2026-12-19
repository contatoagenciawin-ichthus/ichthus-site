'use client'

import { useEffect, useState } from 'react'
import { WhatsAppIcon } from '@/components/redesign/whatsapp-icon'
import { getTranslator, type SiteLocale } from '@/lib/site-locale'
import { whatsappHref } from '@/lib/whatsapp'

// Mobile-only conversation bar. Appears after the opening screen and hides
// again when the contact section or footer is on screen, so it never covers
// the page's own CTA.
export function StickyCta({ locale }: { locale: SiteLocale }) {
  const t = getTranslator(locale)
  const [pastOpening, setPastOpening] = useState(false)
  const [nearEnd, setNearEnd] = useState(false)

  useEffect(() => {
    const onScroll = () => setPastOpening(window.scrollY > window.innerHeight * 0.9)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })

    const targets = [document.getElementById('contato'), document.querySelector('footer')].filter(Boolean) as Element[]
    const visible = new Set<Element>()
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => (entry.isIntersecting ? visible.add(entry.target) : visible.delete(entry.target)))
      setNearEnd(visible.size > 0)
    })
    targets.forEach((target) => observer.observe(target))
    return () => {
      window.removeEventListener('scroll', onScroll)
      observer.disconnect()
    }
  }, [])

  const shown = pastOpening && !nearEnd

  return (
    <>
      <div
        className={`sticky-cta fixed inset-x-0 bottom-0 z-40 hidden items-center gap-3 border-t border-white/10 bg-ink/95 px-[var(--site-margin)] pb-[calc(12px+env(safe-area-inset-bottom))] pt-3 text-paper backdrop-blur-md transition-transform duration-300 ${shown ? 'translate-y-0' : 'pointer-events-none translate-y-full'}`}
        aria-hidden={!shown}
      >
        <a href={whatsappHref(locale)} target="_blank" rel="noopener noreferrer" tabIndex={shown ? 0 : -1} className="site-btn whatsapp-btn flex-1 gap-2">
          <WhatsAppIcon />
          WhatsApp
        </a>
        <a href={locale === 'en-US' ? '/en/contact' : '/pt/contact'} tabIndex={shown ? 0 : -1} className="site-btn sticky-cta-primary flex-1">
          {t('Iniciar conversa', 'Start a conversation')}
        </a>
      </div>
      <a
        href={whatsappHref(locale)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={t('Conversar pelo WhatsApp', 'Chat on WhatsApp')}
        className="whatsapp-float fixed bottom-6 right-6 z-40 hidden h-14 w-14 items-center justify-center rounded-full shadow-[0_10px_30px_-8px_rgba(0,0,0,0.45)] transition-transform duration-200 hover:scale-105"
      >
        <WhatsAppIcon className="h-7 w-7" />
      </a>
    </>
  )
}
