import type { Metadata } from 'next'

import { PortfolioComponent } from '@/Portfolio/Component'
import { getCachedGlobal } from '@/utilities/getGlobals'

export default function HomePage() {
  return <PortfolioComponent />
}

export async function generateMetadata(): Promise<Metadata> {
  const portfolio = await getCachedGlobal('portfolio', 1)()
  const favicon =
    portfolio.design?.favicon && typeof portfolio.design.favicon === 'object'
      ? portfolio.design.favicon.url
      : undefined

  return {
    title: portfolio.seo?.title,
    description: portfolio.seo?.description,
    icons: favicon ? { icon: favicon } : undefined,
  }
}
