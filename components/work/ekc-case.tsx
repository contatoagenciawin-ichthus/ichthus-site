import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import Image from 'next/image'
import { CustomCursor } from '@/components/redesign/ui/custom-cursor'
import { RevealOnScroll } from '@/components/redesign/ui/reveal-on-scroll'
import { Footer } from '@/components/redesign/footer'
import { Header } from '@/components/redesign/header'
import { getTranslator, type SiteLocale } from '@/lib/site-locale'
import { ekcContent } from './ekc-content'

type Locale = 'pt' | 'en'

const site = 'https://www.ichthusmkt.com.br'
const client = 'https://www.ekcadvogados.com.br/'
const hero = '/work/ekc/hero-compact.webp'
const areas = '/work/ekc/areas-compact.webp'
const name = 'El Kadri e Campos Advogados'

const metrics = [
  ['Performance', 'Performance', '96/100', '92/100'],
  ['Acessibilidade', 'Accessibility', '100/100', '100/100'],
  ['Boas práticas', 'Best practices', '100/100', '100/100'],
  ['SEO', 'SEO', '100/100', '100/100'],
  ['LCP', 'LCP', '0.712 s', '0.526 s'],
  ['CLS', 'CLS', '0', '0.000217'],
  ['TBT', 'TBT', '0 ms', '0 ms'],
  ['Speed Index', 'Speed Index', '2.037 s', '3.252 s'],
] as const

const siteLocale = (locale: Locale): SiteLocale => (locale === 'pt' ? 'pt-BR' : 'en-US')

export function ekcMetadata(locale: Locale): Metadata {
  const c = ekcContent[locale]
  const path = `/${locale}/work/ekc`
  return {
    title: { absolute: c.seo },
    description: c.description,
    alternates: { canonical: path, languages: { 'pt-BR': '/pt/work/ekc', en: '/en/work/ekc' } },
    openGraph: {
      title: c.seo,
      description: c.description,
      url: path,
      locale: locale === 'pt' ? 'pt_BR' : 'en',
      alternateLocale: locale === 'pt' ? ['en'] : ['pt_BR'],
      type: 'article',
      images: [{ url: hero, width: 698, height: 868, alt: name }],
    },
  }
}

function Label({ children, dark = false }: { children: ReactNode; dark?: boolean }) {
  return (
    <p className={`font-mono text-[11px] uppercase tracking-[0.14em] ${dark ? 'text-sand' : 'text-graphite'}`}>{children}</p>
  )
}

