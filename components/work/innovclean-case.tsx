import type { Metadata } from 'next'
import Image from 'next/image'
import { CustomCursor } from '@/components/redesign/ui/custom-cursor'
import { RevealOnScroll } from '@/components/redesign/ui/reveal-on-scroll'
import { SplitText } from '@/components/redesign/ui/split-text'
import { Footer } from '@/components/redesign/footer'
import { Header } from '@/components/redesign/header'
import { getTranslator, type SiteLocale } from '@/lib/site-locale'
import { innovcleanContent } from './innovclean-content'


type Locale = 'pt' | 'en'

const site = 'https://www.ichthusmkt.com.br'
const client = 'https://www.innovclean.co.uk/'
const name = 'InnovClean Services'
const img = (file: string) => `/work/innovclean/${file}`

const siteLocale = (locale: Locale): SiteLocale => (locale === 'pt' ? 'pt-BR' : 'en-US')

export function innovcleanMetadata(locale: Locale): Metadata {
  const c = innovcleanContent[locale]
  const path = `/${locale}/work/innovclean`
  return {
    title: { absolute: c.seo },
    description: c.description,
    alternates: { canonical: path, languages: { 'pt-BR': '/pt/work/innovclean', en: '/en/work/innovclean' } },
    openGraph: {
      title: c.seo,
      description: c.description,
      url: path,
      locale: locale === 'pt' ? 'pt_BR' : 'en',
      alternateLocale: locale === 'pt' ? ['en'] : ['pt_BR'],
      type: 'article',
      images: [{ url: img('hero.jpg'), width: 1351, height: 545, alt: name }],
    },
  }
}

