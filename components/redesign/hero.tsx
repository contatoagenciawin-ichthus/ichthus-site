import Image from 'next/image'
import { RevealOnScroll } from '@/components/redesign/ui/reveal-on-scroll'
import { SplitText } from '@/components/redesign/ui/split-text'
import { getTranslator, type SiteLocale } from '@/lib/site-locale'

type Screen = { client: string; sector: string; desktop: string; mobile: string; href: string }

function BrowserFrame({ src, alt, priority }: { src: string; alt: string; priority?: boolean }) {
  return (
    <div className="overflow-hidden rounded-[10px] border border-white/12 bg-[#11161d] shadow-[0_30px_80px_-30px_rgba(0,0,0,0.8)]">
      <div aria-hidden="true" className="flex h-7 items-center gap-1.5 border-b border-white/10 px-3">
        <span className="h-2 w-2 rounded-full bg-white/20" />
        <span className="h-2 w-2 rounded-full bg-white/20" />
        <span className="h-2 w-2 rounded-full bg-white/20" />
      </div>
      <Image src={src} alt={alt} width={1600} height={1000} sizes="(max-width: 768px) 0px, 45vw" priority={priority} className="block h-auto w-full" />
    </div>
  )
}

function PhoneFrame({ src, alt, sizes }: { src: string; alt: string; sizes: string }) {
  return (
    <div className="overflow-hidden rounded-[26px] border-[5px] border-[#1c232c] bg-[#11161d] shadow-[0_24px_60px_-24px_rgba(0,0,0,0.85)] ring-1 ring-white/10">
      <Image src={src} alt={alt} width={739} height={1600} sizes={sizes} className="block aspect-[390/844] h-auto w-full object-cover object-top" />
    </div>
  )
}

