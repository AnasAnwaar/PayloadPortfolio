import React from 'react'

import { getCachedGlobal } from '@/utilities/getGlobals'
import { PortfolioView } from './Component.client'

export async function PortfolioComponent() {
  const data = await getCachedGlobal('portfolio', 1)()

  return <PortfolioView data={data} />
}