export default function InnovCleanCase({ locale }: { locale: Locale }) {
  const pt = locale === 'pt'
  const t = getTranslator(siteLocale(locale))
  const c = innovcleanContent[locale]
  const home = `/${locale}`
  const path = `/${locale}/work/innovclean`
  const other = pt ? 'en' : 'pt'

  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'Organization', '@id': `${site}/#organization`, name: 'Ichthus Marketing', url: site },
      {
        '@type': 'WebPage',
        '@id': `${site}${path}#webpage`,
        url: site + path,
        name: c.seo,
        description: c.description,
        inLanguage: pt ? 'pt-BR' : 'en',
        mainEntity: { '@id': `${site}${path}#article` },
      },
      {
        '@type': 'Article',
        '@id': `${site}${path}#article`,
        headline: c.title.join(' '),
        description: c.description,
        image: site + img('hero.jpg'),
        inLanguage: pt ? 'pt-BR' : 'en',
        mainEntityOfPage: { '@id': `${site}${path}#webpage` },
        author: { '@id': `${site}/#organization` },
        publisher: { '@id': `${site}/#organization` },
        about: { '@type': 'Organization', name, url: client },
      },
    ],
  }

  return (
    <div className="ichthus-redesign">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }} />
      <CustomCursor />
      <Header locale={siteLocale(locale)} homeHref={home} />

      <main id="inicio" className="pt-[72px]">
        <article lang={pt ? 'pt-BR' : 'en-GB'}>
          {/* 1. Abertura */}
          <section data-cursor-surface="light" className="bg-paper pb-[clamp(56px,7vw,110px)] pt-[clamp(56px,8vw,130px)] text-ink">
            <div className="site-shell site-grid gap-y-10">
              <div className="col-span-12 flex flex-col justify-between gap-8 md:col-span-3">
                <div className="space-y-1 font-mono text-[11px] uppercase leading-[1.9] tracking-[0.12em] text-graphite">
                  <p>{t('Projeto / 02', 'Work / 02')}</p>
                  <p>{name}</p>
                  <p>{c.location}</p>
                </div>
                <nav aria-label={t('Idioma do case', 'Case study language')} className="flex gap-3 font-mono text-[11px] uppercase tracking-[0.14em]">
                  <span aria-current="page" className="border-b border-ink">{locale.toUpperCase()}</span>
                  <a href={`/${other}/work/innovclean`} hrefLang={pt ? 'en' : 'pt-BR'} lang={pt ? 'en' : 'pt-BR'} className="text-graphite hover:text-ink">{other.toUpperCase()}</a>
                </nav>
              </div>
              <div className="col-span-12 md:col-span-9">
                <h1 className="font-display text-[clamp(3rem,7.6vw,8.2rem)] font-semibold leading-[0.92] tracking-[-0.055em]">
                  <SplitText lines={[...c.title]} />
                </h1>
                <div className="mt-12 grid gap-8 border-t border-line pt-7 md:mt-16 md:grid-cols-12 md:gap-6">
                  <p className="text-[clamp(1.25rem,1.9vw,1.75rem)] leading-[1.35] tracking-[-0.02em] md:col-span-7">{c.lede}</p>
                  <div className="md:col-span-4 md:col-start-9">
                    <p className="text-[14px] leading-[1.6] text-graphite">{c.disciplines}</p>
                    <a href={client} target="_blank" rel="noreferrer" data-cursor-label={t('VER', 'VIEW')} className="site-link mt-5 inline-flex items-center gap-1 text-[14px] text-ink">
                      <span className="site-link-label">{t('Ver o site no ar', 'Visit the live site')}</span>
                      <span aria-hidden="true" className="site-link-arrow">↗</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <div className="bg-paper text-ink" data-cursor-surface="light">
            <div className="site-shell">
              <figure>
                <Image priority src={img(c.hero[0])} width={1351} height={545} sizes="100vw" className="w-full" alt={t('Site da InnovClean com cena de limpeza e botão de orçamento', 'InnovClean homepage showing a cleaner and a quote button')} />
                <figcaption className="mt-3 text-sm text-graphite">{c.hero[1]}</figcaption>
              </figure>
              <p className="mx-auto max-w-3xl py-16 text-[clamp(1.4rem,2.5vw,2.3rem)] leading-tight tracking-tight md:py-28">{c.intro}</p>
              {c.sections.map((section, i) => (
                <section key={section.heading} className="border-t border-line py-14 md:py-24">
                  <div className="site-grid gap-y-6">
                    <div className="col-span-12 md:col-span-5">
                      <p className="mb-5 font-mono text-xs text-graphite">0{i+1} / 05</p>
                      <h2 className="font-display text-[clamp(2rem,4vw,4.5rem)] font-semibold leading-[1.02] tracking-[-0.045em]">{section.heading}</h2>
                    </div>
                    <div className="col-span-12 space-y-5 text-lg leading-relaxed text-graphite md:col-span-6 md:col-start-7">
                      {section.body.map(p => <RevealOnScroll key={p}><p>{p}</p></RevealOnScroll>)}
                    </div>
                  </div>
                  {section.images.length > 0 && (
                    <div className="mt-12 grid gap-7 md:grid-cols-2">
                      {section.images.map(([file, caption], j) => (
                        <figure key={file} className={section.images.length === 1 ? 'mx-auto max-w-3xl md:col-span-2' : section.images.length === 3 && !j ? 'md:col-span-2' : ''}>
                          <a href={img(file)} target="_blank" rel="noopener noreferrer" className="block" data-cursor-label={t('AMPLIAR','ZOOM')} aria-label={t('Ampliar imagem', 'Open full image') + ' · ' + caption}>
                            <div className={i === 1 ? 'relative aspect-[1.2] overflow-hidden' : i === 3 ? 'relative aspect-[0.9] bg-[#f4f4f2]' : file === 'services.jpg' ? 'relative aspect-[1351/1810]' : 'relative aspect-video'}>
                              <Image src={img(file)} alt={caption} fill sizes={section.images.length === 3 && !j ? '100vw' : '(max-width: 768px) 100vw, 55vw'} className={i === 1 ? 'object-cover object-top' : 'object-contain object-top'} />
                            </div>
                          </a>
                          <figcaption className="mt-3 text-sm text-graphite">{caption} ↗</figcaption>
                        </figure>
                      ))}
                    </div>
                  )}
                  {section.after && <p className="mx-auto mt-12 max-w-3xl text-lg leading-relaxed text-graphite">{section.after}</p>}
                </section>
              ))}
            </div>
          </div>
          <section data-cursor-surface="dark" className="site-dark bg-ink py-20 text-paper">
            <div className="site-shell flex flex-wrap items-center justify-between gap-10">
              <a href={client} target="_blank" rel="noreferrer" className="font-display text-4xl tracking-tight">{c.cta} ↗</a>
              <div className="flex flex-col gap-4">
                <a href={home + '#contato'}>{t('Conversar com a Ichthus', 'Talk to Ichthus')} ↗</a>
                <a href={home + '/work/ekc'}>{t('Ver também', 'Explore next')} · El Kadri e Campos →</a>
              </div>
            </div>
          </section>
        </article>
      </main>
      <Footer locale={siteLocale(locale)} homeHref={home} />
    </div>
  )
}
