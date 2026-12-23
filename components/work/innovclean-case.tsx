import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import Image from 'next/image'
import { CustomCursor } from '@/components/redesign/ui/custom-cursor'
import { RevealOnScroll } from '@/components/redesign/ui/reveal-on-scroll'
import { SplitText } from '@/components/redesign/ui/split-text'
import { Footer } from '@/components/redesign/footer'
import { Header } from '@/components/redesign/header'
import { getTranslator, type SiteLocale } from '@/lib/site-locale'
import { EkcFilm } from './ekc-film'
import { innovcleanContent } from './innovclean-content'

type Locale = 'pt' | 'en'

const site = 'https://www.ichthusmkt.com.br'
const client = 'https://www.innovclean.co.uk/'
const name = 'InnovClean Services'
const img = (file: string) => `/work/innovclean/${file}`

// Cores e tipografia da própria InnovClean (site em produção).
const DEEP = '#003B34'
const LIME = '#B1FD40'
const brandSerif = { fontFamily: 'Georgia, "Times New Roman", serif' }
const palette = [
  { name: 'Green', hex: '#004A40', text: 'text-paper' },
  { name: 'Deep green', hex: '#003B34', text: 'text-paper' },
  { name: 'Lime', hex: '#B1FD40', text: 'text-ink' },
  { name: 'Mint', hex: '#BCD8D5', text: 'text-ink' },
]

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
      images: [{ url: img('desk-home.webp'), width: 2400, height: 1500, alt: name }],
    },
  }
}

function Label({ children, dark = false }: { children: ReactNode; dark?: boolean }) {
  return <p className={`font-mono text-[11px] uppercase tracking-[0.14em] ${dark ? 'text-sand' : 'text-graphite'}`}>{children}</p>
}

function BrowserFrame({ src, alt, sizes, priority = false }: { src: string; alt: string; sizes: string; priority?: boolean }) {
  return (
    <div className="overflow-hidden rounded-[6px] bg-[#0d1215] shadow-[0_40px_120px_-40px_rgba(0,0,0,0.6)] ring-1 ring-white/10">
      <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3">
        <span className="size-2.5 rounded-full bg-white/20" />
        <span className="size-2.5 rounded-full bg-white/20" />
        <span className="size-2.5 rounded-full bg-white/20" />
        <span className="ml-4 hidden truncate font-mono text-[10px] tracking-[0.08em] text-white/45 sm:block">innovclean.co.uk</span>
      </div>
      <Image src={src} alt={alt} width={2400} height={1500} sizes={sizes} priority={priority} className="h-auto w-full" />
    </div>
  )
}

function Phone({ src, alt, className = '' }: { src: string; alt: string; className?: string }) {
  return (
    <div className={`overflow-hidden rounded-[28px] border-[6px] border-[#0d1215] bg-[#0d1215] shadow-[0_40px_100px_-30px_rgba(0,0,0,0.55)] ${className}`}>
      <Image src={src} alt={alt} width={900} height={1948} sizes="(max-width: 768px) 45vw, 20vw" className="h-auto w-full rounded-[22px]" />
    </div>
  )
}

