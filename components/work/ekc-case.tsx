import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { ekcContent } from "./ekc-content"

type Locale = "pt" | "en"
const site = "https://www.ichthusmkt.com.br"
const client = "https://www.ekcadvogados.com.br/"
const hero = "/work/ekc/hero-compact.webp"
const areas = "/work/ekc/areas-compact.webp"
const name = "El Kadri e Campos Advogados"

const metrics = [
  ["Performance", "Performance", "96/100", "92/100"],
  ["Acessibilidade", "Accessibility", "100/100", "100/100"],
  ["Boas práticas", "Best practices", "100/100", "100/100"],
  ["SEO", "SEO", "100/100", "100/100"],
  ["LCP", "LCP", "0.712 s", "0.526 s"],
  ["CLS", "CLS", "0", "0.000217"],
  ["TBT", "TBT", "0 ms", "0 ms"],
  ["Speed Index", "Speed Index", "2.037 s", "3.252 s"],
] as const

export function ekcMetadata(locale: Locale): Metadata {
  const c = ekcContent[locale]
  const path = `/${locale}/work/ekc`
  return {
    title: c.seo,
    description: c.description,
    alternates: { canonical: path, languages: { "pt-BR": "/pt/work/ekc", en: "/en/work/ekc" } },
    openGraph: {
      title: c.seo,
      description: c.description,
      url: path,
      locale: locale === "pt" ? "pt_BR" : "en",
      alternateLocale: locale === "pt" ? ["en"] : ["pt_BR"],
      type: "article",
      images: [{ url: hero, width: 698, height: 868, alt: name }],
    },
  }
}

export function EkcCaseCard({ locale }: { locale: Locale }) {
  const pt = locale === "pt"
  return (
    <Link href={`/${locale}/work/ekc`} className="group block border-b border-black/15">
      <article className="mx-auto grid max-w-[1600px] lg:grid-cols-[0.38fr_0.62fr]">
        <div className="flex min-h-[360px] flex-col justify-between bg-[#eeeae0] p-5 sm:p-8 lg:min-h-[72vh] lg:p-12">
          <div className="flex items-start justify-between gap-6">
            <span className="text-[10px] font-medium uppercase tracking-[0.13em] text-black/65">05 / {name}</span>
            <ArrowUpRight aria-hidden="true" className="h-5 w-5 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
          </div>
          <div className="py-8">
            <h2 className="text-4xl font-bold leading-[0.93] tracking-[-0.06em] sm:text-5xl lg:text-6xl">{ekcContent[locale].title}</h2>
            <p className="mt-6 max-w-sm text-sm leading-6 text-black/70">{pt ? "Design, desenvolvimento web e performance validada em produção para um escritório de advocacia empresarial." : "Design, web development and measured production performance for a business law firm."}</p>
            <p className="mt-7 text-[10px] font-medium uppercase tracking-[0.12em] text-black/65">{pt ? "Design digital / Web / SEO técnico" : "Digital design / Web / Technical SEO"}</p>
          </div>
        </div>
        <div className="flex items-center justify-center bg-[#101a24] p-5 sm:p-10 lg:p-12">
          <Image src={hero} alt={pt ? "Captura da página inicial da EK&C" : "EK&C homepage screenshot"} width={698} height={868} sizes="(max-width: 1023px) 90vw, 40vw" className="h-auto w-full max-w-[490px] shadow-2xl ring-1 ring-white/10" />
        </div>
      </article>
    </Link>
  )
}

