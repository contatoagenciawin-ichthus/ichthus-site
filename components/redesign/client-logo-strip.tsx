import Image from 'next/image'
import { Marquee } from '@/components/redesign/ui/marquee'
import { getTranslator, type SiteLocale } from '@/lib/site-locale'

// Client logos already published in /public/images/logos. Only logos with a
// transparent background are listed, so the strip reads as one row on paper.
const logos: Array<[number, string]> = [
  [27, 'InnovClean Services'],
  [35, 'LA Climatização'],
  [28, 'Instituto BellaVida'],
  [4, 'Arquitetura Mais'],
  [6, 'Azigos'],
  [34, 'KNN Idiomas Americana'],
  [8, 'Boavita'],
  [21, 'Farneze Transporte Expresso'],
  [62, 'VeritasMedi'],
  [43, 'Clínica Neuropsicolux'],
  [9, 'casArte'],
  [25, 'Horta Frezzarin'],
  [48, 'Primo'],
  [14, 'Dog Bistrô'],
]

export function ClientLogoStrip({ locale }: { locale: SiteLocale }) {
  const t = getTranslator(locale)
  return (
    <div className="client-logo-strip mt-12 border-t border-black/15 pt-5 md:hidden">
      <p className="mb-4 text-[12px] font-medium uppercase tracking-[0.12em] text-black/55">{t('Marcas que confiaram na Ichthus', 'Brands that trusted Ichthus')}</p>
      <Marquee label={t('Clientes da Ichthus', 'Ichthus clients')} className="-mx-[var(--site-margin)] overflow-hidden">
        <ul className="m-0 flex list-none items-center gap-8 p-0 pr-8">
          {logos.map(([id, name]) => (
            <li key={id} className="flex h-14 w-[112px] shrink-0 items-center justify-center">
              <Image src={`/images/logos/logo-${id}.png`} alt={name} width={192} height={96} sizes="112px" className="max-h-14 w-auto object-contain opacity-80 mix-blend-multiply grayscale" />
            </li>
          ))}
        </ul>
      </Marquee>
    </div>
  )
}
