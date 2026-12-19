import type { SiteLocale } from '@/lib/site-locale'

export const WHATSAPP_NUMBER = '5519998056642'
export const WHATSAPP_DISPLAY = '(19) 99805-6642'

export function whatsappHref(locale: SiteLocale) {
  const text = locale === 'en-US'
    ? 'Hi! I found Ichthus through the website and would like to talk about a project.'
    : 'Olá! Vim pelo site da Ichthus e gostaria de conversar sobre um projeto.'
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`
}
