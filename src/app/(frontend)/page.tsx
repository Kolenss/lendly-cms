import { getPayload } from 'payload'
import React from 'react'

import config from '@/payload.config'
import { LendlyHeroComponent } from '@/blocks/LendlyHero/Component'

export default async function HomePage() {
  const payloadConfig = await config
  const payload = await getPayload({ config: payloadConfig })

  const result = await payload.find({
    collection: 'pages',
    where: { slug: { equals: 'home' } },
    limit: 1,
  })

  const page = result.docs[0]
  if (!page) {
    return <div style={{ padding: 40, textAlign: 'center' }}>No home page found. Visit /admin to create one.</div>
  }

  return (
    <>
      {page.layout?.map((block: any, i: number) => {
        if (block.blockType === 'lendlyHero') {
          return <LendlyHeroComponent key={i} {...block} />
        }
        return null
      })}
    </>
  )
}
