import type { Payload } from 'payload'

export async function seed(payload: Payload) {
  const existing = await payload.find({
    collection: 'pages',
    where: { slug: { equals: 'home' } },
    limit: 1,
  })

  if (existing.docs.length > 0) return

  await payload.create({
    collection: 'pages',
    data: {
      title: 'Home',
      slug: 'home',
      layout: [
        {
          blockType: 'lendlyHero',
          logoText: 'Lendly®',
          ctaButtonText: 'Apply →',
          ctaButtonLink: '#wizard',
          badgeText: '11 people applying now',
          heading: 'Loans at the lowest total cost',
          headingHighlight: 'lowest total cost',
          description:
            "Compare loan offers from multiple lenders in one simple application. We find you the best rates so you don't have to.",
          maxBorrowAmount: 'Borrow up to $500,000',
          features: [
            { label: 'Low APR' },
            { label: 'Low fees' },
            { label: 'Fast decision' },
            { label: 'Free & no obligation' },
          ],
          avatars: [
            { initials: 'SK', color: '#15784d' },
            { initials: 'MN', color: '#DDA71D' },
            { initials: 'AL', color: '#1a6b8a' },
          ],
          proofCount: '12,000+',
          proofText: 'people have compared loans here',
          wizardEyebrow: 'YOUR APPLICATION',
          wizardTimeBadge: '⚡ Under 2 minutes',
          stepTitles: [
            { title: 'How much do you need?' },
            { title: 'Tell us about your finances' },
            { title: 'A few quick questions' },
            { title: 'Almost there!' },
          ],
          stepEncouragements: [
            { text: 'Start with the basics — it only takes a moment' },
            { text: 'Great progress! Just a few more details' },
            { text: "You're doing great — almost done!" },
            { text: 'Last step — confirm your details' },
          ],
          loanMin: 10000,
          loanMax: 500000,
          durationMin: 12,
          durationMax: 96,
          apr: 8.95,
          loanPurposes: [
            { label: 'Debt consolidation' },
            { label: 'Home improvement' },
            { label: 'Major purchase' },
            { label: 'Medical expenses' },
            { label: 'Other' },
          ],
          employmentOptions: [
            { label: 'Full-time employed' },
            { label: 'Part-time employed' },
            { label: 'Self-employed' },
            { label: 'Retired' },
            { label: 'Student' },
            { label: 'Unemployed' },
          ],
          creditQuestions: [
            { question: 'Are you a homeowner?' },
            { question: 'Have you had any payment defaults?' },
            { question: 'Are you on any credit blacklist?' },
            { question: 'Is this for debt consolidation?' },
          ],
          termsLabel: 'I agree to the terms & conditions and privacy policy',
          footerText: '🔒 Under 2 minutes · completely free · 100% no obligation',
          submitButtonText: 'See my loan options →',
          doneTitle: 'Finding your loan options…',
          doneDescription: 'Redirecting you in a moment',
          redirectUrl: '/',
        },
      ],
    },
  })

  console.log('Seeded home page with LendlyHero block')
}
