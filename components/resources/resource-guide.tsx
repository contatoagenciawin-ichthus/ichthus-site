import Image from "next/image"
import type { ReactNode } from "react"
import type { LucideIcon } from "lucide-react"
import { Check, ArrowRight } from "lucide-react"

type GuideImage = { src: string; alt: string; caption?: string }

export function MediaBlock({
  title,
  description,
  images,
}: {
  title: string
  description: string
  images: GuideImage[]
}) {
  return (
    <div className={`guide-media guide-media-${images.length}`}>
      <h4>{title}</h4>
      <p>{description}</p>
      <div className="guide-media-grid">
        {images.map((image) => {
          const framing = image.src.startsWith("area-")
          return (
            <figure key={image.src}>
              <Image
                src={`/images/recursos/guia-gravacao-video/${image.src}.webp`}
                alt={image.alt}
                width={framing ? 1080 : 941}
                height={framing ? 1920 : 1672}
                unoptimized
                loading="lazy"
              />
              {(image.caption || images.length > 1) && <figcaption>{image.caption ?? image.alt}</figcaption>}
            </figure>
          )
        })}
      </div>
    </div>
  )
}

export function StepFlow({
  title,
  steps,
}: {
  title: string
  steps: { icon: LucideIcon; label: string }[]
}) {
  return (
    <div className="guide-flow">
      <h4>{title}</h4>
      <ol>
        {steps.map(({ icon: Icon, label }, index) => (
          <li key={index}>
            <span><Icon className="size-4 shrink-0" aria-hidden="true" />{label}</span>
            {index < steps.length - 1 && <ArrowRight className="size-4 shrink-0" aria-hidden="true" />}
          </li>
        ))}
      </ol>
    </div>
  )
}

export function ResourceTopic({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <article id={id} className="guide-topic">
      <h3>{title}</h3>
      <div className="guide-prose">{children}</div>
    </article>
  )
}

export function ResourceChecklist({ title, items }: { title: string; items: string[] }) {
  return (
    <article className="guide-checklist">
      <h3>{title}</h3>
      <ul>
        {items.map((item) => (
          <li key={item}><Check className="size-4 shrink-0" aria-hidden="true" /><span>{item}</span></li>
        ))}
      </ul>
    </article>
  )
}