export default function InnovCleanCase({ locale }: { locale: Locale }) {
  const pt = locale === 'pt'
  const t = getTranslator(siteLocale(locale))
  const c = innovcleanContent[locale]
  const home = `/${locale}`
  const path = `/${locale}/work/innovclean`
  const other = pt ? 'en' : 'pt'
  const comparisonImages = [
    ['desk-before-home.webp', 'desk-home.webp'],
    ['desk-before-contact.webp', 'desk-contact.webp'],
  ] as const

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
        image: site + img('desk-home.webp'),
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
        <article>
          {/* 1. Abertura */}
          <section data-cursor-surface="light" className="bg-paper pb-[clamp(56px,7vw,110px)] pt-[clamp(56px,8vw,130px)] text-ink">
            <div className="site-shell site-grid gap-y-10">
              <div className="col-span-12 flex flex-col justify-between gap-8 md:col-span-3">
                <div className="space-y-1 font-mono text-[11px] uppercase leading-[1.9] tracking-[0.12em] text-graphite">
                  <p>{t('Projeto / 02', 'Work / 02')}</p>
                  <p>{name}</p>
                  <p>{c.sector}</p>
                  <p>{c.location} / {c.years}</p>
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
                      <span className="site-link-label">{c.visit}</span>
                      <span aria-hidden="true" className="site-link-arrow">↗</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* 2. Filme de abertura do site, tela cheia */}
          <section data-cursor-surface="dark" aria-label={t('Abertura do site em movimento', 'Website opening in motion')} className="site-dark relative min-h-[88svh] overflow-hidden text-paper" style={{ backgroundColor: DEEP }}>
            <EkcFilm
              src={img('innovclean-hero.mp4')}
              poster={img('innovclean-hero-poster.webp')}
              pauseLabel={t('Pausar vídeo', 'Pause video')}
              playLabel={t('Reproduzir vídeo', 'Play video')}
            />
            <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-[#003B34] via-[#003B34]/45 to-[#003B34]/10" />
            <div className="site-shell relative z-10 flex min-h-[88svh] flex-col justify-end pb-[clamp(40px,6vw,96px)]">
              <p className="text-[clamp(3rem,8vw,8.5rem)] leading-[0.95] tracking-[-0.035em]" style={brandSerif}>
                {c.filmLine[0]} <span style={{ color: LIME }}>{c.filmLine[1]}</span>
              </p>
              <p className="mt-6 max-w-[56ch] font-mono text-[11px] leading-[1.7] tracking-[0.06em] text-paper/70">{c.filmNote}</p>
            </div>
          </section>

          {/* 3. Desafio */}
          <section data-cursor-surface="light" className="bg-paper py-[clamp(88px,11vw,170px)] text-ink">
            <div className="site-shell site-grid gap-y-10">
              <div className="col-span-12 md:col-span-3"><Label>{t('O desafio', 'The challenge')}</Label></div>
              <div className="col-span-12 md:col-span-9">
                <h2 className="max-w-[22ch] font-display text-[clamp(2.2rem,4.4vw,4.4rem)] font-semibold leading-[1.0] tracking-[-0.045em]">{c.challenge.title}</h2>
                <div className="mt-12 grid gap-6 md:grid-cols-2 md:gap-10">
                  {c.challenge.paragraphs.map((p) => (
                    <RevealOnScroll key={p}><p className="text-[17px] leading-[1.6] text-graphite">{p}</p></RevealOnScroll>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* 4. O site, desktop e celular */}
          <section data-cursor-surface="dark" className="site-dark overflow-hidden py-[clamp(72px,9vw,140px)] text-paper" style={{ backgroundColor: DEEP }}>
            <div className="site-shell">
              <div className="relative">
                <RevealOnScroll>
                  <BrowserFrame src={img('desk-home.webp')} priority sizes="(max-width: 768px) 100vw, 82vw" alt={t('Página inicial do site da InnovClean em desktop.', 'InnovClean website homepage on desktop.')} />
                </RevealOnScroll>
                <Phone src={img('mob-home.webp')} alt={t('Página inicial do site no celular.', 'Website homepage on mobile.')} className="absolute -bottom-10 right-[4%] hidden w-[17%] md:block" />
              </div>
              <p className="mt-16 font-mono text-[11px] tracking-[0.06em] text-sand md:mt-20">{t('Capturas da versão em produção, dezembro de 2026.', 'Captures of the production release, December 2026.')}</p>
            </div>
          </section>

          {/* 5. Abordagem */}
          <section data-cursor-surface="light" className="bg-paper py-[clamp(88px,11vw,170px)] text-ink">
            <div className="site-shell site-grid gap-y-10">
              <div className="col-span-12 md:col-span-3"><Label>{t('A abordagem', 'The approach')}</Label></div>
              <div className="col-span-12 divide-y divide-line border-y border-line md:col-span-9">
                {c.principles.map((item, i) => (
                  <RevealOnScroll key={item.title}>
                    <article className="grid gap-4 py-10 md:grid-cols-[80px_1fr_1fr] md:gap-8 md:py-12">
                      <span className="font-mono text-[12px] text-graphite">0{i + 1}</span>
                      <h3 className="font-display text-[clamp(1.6rem,2.4vw,2.2rem)] font-semibold leading-[1.08] tracking-[-0.03em]">{item.title}</h3>
                      <p className="max-w-[48ch] text-[16px] leading-[1.6] text-graphite">{item.text}</p>
                    </article>
                  </RevealOnScroll>
                ))}
              </div>
            </div>
          </section>

          {/* 6. Galeria */}
          <section data-cursor-surface="light" className="bg-paper-2 py-[clamp(88px,11vw,170px)] text-ink">
            <div className="site-shell">
              <div className="site-grid mb-14 items-end gap-y-6">
                <h2 className="col-span-12 font-display text-[clamp(2.2rem,4.4vw,4.4rem)] font-semibold leading-[1.0] tracking-[-0.045em] md:col-span-8">{c.galleryTitle}</h2>
                <p className="col-span-12 font-mono text-[11px] uppercase tracking-[0.12em] text-graphite md:col-span-4 md:text-right">{c.galleryLabels}</p>
              </div>
              <div className="grid gap-6 md:grid-cols-12">
                <RevealOnScroll className="md:col-span-12"><BrowserFrame src={img('desk-services-2.webp')} sizes="(max-width: 768px) 100vw, 90vw" alt={t('Catálogo de serviços, com imagens ilustrativas dos ambientes.', 'Service catalogue with illustrative imagery.')} /></RevealOnScroll>
                <RevealOnScroll className="md:col-span-6"><BrowserFrame src={img('desk-about.webp')} sizes="(max-width: 768px) 100vw, 45vw" alt={t('Página da empresa.', 'About page.')} /></RevealOnScroll>
                <RevealOnScroll className="md:col-span-6"><BrowserFrame src={img('desk-services.webp')} sizes="(max-width: 768px) 100vw, 45vw" alt={t('Abertura da página de serviços.', 'Services page opening.')} /></RevealOnScroll>
              </div>
              <div className="mt-6 grid grid-cols-3 gap-4 rounded-[6px] px-[6%] py-12 md:gap-10 md:py-20" style={{ backgroundColor: DEEP }}>
                <Phone src={img('mob-home.webp')} alt={t('Abertura no celular.', 'Mobile opening screen.')} />
                <Phone src={img('mob-services.webp')} alt={t('Serviços no celular.', 'Services on mobile.')} className="md:translate-y-10" />
                <Phone src={img('mob-contact.webp')} alt={t('Pedido de orçamento no celular.', 'Quote request on mobile.')} />
              </div>
            </div>
          </section>

          {/* 7. Identidade */}
          <section data-cursor-surface="light" className="bg-paper py-[clamp(88px,11vw,170px)] text-ink">
            <div className="site-shell">
              <div className="site-grid gap-y-12">
                <div className="col-span-12 md:col-span-5">
                  <Label>{t('Identidade', 'Identity')}</Label>
                  <h2 className="mt-8 font-display text-[clamp(2rem,3.4vw,3.2rem)] font-semibold leading-[1.02] tracking-[-0.04em]">{c.identity.title}</h2>
                  <p className="mt-6 max-w-[46ch] text-[16px] leading-[1.6] text-graphite">{c.identity.text}</p>
                </div>
                <div className="col-span-12 md:col-span-6 md:col-start-7">
                  <div className="grid grid-cols-2 border-l border-t border-line sm:grid-cols-4">
                    {palette.map((sw) => (
                      <div key={sw.hex} className="border-b border-r border-line">
                        <div className={`flex aspect-[3/4] items-end p-4 ${sw.text}`} style={{ backgroundColor: sw.hex }}>
                          <span className="font-mono text-[10px] tracking-[0.08em]">{sw.hex}</span>
                        </div>
                        <p className="p-3 font-mono text-[10px] uppercase tracking-[0.12em] text-graphite">{sw.name}</p>
                      </div>
                    ))}
                  </div>
                  <div className="mt-8 grid gap-6 border-t border-line pt-8 sm:grid-cols-2">
                    <div>
                      <p className="text-[clamp(3rem,5vw,4.5rem)] leading-none" style={brandSerif}>Aa</p>
                      <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.12em] text-graphite">The Seasons · {t('títulos', 'headlines')}</p>
                    </div>
                    <div>
                      <p className="text-[clamp(3rem,5vw,4.5rem)] font-medium leading-none tracking-[-0.03em]">Aa</p>
                      <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.12em] text-graphite">Glacial Indifference · {t('textos', 'body copy')}</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-[clamp(56px,7vw,110px)] grid gap-6 md:grid-cols-2">
                {(['brand-5.jpg', 'brand-15.jpg', 'brand-16.jpg'] as const).map((file, i) => (
                  <RevealOnScroll key={file} className={i === 0 ? 'md:col-span-2' : ''}>
                    <figure>
                      <Image src={img(file)} alt={c.identity.captions[i]} width={1600} height={900} sizes={i === 0 ? '(max-width: 768px) 100vw, 90vw' : '(max-width: 768px) 100vw, 45vw'} className="h-auto w-full rounded-[6px] ring-1 ring-line" />
                      <figcaption className="mt-3 font-mono text-[11px] tracking-[0.06em] text-graphite">{c.identity.captions[i]}</figcaption>
                    </figure>
                  </RevealOnScroll>
                ))}
              </div>
            </div>
          </section>

          {/* 8. Antes e depois */}
          <section data-cursor-surface="light" className="border-t border-line bg-paper-2 py-[clamp(88px,11vw,170px)] text-ink">
            <div className="site-shell">
              <div className="site-grid mb-14 gap-y-6">
                <div className="col-span-12 md:col-span-3"><Label>{t('Evolução', 'Evolution')}</Label></div>
                <h2 className="col-span-12 font-display text-[clamp(2.2rem,4.4vw,4.4rem)] font-semibold leading-[1.0] tracking-[-0.045em] md:col-span-9">{c.comparison.title}</h2>
              </div>
              <div className="space-y-[clamp(56px,7vw,96px)]">
                {c.comparison.rows.map((row, i) => (
                  <div key={row.label}>
                    <div className="mb-6 flex flex-col gap-2 border-t border-line pt-6 md:flex-row md:items-baseline md:justify-between">
                      <h3 className="font-display text-[clamp(1.5rem,2.2vw,2rem)] font-semibold tracking-[-0.03em]">{row.label}</h3>
                      <p className="max-w-[52ch] text-[15px] leading-[1.6] text-graphite md:text-right">{row.note}</p>
                    </div>
                    <div className="grid gap-6 md:grid-cols-2">
                      <RevealOnScroll>
                        <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.14em] text-graphite">{c.comparison.before}</p>
                        <div className="opacity-85 grayscale-[35%]">
                          <BrowserFrame src={img(comparisonImages[i][0])} sizes="(max-width: 768px) 100vw, 45vw" alt={row.beforeAlt} />
                        </div>
                      </RevealOnScroll>
                      <RevealOnScroll>
                        <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.14em] text-ink">{c.comparison.after}</p>
                        <BrowserFrame src={img(comparisonImages[i][1])} sizes="(max-width: 768px) 100vw, 45vw" alt={row.afterAlt} />
                      </RevealOnScroll>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* 9. A entrega */}
          <section data-cursor-surface="dark" className="site-dark bg-ink py-[clamp(88px,11vw,170px)] text-paper">
            <div className="site-shell">
              <div className="site-grid mb-14 gap-y-6">
                <div className="col-span-12 md:col-span-3"><Label dark>{t('A entrega', 'The release')}</Label></div>
                <div className="col-span-12 md:col-span-9">
                  <h2 className="font-display text-[clamp(2.2rem,4.4vw,4.4rem)] font-semibold leading-[1.0] tracking-[-0.045em]">{c.results.title}</h2>
                  <p className="mt-5 font-mono text-[11px] tracking-[0.06em] text-sand">{c.results.note}</p>
                </div>
              </div>
              <div className="grid border-t border-paper/20 md:grid-cols-3">
                {c.results.stats.map((s) => (
                  <div key={s.label} className="border-b border-paper/20 py-10 md:border-b-0 md:border-r md:px-8 md:first:pl-0 md:last:border-r-0">
                    <p className="font-display text-[clamp(4.5rem,9vw,9rem)] font-semibold leading-[0.9] tracking-[-0.06em]">{s.value}</p>
                    <p className="mt-5 text-[16px] font-medium">{s.label}</p>
                    <p className="mt-2 max-w-[34ch] text-[14px] leading-[1.6] text-paper/65">{s.detail}</p>
                  </div>
                ))}
              </div>

              <details className="group mt-14 border-t border-paper/20 pt-6">
                <summary className="flex cursor-pointer list-none items-center justify-between font-mono text-[11px] uppercase tracking-[0.14em] text-sand">
                  {c.notes.summary}
                  <span aria-hidden="true" className="text-[16px] transition-transform group-open:rotate-45">+</span>
                </summary>
                <div className="mt-8 max-w-[72ch] space-y-4">
                  {c.notes.paragraphs.map((p) => (
                    <p key={p} className="text-[14px] leading-[1.65] text-paper/70">{p}</p>
                  ))}
                </div>
              </details>
            </div>
          </section>

          {/* 10. Chamada */}
          <section data-cursor-surface="dark" className="site-dark py-[clamp(88px,11vw,170px)] text-paper" style={{ backgroundColor: DEEP }}>
            <div className="site-shell site-grid items-end gap-y-10">
              <div className="col-span-12 md:col-span-8">
                <h2 className="max-w-[16ch] font-display text-[clamp(2.6rem,5.4vw,5.4rem)] font-semibold leading-[0.98] tracking-[-0.05em]">{c.cta.title}</h2>
                <p className="mt-6 max-w-[48ch] text-[17px] leading-[1.6] text-paper/70">{c.cta.text}</p>
              </div>
              <div className="col-span-12 flex flex-col items-start gap-5 md:col-span-4 md:items-end">
                <a href={`${home}#contato`} data-cursor-label={t('FALAR', 'TALK')} className="site-link inline-flex items-center gap-1 text-[18px]">
                  <span className="site-link-label">{t('Conversar com a Ichthus', 'Talk to Ichthus')}</span>
                  <span aria-hidden="true" className="site-link-arrow">↗</span>
                </a>
                <a href={client} target="_blank" rel="noreferrer" className="site-link inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-[0.12em] text-sand">
                  <span className="site-link-label">{c.visit}</span>
                  <span aria-hidden="true" className="site-link-arrow">↗</span>
                </a>
                <a href={`/${locale}/work/ekc`} className="site-link inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-[0.12em] text-sand">
                  <span className="site-link-label">{t('Próximo case: El Kadri e Campos', 'Next case: El Kadri e Campos')}</span>
                  <span aria-hidden="true" className="site-link-arrow">→</span>
                </a>
              </div>
            </div>
          </section>
        </article>
      </main>

      <Footer locale={siteLocale(locale)} homeHref={home} />
    </div>
  )
}
