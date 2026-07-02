import React from 'react'

export const metadata = {
  title: 'Affordable loans — Lendly',
  description: 'Compare loan offers from multiple lenders in one simple application.',
}

export default async function RootLayout(props: { children: React.ReactNode }) {
  const { children } = props

  return (
    <html lang="en">
      <body style={{ margin: 0, background: '#eef7f5' }}>
        <main>{children}</main>
      </body>
    </html>
  )
}
