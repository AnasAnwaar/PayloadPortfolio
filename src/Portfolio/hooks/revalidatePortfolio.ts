import type { GlobalAfterChangeHook } from 'payload'

import { revalidatePath, revalidateTag } from 'next/cache'

export const revalidatePortfolio: GlobalAfterChangeHook = ({ doc, req: { context, payload } }) => {
  if (!context.disableRevalidate) {
    payload.logger.info('Revalidating portfolio')
    revalidateTag('global_portfolio', 'max')
    revalidatePath('/')
  }

  return doc
}
