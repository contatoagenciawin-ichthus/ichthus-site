'use client'

import { useEffect, useState } from 'react'
import { getTranslator, type SiteLocale } from '@/lib/site-locale'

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
    <div
      className={`sticky-cta fixed inset-x-0 bottom-0 z-40 hidden items-center justify-between gap-3 border-t border-white/10 bg-ink/95 px-[var(--site-margin)] pb-[calc(12px+env(safe-area-inset-bottom))] pt-3 text-paper backdrop-blur-md transition-transform duration-300 ${shown ? 'translate-y-0' : 'pointer-events-none translate-y-full'}`}
      aria-hidden={!shown}
    >
      <p className="text-[14px] leading-tight text-paper/80">{t('Tem um projeto em mente?', 'Have a project in mind?')}</p>
      <a href={locale === 'en-US' ? '/en/contact' : '/pt/contact'} tabIndex={shown ? 0 : -1} className="site-btn shrink-0 bg-red text-paper">
        {t('Iniciar conversa', 'Start a conversation')}
      </a>
    </div>
  )
}