export default function EkcCase({ locale }: { locale: Locale }) {
  const pt = locale === "pt"
  const c = ekcContent[locale]
  const path = `/${locale}/work/ekc`
  const other = pt ? "en" : "pt"
  const number = (v: string) => pt ? v.replace(".", ",") : v
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${site}/#organization`,
        name: "Ichthus Marketing",
        alternateName: "Ichthus MKT",
        url: site,
      },
      {
        "@type": "WebPage",
        "@id": `${site}${path}#webpage`,
        url: site + path,
        name: c.seo,
        description: c.description,
        inLanguage: pt ? "pt-BR" : "en",
        mainEntity: { "@id": `${site}${path}#article` },
      },
      {
        "@type": "Article",
        "@id": `${site}${path}#article`,
        headline: c.title,
        description: c.description,
        image: site + hero,
        inLanguage: pt ? "pt-BR" : "en",
        mainEntityOfPage: { "@id": `${site}${path}#webpage` },
        author: { "@id": `${site}/#organization` },
        publisher: { "@id": `${site}/#organization` },
        about: { "@type": "Organization", name, url: client },
      },
    ],
  }
  return (
    <main className="min-h-screen bg-[#f2f0e9] text-[#111]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
      <header className="border-b border-black/15">
        <div className="mx-auto flex max-w-[1600px] flex-wrap items-center justify-between gap-4 px-5 py-5 sm:px-8 lg:px-12">
          <Link href={`/${locale}`} className="text-xl font-bold tracking-[-0.04em]">ICHTHUS</Link>
          <nav aria-label={pt ? "Navegação do projeto" : "Project navigation"} className="flex flex-wrap items-center gap-5 text-xs font-medium">
            <Link href={`/${locale}#work`} className="hover:underline">{pt ? "Projetos" : "Work"}</Link>
            <span className="flex gap-2"><span aria-current="page" className="border-b border-black">{locale.toUpperCase()}</span><Link href={`/${other}/work/ekc`} hrefLang={pt ? "en" : "pt-BR"} lang={pt ? "en" : "pt-BR"} className="text-black/65 hover:underline">{other.toUpperCase()}</Link></span>
            <a href={client} className="flex items-center gap-1 border-b border-black">{pt ? "Ver site" : "Live site"} <ArrowUpRight aria-hidden="true" className="size-3.5" /></a>
          </nav>
        </div>
      </header>
      <article>
        <section className="mx-auto max-w-[1600px] px-5 py-12 sm:px-8 sm:py-20 lg:px-12 lg:py-24">
          <div className="grid gap-8 lg:grid-cols-[0.28fr_0.72fr]">
            <div className="space-y-1 text-xs font-medium uppercase leading-6 tracking-[0.12em] text-black/65">
              <p>{name}</p><p>{pt ? "Advocacia empresarial" : "Business law"}</p><p>{pt ? "Brasil / 2026" : "Brazil / 2026"}</p>
            </div>
            <div>
              <h1 className="max-w-[1100px] text-[clamp(2.75rem,7.4vw,7.75rem)] font-bold leading-[0.92] tracking-[-0.065em]">{c.title}</h1>
              <div className="mt-10 grid gap-6 border-t border-black/15 pt-6 lg:grid-cols-[1.2fr_0.8fr]">
                <p className="text-xl leading-snug tracking-[-0.025em] sm:text-2xl">{c.intro}</p>
                <p className="max-w-sm text-sm leading-6 text-black/70"><strong>{pt ? "Escopo" : "Scope"}:</strong> {c.scope}</p>
              </div>
            </div>
          </div>
        </section>
        <section className="bg-[#101a24] px-5 py-10 text-white sm:px-8 sm:py-16 lg:px-12">
          <figure className="mx-auto grid max-w-[1300px] items-center gap-10 lg:grid-cols-[0.44fr_0.56fr]">
            <div>
              <p className="text-sm font-medium uppercase tracking-[0.12em] text-[#d8ca97]">{name}</p>
              <h2 className="mt-5 text-4xl font-semibold leading-tight tracking-[-0.045em] sm:text-5xl">{c.sections[0].title}</h2>
              {c.sections[0].paragraphs.map((p) => <p key={p} className="mt-5 max-w-xl text-base leading-7 text-white/80">{p}</p>)}
            </div>
            <div className="mx-auto w-full max-w-[590px]">
              <Image src={hero} width={698} height={868} sizes="(max-width: 1023px) 90vw, 45vw" alt={pt ? "Página inicial real da EK&C em desktop compacto, com fotografia da fachada." : "Actual EK&C homepage at a compact desktop viewport, showing the building facade."} className="h-auto w-full ring-1 ring-white/15" />
              <figcaption className="mt-3 text-xs leading-5 text-white/70">{pt ? "Captura real de produção, 17/12/2026 · desktop compacto, 713 × 900." : "Actual production screenshot, 17 December 2026 · compact desktop, 713 × 900."}</figcaption>
            </div>
          </figure>
        </section>
        <section className="mx-auto grid max-w-[1600px] items-start gap-12 px-5 py-16 sm:px-8 lg:grid-cols-2 lg:px-12 lg:py-24">
          <div>
            {[c.sections[1], c.sections[2]].map((s) => <div key={s.title} className="mb-12 border-t border-black/15 pt-6"><h2 className="text-3xl font-bold tracking-[-0.045em] sm:text-4xl">{s.title}</h2>{s.paragraphs.map((p) => <p key={p} className="mt-5 max-w-2xl text-base leading-7 text-black/75">{p}</p>)}</div>)}
          </div>
          <figure className="mx-auto max-w-[500px] bg-[#e9e6da] p-4 sm:p-6">
            <Image src={areas} width={698} height={1480} sizes="(max-width: 1023px) 85vw, 35vw" alt={pt ? "Recorte da seção de áreas de atuação, com cartões de serviços jurídicos." : "Cropped screenshot of the practice areas section, with legal service cards."} className="h-auto w-full" />
            <figcaption className="mt-3 text-xs leading-5 text-black/75">{pt ? "Recorte da captura de produção: arquitetura das áreas de atuação." : "Crop of the production screenshot: practice area architecture."}</figcaption>
          </figure>
        </section>
        <section className="border-y border-black/15 bg-white">
          <div className="mx-auto max-w-[1300px] px-5 py-16 sm:px-8 lg:px-12 lg:py-24">
            <h2 className="text-4xl font-bold tracking-[-0.05em] sm:text-5xl">{c.sections[3].title}</h2>
            {c.sections[3].paragraphs.map(p => <p key={p} className="mt-5 max-w-3xl leading-7 text-black/75">{p}</p>)}
            <h2 className="mt-16 text-3xl font-bold tracking-[-0.04em] sm:text-4xl">{c.sections[4].title}</h2>
            <p className="mt-3 text-sm text-black/70">{c.sections[4].paragraphs[0]}</p>
            <div className="mt-8 grid grid-cols-2 gap-px border border-black/15 bg-black/15 sm:grid-cols-4">
              {metrics.slice(0,4).map(([ptLabel,enLabel,compact,wide]) => <div key={enLabel} className="bg-[#f2f0e9] p-5 sm:p-7"><p className="text-4xl font-bold tracking-tight sm:text-5xl">{compact.split("/")[0]}</p><p className="mt-2 text-sm font-medium">{pt ? ptLabel : enLabel}</p><p className="mt-2 text-xs text-black/65">{pt ? "Desktop amplo" : "Wide desktop"}: {wide}</p></div>)}
            </div>
            <div className="mt-12 grid gap-8 lg:grid-cols-2">
              <div>
                <h3 className="text-xl font-semibold">Speed Index</h3>
                <p className="mt-2 text-sm leading-6 text-black/70">{pt ? "Última otimização, testes de laboratório em configurações equivalentes. Menor é melhor." : "Final optimization, lab tests under matching configurations. Lower is better."}</p>
                {[{ label: pt ? "Desktop compacto" : "Compact desktop", before: 4.007, after: 2.037, delta: "49.2%" },{ label: pt ? "Desktop amplo" : "Wide desktop", before: 9.590, after: 3.252, delta: "66.1%" }].map(d => <div key={d.label} className="mt-6"><div className="flex justify-between gap-2 text-sm font-medium"><span>{d.label}</span><span>−{number(d.delta)}</span></div>{[{label:pt?"Antes":"Before",value:d.before,color:"bg-[#b7b3a8]"},{label:pt?"Depois":"After",value:d.after,color:"bg-[#263c46]"}].map(b => <div key={b.label} className="mt-2 grid grid-cols-[4rem_1fr_auto] items-center gap-2 text-xs"><span>{b.label}</span><span className="h-4 bg-[#f2f0e9]" aria-hidden="true"><span className={`block h-full ${b.color}`} style={{width:`${b.value/10*100}%`}} /></span><span>{number(b.value.toFixed(3))} s</span></div>)}</div>)}
              </div>
              <div className="overflow-x-auto">
                <table className="w-full border-collapse text-left text-sm">
                  <caption className="mb-3 text-left font-semibold">{pt ? "Resultados completos — 17/12/2026" : "Full results — 17 December 2026"}</caption>
                  <thead><tr className="border-b border-black/20"><th scope="col" className="py-2 pr-2">{pt ? "Indicador" : "Metric"}</th><th scope="col" className="py-2 px-1">713 × 900</th><th scope="col" className="py-2 pl-1">1366 × 768</th></tr></thead>
                  <tbody>{metrics.map(([p,e,a,b]) => <tr key={e} className="border-b border-black/10"><th scope="row" className="py-2 pr-2 font-medium">{pt ? p : e}</th><td className="px-1 py-2 tabular-nums">{number(a)}</td><td className="pl-1 py-2 tabular-nums">{number(b)}</td></tr>)}</tbody>
                </table>
              </div>
            </div>
            {c.sections[4].paragraphs.slice(1).map(p => <p key={p} className="mt-6 max-w-4xl text-sm leading-6 text-black/75">{p}</p>)}
          </div>
        </section>
        <section className="mx-auto max-w-[1300px] px-5 py-16 sm:px-8 lg:px-12 lg:py-24">
          {[c.sections[5],c.sections[6]].map(s => <div key={s.title} className="grid gap-6 border-t border-black/15 py-8 lg:grid-cols-[0.4fr_0.6fr]"><h2 className="text-3xl font-bold tracking-[-0.04em] sm:text-4xl">{s.title}</h2><div>{s.paragraphs.map(p => <p key={p} className="mb-5 leading-7 text-black/75">{p}</p>)}</div></div>)}
          <p className="mt-4 border-t border-black/15 pt-6 text-sm font-semibold">{pt ? "Desenvolvimento e direção digital: Ichthus Marketing." : "Digital direction and development: Ichthus Marketing."}</p>
        </section>
      </article>
      <footer className="bg-[#111] text-white">
        <div className="mx-auto flex max-w-[1300px] flex-wrap items-end justify-between gap-8 px-5 py-14 sm:px-8 lg:px-12">
          <h2 className="max-w-2xl text-4xl font-bold tracking-[-0.05em] sm:text-5xl">{pt ? "Converse com a Ichthus sobre seu projeto." : "Discuss your project with Ichthus."}</h2>
          <Link href={`/${locale}/contact`} className="flex items-center gap-2 border-b border-white pb-2 text-sm font-semibold">{pt ? "Entre em contato" : "Get in touch"} <ArrowUpRight aria-hidden="true" className="size-4" /></Link>
        </div>
      </footer>
    </main>
  )
}