export function Hero({ locale = 'pt-BR' }: { locale?: SiteLocale } = {}) {
  const t = getTranslator(locale)
  const casePath = (slug: string) => (locale === 'en-US' ? `/en/work/${slug}` : `/pt/work/${slug}`)
  const screens: Screen[] = [
    { client: 'Kone Máquinas', sector: t('Indústria · Brasil', 'Industry · Brazil'), desktop: '/work/mosaic/kone-desk.webp', mobile: '/work/mosaic/kone-mob.webp', href: casePath('kone') },
    { client: 'InnovClean', sector: t('Serviços · Reino Unido', 'Services · United Kingdom'), desktop: '/work/mosaic/inno-desk.webp', mobile: '/work/mosaic/inno-mob.webp', href: casePath('innovclean') },
    { client: 'El Kadri e Campos', sector: t('Jurídico · Brasil', 'Legal · Brazil'), desktop: '/work/ekc/desk-home.webp', mobile: '/work/ekc/mob-home.webp', href: casePath('ekc') },
  ]
  const headline = locale === 'en-US' ? ['Global vision.', 'Built to deliver.'] : ['Visão global.', 'Capacidade de execução.']
  const shotAlt = (client: string, device: string) => t(`Captura real do site da ${client} ${device}`, `Actual screenshot of the ${client} website ${device}`)

  return (
    <section
      id="visao"
      aria-labelledby="hero-title"
      data-cursor-surface="dark"
      className="work-mosaic site-dark relative isolate overflow-hidden bg-ink py-16 text-paper md:py-[clamp(96px,10vw,150px)]"
    >
      <div className="site-shell site-grid relative z-10 items-end gap-y-6">
        <div className="col-span-12 lg:col-span-7">
          <p className="mb-4 font-mono text-[11px] uppercase tracking-[0.14em] text-sand">{t('Independente · Desde 2014', 'Independent · Since 2014')}</p>
          <h2 id="hero-title" className="font-display text-[clamp(2.4rem,5.4vw,5rem)] font-extrabold leading-[0.92] tracking-[-0.045em]">
            <SplitText lines={headline} />
          </h2>
        </div>
        <RevealOnScroll className="col-span-12 max-w-[44ch] text-[17px] leading-[1.5] text-paper/85 lg:col-span-5 lg:justify-self-end">
          <p>{t('Estratégia, marca, crescimento e tecnologia. Do Brasil para diferentes mercados. Abaixo, telas reais de sites que entregamos.', 'Strategy, brand, growth, and technology. From Brazil to markets around the world. Below, real screens from websites we delivered.')}</p>
        </RevealOnScroll>
      </div>

      {/* Desktop: browser frames with an overlapping phone */}
      <div className="site-shell relative mt-14 hidden md:block" aria-label={t('Telas reais de projetos entregues', 'Real screens from delivered projects')} role="group">
        <div className="grid grid-cols-12 items-start gap-6">
          <a href={screens[0].href} className="work-mosaic-tile col-span-7 block" data-cursor-label={t('VER', 'VIEW')}>
            <BrowserFrame src={screens[0].desktop} alt={shotAlt(screens[0].client, t('em desktop', 'on desktop'))} />
            <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.12em] text-sand">{screens[0].client} · {screens[0].sector}</p>
          </a>
          <a href={screens[1].href} className="work-mosaic-tile col-span-5 mt-24 block" data-cursor-label={t('VER', 'VIEW')}>
            <BrowserFrame src={screens[1].desktop} alt={shotAlt(screens[1].client, t('em desktop', 'on desktop'))} />
            <p className="mt-3 text-right font-mono text-[11px] uppercase tracking-[0.12em] text-sand">{screens[1].client} · {screens[1].sector}</p>
          </a>
        </div>
        <a href={screens[2].href} className="work-mosaic-tile absolute bottom-[-3rem] left-[50%] block w-[14%] min-w-[150px]" data-cursor-label={t('VER', 'VIEW')}>
          <PhoneFrame src={screens[2].mobile} alt={shotAlt(screens[2].client, t('no celular', 'on mobile'))} sizes="15vw" />
          <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.12em] text-sand">{screens[2].client} · {screens[2].sector}</p>
        </a>
      </div>

      {/* Mobile: swipeable row of real phone screens */}
      <div className="mt-10 md:hidden">
        <ul className="work-mosaic-track m-0 flex list-none snap-x snap-mandatory gap-4 overflow-x-auto px-[var(--site-margin)] pb-2" aria-label={t('Telas reais de projetos entregues', 'Real screens from delivered projects')}>
          {screens.map((screen) => (
            <li key={screen.client} className="w-[58vw] max-w-[260px] shrink-0 snap-start">
              <a href={screen.href} className="block">
                <PhoneFrame src={screen.mobile} alt={shotAlt(screen.client, t('no celular', 'on mobile'))} sizes="58vw" />
                <p className="mt-3 text-[15px] font-semibold leading-tight">{screen.client}</p>
                <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.12em] text-sand">{screen.sector}</p>
              </a>
            </li>
          ))}
        </ul>
      </div>

      <div className="site-shell site-grid mt-12 gap-y-8 md:mt-24">
        <figure className="col-span-12 m-0 border-l-2 border-red pl-5 lg:col-span-7">
          <blockquote className="m-0 text-[18px] leading-[1.45] text-paper md:text-[22px]">
            <p>{t(
              '“A equipe conduz a comunicação com primor e cuidado, do planejamento à execução […]. Recomendamos a agência a quem busca uma parceria séria e comprometida com o crescimento do negócio.”',
              '“The team handles communication with excellence and care, from planning to execution […]. We recommend the agency to anyone looking for a serious partnership committed to business growth.”',
            )}</p>
          </blockquote>
          <figcaption className="mt-4 text-[14px] leading-[1.4] text-paper/75">
            <span className="font-semibold text-paper">Mauricio Campos</span>, {t('sócio fundador, El Kadri e Campos Advogados', 'founding partner, El Kadri e Campos Advogados')}
            <span className="mt-1 block font-mono text-[11px] uppercase tracking-[0.12em] text-sand">{t('Avaliação no Google', 'Google review, translated from Portuguese')}</span>
          </figcaption>
        </figure>
        <div className="col-span-12 flex flex-wrap items-center gap-3 lg:col-span-5 lg:justify-self-end">
          <a href="#projetos" className="site-btn site-btn-light">{t('Ver projetos', 'View work')}</a>
          <a href={locale === 'en-US' ? '/en/contact' : '/pt/contact'} className="site-btn site-btn-outline-light">{t('Iniciar uma conversa', 'Start a conversation')}</a>
        </div>
      </div>
    </section>
  )
}
