import type { Metadata } from "next"
import Link from "next/link"
import { Header } from "@/components/redesign/header"
import { Footer } from "@/components/redesign/footer"
import { ResourceChecklist, ResourceTopic } from "@/components/resources/resource-guide"
import { checklists, topics } from "@/components/resources/video-guide-content"
import "./guide.css"

const title = "Guia de Gravação de Vídeo"
const description = "Como gravar vídeos melhores para redes sociais usando o próprio celular."
const canonical = "/pt/recursos/guia-gravacao-video"

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical },
  // Consultation material: direct access until the editorial publication strategy is approved.
  robots: { index: false, follow: true },
  openGraph: { title, description, url: canonical, type: "article", locale: "pt_BR", siteName: "Ichthus Marketing" },
}

const groups = [
  { id: "antes-de-gravar", label: "Antes de gravar" },
  { id: "tecnica", label: "Técnica de gravação" },
  { id: "comunicacao", label: "Comunicação e ritmo" },
]

const contactLinks = [
  { label: "Site", href: "/pt" },
  { label: "Instagram", href: "https://www.instagram.com/ichthusmarketing/" },
  { label: "WhatsApp", href: "https://wa.me/5519998363352" },
]

function ResourceContacts() {
  return (
    <nav className="guide-contacts" aria-label="Contato Ichthus Marketing">
      {contactLinks.map(({ href, label }) => (
        href.startsWith("/") ? <Link key={label} href={href}>{label}</Link> :
          <a key={label} href={href} target="_blank" rel="noreferrer">{label} <span aria-hidden="true">↗</span></a>
      ))}
    </nav>
  )
}

export default function VideoRecordingGuidePage() {
  return (
    <div className="ichthus-redesign video-guide min-h-screen">
      <Header locale="pt-BR" homeHref="/pt" />
      <main className="guide-main">
        <section className="guide-hero">
          <div className="site-shell">
            <div className="guide-hero-top">
              <p className="guide-label">Ichthus Marketing</p>
              <ResourceContacts />
            </div>
            <h1>{title}</h1>
            <div className="guide-hero-description">
              <p className="guide-dek">{description}</p>
              <p>Um material prático da Ichthus Marketing para ajudar você a gravar com mais clareza, qualidade e segurança antes de enviar seus vídeos para edição.</p>
            </div>
            <nav className="guide-jump-links" aria-label="Seções do guia">
              {groups.map(({ id, label }) => <a key={id} href={`#${id}`}>{label} <span aria-hidden="true">↓</span></a>)}
              <a href="#checklist">Checklists <span aria-hidden="true">↓</span></a>
            </nav>
          </div>
        </section>

        <section className="site-shell guide-opening-wrap">
          <div className="guide-opening">
            <h2>Um bom vídeo começa antes da edição.</h2>
            <div className="guide-opening-copy">
              <p>Um bom vídeo não começa na edição.</p>
              <p>Ele começa na gravação.</p>
              <p>A edição pode cortar erros, ajustar ritmo, inserir legenda, destacar pontos importantes e deixar o conteúdo mais agradável de assistir.</p>
              <p>Mas ela trabalha melhor quando a base já vem bem feita.</p>
            </div>
            <ul className="guide-pillars">
              {["Áudio claro", "Imagem estável", "Boa luz", "Enquadramento correto", "Fala com direção"].map((item) => <li key={item}>{item}</li>)}
            </ul>
            <p className="guide-opening-last">Quanto melhor for o material gravado, mais profissional será o resultado final.</p>
          </div>
        </section>

        <div className="site-shell guide-sections">
          {groups.map(({ id, label }) => (
            <section className="guide-section" id={id} key={id}>
              <div className="guide-section-heading">
                <h2>{label}</h2>
              </div>
              {topics.filter((topic) => topic.group === id).map((topic) => (
                <ResourceTopic id={topic.id} key={topic.id} title={topic.title}>{topic.body}</ResourceTopic>
              ))}
            </section>
          ))}
        </div>

        <section className="guide-checklists-section" id="checklist">
          <div className="site-shell">
            <h2>Checklists de consulta rápida</h2>
            <div className="guide-checklist-grid">
              {checklists.map((checklist) => <ResourceChecklist key={checklist.title} {...checklist} />)}
            </div>
          </div>
        </section>

        <section className="site-shell guide-closing">
          <div>
            <p>Vídeos para redes sociais não precisam ter cara de superprodução.</p>
            <p>Precisam ter uma base bem feita.</p>
          </div>
          <p>Quando a gravação vem com boa luz, áudio claro, enquadramento correto e uma fala organizada, o conteúdo fica mais fácil de assistir e transmite mais profissionalismo.</p>
          <div className="guide-closing-contacts">
            <p className="guide-label">Ichthus Marketing</p>
            <ResourceContacts />
          </div>
        </section>
      </main>
      <Footer locale="pt-BR" homeHref="/pt" />
    </div>
  )
}