export default function EkcCase({ locale }: { locale: Locale }) {
  const pt = locale === 'pt'
  const t = getTranslator(siteLocale(locale))
  const c = ekcContent[locale]
  const home = `/${locale}`
  const path = `/${locale}/work/ekc`
  const other = pt ? 'en' : 'pt'
  const number = (v: string) => (pt ? v.replace('.', ',') : v)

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
        headline: c.title,
        description: c.description,
        image: site + hero,
        inLanguage: pt ? 'pt-BR' : 'en',
        mainEntityOfPage: { '@id': `${site}${path}#webpage` },
        author: { '@id': `${site}/#organization` },
        publisher: { '@id': `${site}/#organization` },
        about: { '@type': 'Organization', name, url: client },
      },
    ],
  }

  const speedIndex = [
    { label: t('Desktop compacto', 'Compact desktop'), before: 4.007, after: 2.037, delta: '49.2%' },
    { label: t('Desktop amplo', 'Wide desktop'), before: 9.59, after: 3.252, delta: '66.1%' },
  ]

  return (
    <div className="ichthus-redesign">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }} />
      <CustomCursor />
      <Header locale={siteLocale(locale)} homeHref={home} />

      <main id="inicio" className="pt-[72px]">
        <article>
          {/* Abertura */}
          <section data-cursor-surface="light" className="bg-paper py-[clamp(72px,9vw,140px)] text-ink">
            <div className="site-shell site-grid gap-y-12">
              <div className="col-span-12 flex flex-col gap-6 md:col-span-3">
                <div className="space-y-1 font-mono text-[11px] uppercase leading-[1.9] tracking-[0.12em] text-graphite">
                  <p>{name}</p>
                  <p>{t('Advocacia empresarial', 'Business law')}</p>
                  <p>{t('Brasil / 2026', 'Brazil / 2026')}</p>
                </div>
                <nav aria-label={t('Idioma do case', 'Case study language')} className="flex gap-3 font-mono text-[11px] uppercase tracking-[0.14em]">
                  <span aria-current="page" className="border-b border-ink">{locale.toUpperCase()}</span>
                  <a href={`/${other}/work/ekc`} hrefLang={pt ? 'en' : 'pt-BR'} lang={pt ? 'en' : 'pt-BR'} className="text-graphite hover:text-ink">
                    {other.toUpperCase()}
                  </a>
                </nav>
              </div>
              <div className="col-span-12 md:col-span-9">
                <Label>{t('Projeto selecionado / 06', 'Selected work / 06')}</Label>
                <h1 className="mt-8 max-w-[18ch] font-display text-[clamp(2.6rem,6vw,5.6rem)] font-semibold leading-[0.98] tracking-[-0.04em]">
                  {c.title}
                </h1>
                <div className="mt-12 grid gap-8 border-t border-line pt-8 md:grid-cols-12 md:gap-6">
                  <p className="text-[clamp(1.2rem,1.8vw,1.6rem)] leading-[1.4] tracking-[-0.015em] md:col-span-8">{c.intro}</p>
                  <div className="md:col-span-4">
                    <Label>{t('Escopo', 'Scope')}</Label>
                    <p className="mt-3 text-[15px] leading-[1.6] text-graphite">{c.scope}</p>
                    <a href={client} target="_blank" rel="noreferrer" data-cursor-label={t('VER', 'VIEW')} className="site-link mt-6 inline-flex items-center gap-1 text-[14px] text-ink">
                      <span className="site-link-label">{t('Ver o site no ar', 'Visit the live site')}</span>
                      <span aria-hidden="true" className="site-link-arrow">↗</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Direção visual */}
          <section data-cursor-surface="dark" className="site-dark bg-ink py-[clamp(72px,9vw,140px)] text-paper">
            <div className="site-shell site-grid items-center gap-y-12">
              <div className="col-span-12 md:col-span-5">
                <Label dark>01 / {t('Direção visual', 'Visual direction')}</Label>
                <h2 className="mt-8 font-display text-[clamp(2rem,3.4vw,3rem)] font-semibold leading-[1.04] tracking-[-0.035em]">{c.sections[0].title}</h2>
                {c.sections[0].paragraphs.map((p) => (
                  <p key={p} className="mt-5 max-w-[52ch] text-[16px] leading-[1.6] text-paper/75">{p}</p>
                ))}
              </div>
              <figure className="col-span-12 md:col-span-6 md:col-start-7">
                <RevealOnScroll>
                  <Image
                    src={hero}
                    width={698}
                    height={868}
                    sizes="(max-width: 768px) 90vw, 45vw"
                    priority
                    alt={t('Página inicial real da EK&C em desktop compacto, com fotografia da fachada.', 'Actual EK&C homepage at a compact desktop viewport, showing the building facade.')}
                    className="mx-auto h-auto w-full max-w-[560px] ring-1 ring-white/15"
                  />
                </RevealOnScroll>
                <figcaption className="mx-auto mt-4 max-w-[560px] font-mono text-[11px] leading-[1.7] tracking-[0.04em] text-sand">
                  {t('Captura real de produção, 17/12/2026 · desktop compacto, 713 × 900.', 'Actual production screenshot, 17 December 2026 · compact desktop, 713 × 900.')}
                </figcaption>
              </figure>
            </div>
          </section>

          {/* Conteúdo e ecossistema */}
          <section data-cursor-surface="light" className="bg-paper py-[clamp(72px,9vw,140px)] text-ink">
            <div className="site-shell site-grid items-start gap-y-12">
              <div className="col-span-12 md:col-span-7">
                {[c.sections[1], c.sections[2]].map((s, i) => (
                  <div key={s.title} className="mb-14 border-t border-line pt-8 last:mb-0">
                    <Label>0{i + 2} / {i === 0 ? t('Arquitetura de conteúdo', 'Content architecture') : t('Ecossistema', 'Ecosystem')}</Label>
                    <h2 className="mt-6 max-w-[22ch] font-display text-[clamp(1.8rem,2.8vw,2.5rem)] font-semibold leading-[1.06] tracking-[-0.03em]">{s.title}</h2>
                    {s.paragraphs.map((p) => (
                      <p key={p} className="mt-5 max-w-[62ch] text-[16px] leading-[1.6] text-graphite">{p}</p>
                    ))}
                  </div>
                ))}
              </div>
              <figure className="col-span-12 bg-paper-2 p-5 md:sticky md:top-[104px] md:col-span-4 md:col-start-9 md:p-6">
                <Image
                  src={areas}
                  width={698}
                  height={1480}
                  sizes="(max-width: 768px) 85vw, 30vw"
                  alt={t('Recorte da seção de áreas de atuação, com cartões de serviços jurídicos.', 'Cropped screenshot of the practice areas section, with legal service cards.')}
                  className="h-auto w-full"
                />
                <figcaption className="mt-4 font-mono text-[11px] leading-[1.7] tracking-[0.04em] text-graphite">
                  {t('Recorte da captura de produção: arquitetura das áreas de atuação.', 'Crop of the production screenshot: practice area architecture.')}
                </figcaption>
              </figure>
            </div>
          </section>

          {/* Performance */}
          <section data-cursor-surface="light" className="border-y border-line bg-paper-2 py-[clamp(72px,9vw,140px)] text-ink">
            <div className="site-shell site-grid gap-y-10">
              <div className="col-span-12 md:col-span-5">
                <Label>04 / {t('Performance', 'Performance')}</Label>
                <h2 className="mt-8 font-display text-[clamp(2rem,3.4vw,3rem)] font-semibold leading-[1.04] tracking-[-0.035em]">{c.sections[3].title}</h2>
              </div>
              <div className="col-span-12 md:col-span-6 md:col-start-7 md:pt-12">
                {c.sections[3].paragraphs.map((p) => (
                  <p key={p} className="mb-5 text-[16px] leading-[1.6] text-graphite">{p}</p>
                ))}
              </div>

              <div className="col-span-12 border-t border-line pt-10">
                <h3 className="font-display text-[clamp(1.6rem,2.4vw,2.1rem)] font-semibold tracking-[-0.03em]">{c.sections[4].title}</h3>
                <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.12em] text-graphite">{c.sections[4].paragraphs[0]}</p>
                <div className="mt-8 grid grid-cols-2 border-l border-t border-line md:grid-cols-4">
                  {metrics.slice(0, 4).map(([ptLabel, enLabel, compact, wide]) => (
                    <div key={enLabel} className="border-b border-r border-line bg-paper p-5 md:p-7">
                      <p className="font-display text-[clamp(2.4rem,4vw,3.6rem)] font-semibold leading-none tracking-[-0.04em]">{compact.split('/')[0]}</p>
                      <p className="mt-3 text-[14px] font-medium">{pt ? ptLabel : enLabel}</p>
                      <p className="mt-1 font-mono text-[11px] tracking-[0.04em] text-graphite">
                        {t('Desktop amplo', 'Wide desktop')}: {wide}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="col-span-12 md:col-span-5">
                <h3 className="text-[18px] font-semibold">Speed Index</h3>
                <p className="mt-2 text-[14px] leading-[1.6] text-graphite">
                  {t('Última otimização, testes de laboratório em configurações equivalentes. Menor é melhor.', 'Final optimization, lab tests under matching configurations. Lower is better.')}
                </p>
                {speedIndex.map((d) => (
                  <div key={d.label} className="mt-7">
                    <div className="flex justify-between gap-2 text-[14px] font-medium">
                      <span>{d.label}</span>
                      <span>−{number(d.delta)}</span>
                    </div>
                    {[
                      { label: t('Antes', 'Before'), value: d.before, color: 'bg-sand' },
                      { label: t('Depois', 'After'), value: d.after, color: 'bg-ink' },
                    ].map((b) => (
                      <div key={b.label} className="mt-2 grid grid-cols-[4.5rem_1fr_auto] items-center gap-3 font-mono text-[11px]">
                        <span>{b.label}</span>
                        <span className="h-3 bg-paper" aria-hidden="true">
                          <span className={`block h-full ${b.color}`} style={{ width: `${(b.value / 10) * 100}%` }} />
                        </span>
                        <span className="tabular-nums">{number(b.value.toFixed(3))} s</span>
                      </div>
                    ))}
                  </div>
                ))}
              </div>

              <div className="col-span-12 overflow-x-auto md:col-span-6 md:col-start-7">
                <table className="w-full border-collapse text-left text-[14px]">
                  <caption className="mb-3 text-left font-semibold">{t('Resultados completos — 17/12/2026', 'Full results — 17 December 2026')}</caption>
                  <thead>
                    <tr className="border-b border-ink/30 font-mono text-[11px] uppercase tracking-[0.1em] text-graphite">
                      <th scope="col" className="py-2 pr-2 font-normal">{t('Indicador', 'Metric')}</th>
                      <th scope="col" className="px-1 py-2 font-normal">713 × 900</th>
                      <th scope="col" className="py-2 pl-1 font-normal">1366 × 768</th>
                    </tr>
                  </thead>
                  <tbody>
                    {metrics.map(([p, e, a, b]) => (
                      <tr key={e} className="border-b border-line">
                        <th scope="row" className="py-2.5 pr-2 font-medium">{pt ? p : e}</th>
                        <td className="px-1 py-2.5 tabular-nums">{number(a)}</td>
                        <td className="py-2.5 pl-1 tabular-nums">{number(b)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="col-span-12 md:col-span-10">
                {c.sections[4].paragraphs.slice(1).map((p) => (
                  <p key={p} className="mt-4 text-[14px] leading-[1.65] text-graphite">{p}</p>
                ))}
              </div>
            </div>
          </section>

          {/* IA e método */}
          <section data-cursor-surface="light" className="bg-paper py-[clamp(72px,9vw,140px)] text-ink">
            <div className="site-shell">
              {[c.sections[5], c.sections[6]].map((s, i) => (
                <div key={s.title} className="site-grid gap-y-6 border-t border-line py-10 md:py-14">
                  <div className="col-span-12 md:col-span-5">
                    <Label>0{i + 5} / {i === 0 ? t('Navegação por IA', 'AI-mediated browsing') : t('Método', 'Method')}</Label>
                    <h2 className="mt-6 max-w-[20ch] font-display text-[clamp(1.8rem,2.8vw,2.5rem)] font-semibold leading-[1.06] tracking-[-0.03em]">{s.title}</h2>
                  </div>
                  <div className="col-span-12 md:col-span-6 md:col-start-7">
                    {s.paragraphs.map((p) => (
                      <p key={p} className="mb-5 text-[16px] leading-[1.6] text-graphite">{p}</p>
                    ))}
                  </div>
                </div>
              ))}
              <p className="border-t border-line pt-6 font-mono text-[11px] uppercase tracking-[0.12em] text-graphite">
                {t('Desenvolvimento e direção digital: Ichthus Marketing.', 'Digital direction and development: Ichthus Marketing.')}
              </p>
            </div>
          </section>

          {/* Próximo passo */}
          <section data-cursor-surface="light" className="border-t border-line bg-paper py-[clamp(64px,8vw,120px)] text-ink">
            <div className="site-shell site-grid items-end gap-y-10">
              <h2 className="col-span-12 max-w-[16ch] font-display text-[clamp(2.2rem,4vw,3.6rem)] font-semibold leading-[1.02] tracking-[-0.035em] md:col-span-8">
                {t('Converse com a Ichthus sobre o seu projeto.', 'Talk to Ichthus about your project.')}
              </h2>
              <div className="col-span-12 flex flex-col items-start gap-4 md:col-span-4 md:items-end">
                <a href={`${home}#contato`} data-cursor-label={t('FALAR', 'TALK')} className="site-link inline-flex items-center gap-1 text-[16px] text-ink">
                  <span className="site-link-label">{t('Entrar em contato', 'Get in touch')}</span>
                  <span aria-hidden="true" className="site-link-arrow">↗</span>
                </a>
                <a href={`${home}#projetos`} className="site-link inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-[0.12em] text-graphite">
                  <span className="site-link-label">{t('Ver todos os projetos', 'See all work')}</span>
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
