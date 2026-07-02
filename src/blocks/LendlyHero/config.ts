import type { Block } from 'payload'

export const LendlyHero: Block = {
  slug: 'lendlyHero',
  labels: {
    singular: 'Lendly Hero',
    plural: 'Lendly Heroes',
  },
  fields: [
    {
      type: 'collapsible',
      label: 'Header',
      fields: [
        { name: 'logoText', type: 'text', defaultValue: 'Lendly®', required: true },
        { name: 'ctaButtonText', type: 'text', defaultValue: 'Apply →' },
        { name: 'ctaButtonLink', type: 'text', defaultValue: '#wizard' },
      ],
    },
    {
      type: 'collapsible',
      label: 'Hero Copy',
      fields: [
        { name: 'badgeText', type: 'text', defaultValue: '11 people applying now' },
        { name: 'heading', type: 'text', defaultValue: 'Loans at the lowest total cost' },
        { name: 'headingHighlight', type: 'text', defaultValue: 'lowest total cost' },
        {
          name: 'description',
          type: 'textarea',
          defaultValue:
            'Compare loan offers from multiple lenders in one simple application. We find you the best rates so you don\'t have to.',
        },
        { name: 'maxBorrowAmount', type: 'text', defaultValue: 'Borrow up to $500,000' },
      ],
    },
    {
      type: 'collapsible',
      label: 'Social Proof',
      fields: [
        {
          name: 'features',
          type: 'array',
          minRows: 1,
          maxRows: 6,
          defaultValue: [
            { label: 'Low APR' },
            { label: 'Low fees' },
            { label: 'Fast decision' },
            { label: 'Free & no obligation' },
          ],
          fields: [{ name: 'label', type: 'text', required: true }],
        },
        {
          name: 'avatars',
          type: 'array',
          minRows: 1,
          maxRows: 6,
          defaultValue: [
            { initials: 'SK', color: '#15784d' },
            { initials: 'MN', color: '#DDA71D' },
            { initials: 'AL', color: '#1a6b8a' },
          ],
          fields: [
            { name: 'initials', type: 'text', required: true },
            { name: 'color', type: 'text', defaultValue: '#15784d' },
          ],
        },
        { name: 'proofCount', type: 'text', defaultValue: '12,000+' },
        {
          name: 'proofText',
          type: 'text',
          defaultValue: 'people have compared loans here',
        },
      ],
    },
    {
      type: 'collapsible',
      label: 'Wizard Settings',
      fields: [
        { name: 'wizardEyebrow', type: 'text', defaultValue: 'YOUR APPLICATION' },
        { name: 'wizardTimeBadge', type: 'text', defaultValue: '⚡ Under 2 minutes' },
        {
          name: 'stepTitles',
          type: 'array',
          minRows: 4,
          maxRows: 4,
          defaultValue: [
            { title: 'How much do you need?' },
            { title: 'Tell us about your finances' },
            { title: 'A few quick questions' },
            { title: 'Almost there!' },
          ],
          fields: [{ name: 'title', type: 'text', required: true }],
        },
        {
          name: 'stepEncouragements',
          type: 'array',
          minRows: 4,
          maxRows: 4,
          defaultValue: [
            { text: 'Start with the basics — it only takes a moment' },
            { text: 'Great progress! Just a few more details' },
            { text: 'You\'re doing great — almost done!' },
            { text: 'Last step — confirm your details' },
          ],
          fields: [{ name: 'text', type: 'text', required: true }],
        },
        { name: 'loanMin', type: 'number', defaultValue: 10000 },
        { name: 'loanMax', type: 'number', defaultValue: 500000 },
        { name: 'durationMin', type: 'number', defaultValue: 12 },
        { name: 'durationMax', type: 'number', defaultValue: 96 },
        { name: 'apr', type: 'number', defaultValue: 8.95 },
        {
          name: 'loanPurposes',
          type: 'array',
          defaultValue: [
            { label: 'Debt consolidation' },
            { label: 'Home improvement' },
            { label: 'Major purchase' },
            { label: 'Medical expenses' },
            { label: 'Other' },
          ],
          fields: [{ name: 'label', type: 'text', required: true }],
        },
        {
          name: 'employmentOptions',
          type: 'array',
          defaultValue: [
            { label: 'Full-time employed' },
            { label: 'Part-time employed' },
            { label: 'Self-employed' },
            { label: 'Retired' },
            { label: 'Student' },
            { label: 'Unemployed' },
          ],
          fields: [{ name: 'label', type: 'text', required: true }],
        },
        {
          name: 'creditQuestions',
          type: 'array',
          minRows: 4,
          maxRows: 4,
          defaultValue: [
            { question: 'Are you a homeowner?' },
            { question: 'Have you had any payment defaults?' },
            { question: 'Are you on any credit blacklist?' },
            { question: 'Is this for debt consolidation?' },
          ],
          fields: [{ name: 'question', type: 'text', required: true }],
        },
        {
          name: 'termsLabel',
          type: 'text',
          defaultValue: 'I agree to the terms & conditions and privacy policy',
        },
        {
          name: 'footerText',
          type: 'text',
          defaultValue: '🔒 Under 2 minutes · completely free · 100% no obligation',
        },
        { name: 'submitButtonText', type: 'text', defaultValue: 'See my loan options →' },
        { name: 'doneTitle', type: 'text', defaultValue: 'Finding your loan options…' },
        {
          name: 'doneDescription',
          type: 'text',
          defaultValue: 'Redirecting you in a moment',
        },
        { name: 'redirectUrl', type: 'text', defaultValue: '/' },
      ],
    },
  ],
}
