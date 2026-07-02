'use client'

import React, { useState, useCallback, useEffect, useRef } from 'react'
import './styles.css'

type LendlyHeroProps = {
  logoText: string
  ctaButtonText: string
  ctaButtonLink: string
  badgeText: string
  heading: string
  headingHighlight: string
  description: string
  maxBorrowAmount: string
  features: { label: string }[]
  avatars: { initials: string; color: string }[]
  proofCount: string
  proofText: string
  wizardEyebrow: string
  wizardTimeBadge: string
  stepTitles: { title: string }[]
  stepEncouragements: { text: string }[]
  loanMin: number
  loanMax: number
  durationMin: number
  durationMax: number
  apr: number
  loanPurposes: { label: string }[]
  employmentOptions: { label: string }[]
  creditQuestions: { question: string }[]
  termsLabel: string
  footerText: string
  submitButtonText: string
  doneTitle: string
  doneDescription: string
  redirectUrl: string
}

function formatCurrency(n: number): string {
  return '$' + n.toLocaleString('en-US')
}

function calcMonthly(principal: number, months: number, aprPct: number): number {
  const r = aprPct / 100 / 12
  if (r === 0) return principal / months
  return (principal * r * Math.pow(1 + r, months)) / (Math.pow(1 + r, months) - 1)
}

function formatIncome(val: string): string {
  const digits = val.replace(/\D/g, '')
  if (!digits) return ''
  return Number(digits).toLocaleString('en-US')
}

function formatNationalId(val: string): string {
  const digits = val.replace(/\D/g, '').slice(0, 10)
  if (digits.length > 6) return digits.slice(0, 6) + '-' + digits.slice(6)
  return digits
}

export const LendlyHeroComponent: React.FC<LendlyHeroProps> = (props) => {
  const {
    logoText, ctaButtonText, ctaButtonLink,
    badgeText, heading, headingHighlight, description, maxBorrowAmount,
    features, avatars, proofCount, proofText,
    wizardEyebrow, wizardTimeBadge, stepTitles, stepEncouragements,
    loanMin, loanMax, durationMin, durationMax, apr,
    loanPurposes, employmentOptions, creditQuestions,
    termsLabel, footerText, submitButtonText,
    doneTitle, doneDescription, redirectUrl,
  } = props

  const [step, setStep] = useState(0)
  const [done, setDone] = useState(false)

  const [loanAmount, setLoanAmount] = useState(75000)
  const [duration, setDuration] = useState(24)
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [termsAccepted, setTermsAccepted] = useState(false)

  const [loanPurpose, setLoanPurpose] = useState('')
  const [employment, setEmployment] = useState('')
  const [income, setIncome] = useState('')

  const [creditAnswers, setCreditAnswers] = useState<(boolean | null)[]>(
    Array(creditQuestions?.length || 4).fill(null),
  )

  const [fullName, setFullName] = useState('')
  const [nationalId, setNationalId] = useState('')

  const [touched, setTouched] = useState<Record<string, boolean>>({})
  const [errors, setErrors] = useState<Record<string, string>>({})

  const formRef = useRef<HTMLDivElement>(null)

  const monthly = calcMonthly(loanAmount, duration, apr)

  const markTouched = (field: string) => setTouched((p) => ({ ...p, [field]: true }))

  const validateStep = useCallback(
    (s: number): Record<string, string> => {
      const e: Record<string, string> = {}
      if (s === 0) {
        if (!email) e.email = 'Email is required'
        else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) e.email = 'Enter a valid email'
        if (!phone) e.phone = 'Phone is required'
        else if (phone.replace(/\D/g, '').length < 7) e.phone = 'Enter a valid phone number'
        if (!termsAccepted) e.terms = 'You must accept the terms'
      }
      if (s === 1) {
        if (!loanPurpose) e.loanPurpose = 'Select a loan purpose'
        if (!employment) e.employment = 'Select employment status'
        if (!income) e.income = 'Enter your monthly income'
      }
      if (s === 2) {
        creditAnswers.forEach((a, i) => {
          if (a === null) e[`credit_${i}`] = 'Please answer this question'
        })
      }
      if (s === 3) {
        if (!fullName.trim()) e.fullName = 'Full name is required'
        if (!nationalId) e.nationalId = 'National ID is required'
        else if (nationalId.replace(/\D/g, '').length !== 10)
          e.nationalId = 'Enter a valid 10-digit ID'
      }
      return e
    },
    [email, phone, termsAccepted, loanPurpose, employment, income, creditAnswers, fullName, nationalId],
  )

  useEffect(() => {
    setErrors(validateStep(step))
  }, [step, validateStep])

  const handleNext = () => {
    const allFields: Record<number, string[]> = {
      0: ['email', 'phone', 'terms'],
      1: ['loanPurpose', 'employment', 'income'],
      2: creditAnswers.map((_, i) => `credit_${i}`),
      3: ['fullName', 'nationalId'],
    }
    const t: Record<string, boolean> = {}
    allFields[step]?.forEach((f) => (t[f] = true))
    setTouched((p) => ({ ...p, ...t }))

    const e = validateStep(step)
    if (Object.keys(e).length > 0) {
      setErrors(e)
      return
    }

    if (step < 3) {
      setStep(step + 1)
      setTouched({})
      formRef.current?.scrollTo({ top: 0, behavior: 'smooth' })
    } else {
      setDone(true)
      setTimeout(() => {
        window.location.href = redirectUrl || '/'
      }, 1800)
    }
  }

  const handleBack = () => {
    if (step > 0) {
      setStep(step - 1)
      setTouched({})
    }
  }

  const headingParts = heading.split(headingHighlight)
  const renderHeading = () => {
    if (headingParts.length < 2) return <h1 className="lh-heading">{heading}</h1>
    return (
      <h1 className="lh-heading">
        {headingParts[0]}
        <em className="lh-highlight">{headingHighlight}</em>
        {headingParts[1]}
      </h1>
    )
  }

  const isValid = (field: string) => touched[field] && !errors[field]
  const isInvalid = (field: string) => touched[field] && !!errors[field]

  const fieldClass = (field: string) => {
    if (isValid(field)) return 'lh-input lh-input--valid'
    if (isInvalid(field)) return 'lh-input lh-input--invalid'
    return 'lh-input'
  }

  const renderSocialProof = () => (
    <div className="lh-social-proof">
      <div className="lh-features">
        {features?.map((f, i) => (
          <span key={i} className="lh-feature-badge">
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M2 7l3.5 3.5L12 4" stroke="#15784d" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            {f.label}
          </span>
        ))}
      </div>
      <div className="lh-proof-row">
        <div className="lh-avatars">
          {avatars?.map((a, i) => (
            <span key={i} className="lh-avatar" style={{ backgroundColor: a.color }}>
              {a.initials}
            </span>
          ))}
          <span className="lh-avatar lh-avatar--more">+</span>
        </div>
        <div className="lh-proof-text">
          <div className="lh-stars">{'★★★★★'}</div>
          <span>
            {proofCount} {proofText}
          </span>
        </div>
      </div>
    </div>
  )

  const renderStep0 = () => (
    <div className="lh-step-content">
      <div className="lh-slider-group">
        <label className="lh-slider-label">
          <span>Loan amount</span>
          <strong>{formatCurrency(loanAmount)}</strong>
        </label>
        <input
          type="range"
          min={loanMin}
          max={loanMax}
          step={1000}
          value={loanAmount}
          onChange={(e) => setLoanAmount(Number(e.target.value))}
          className="lh-range"
          style={{ '--pct': `${((loanAmount - loanMin) / (loanMax - loanMin)) * 100}%` } as React.CSSProperties}
        />
        <div className="lh-slider-minmax">
          <span>{formatCurrency(loanMin)}</span>
          <span>{formatCurrency(loanMax)}</span>
        </div>
      </div>

      <div className="lh-slider-group">
        <label className="lh-slider-label">
          <span>Loan duration</span>
          <strong>{duration} months</strong>
        </label>
        <input
          type="range"
          min={durationMin}
          max={durationMax}
          step={1}
          value={duration}
          onChange={(e) => setDuration(Number(e.target.value))}
          className="lh-range"
          style={{ '--pct': `${((duration - durationMin) / (durationMax - durationMin)) * 100}%` } as React.CSSProperties}
        />
        <div className="lh-slider-minmax">
          <span>{durationMin} mo</span>
          <span>{durationMax} mo</span>
        </div>
      </div>

      <div className="lh-estimate">
        <span className="lh-estimate-label">Estimated monthly payment</span>
        <span className="lh-estimate-value">{formatCurrency(Math.round(monthly))}/mo</span>
        <span className="lh-estimate-apr">at {apr}% APR</span>
      </div>

      <div className="lh-field">
        <input
          type="email"
          placeholder="Email address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          onBlur={() => markTouched('email')}
          className={fieldClass('email')}
        />
        {isValid('email') && <span className="lh-check">✓</span>}
        {isInvalid('email') && <span className="lh-error-msg">{errors.email}</span>}
      </div>

      <div className="lh-field">
        <div className="lh-phone-wrap">
          <span className="lh-phone-prefix">+1</span>
          <input
            type="tel"
            placeholder="Phone number"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            onBlur={() => markTouched('phone')}
            className={fieldClass('phone')}
            style={{ paddingLeft: '44px' }}
          />
        </div>
        {isValid('phone') && <span className="lh-check">✓</span>}
        {isInvalid('phone') && <span className="lh-error-msg">{errors.phone}</span>}
      </div>

      <label className={`lh-checkbox-label ${isInvalid('terms') ? 'lh-checkbox-label--invalid' : ''}`}>
        <input
          type="checkbox"
          checked={termsAccepted}
          onChange={(e) => { setTermsAccepted(e.target.checked); markTouched('terms') }}
        />
        <span className="lh-checkbox-box" />
        <span>{termsLabel}</span>
      </label>
      {isInvalid('terms') && <span className="lh-error-msg">{errors.terms}</span>}
    </div>
  )

  const renderStep1 = () => (
    <div className="lh-step-content">
      <div className="lh-mini-summary">
        <span>{formatCurrency(loanAmount)} over {duration} mo</span>
        <span className="lh-mini-sep">·</span>
        <span>{formatCurrency(Math.round(monthly))}/mo</span>
      </div>

      <div className="lh-field">
        <select
          value={loanPurpose}
          onChange={(e) => { setLoanPurpose(e.target.value); markTouched('loanPurpose') }}
          onBlur={() => markTouched('loanPurpose')}
          className={fieldClass('loanPurpose')}
        >
          <option value="">Loan purpose</option>
          {loanPurposes?.map((p, i) => (
            <option key={i} value={p.label}>{p.label}</option>
          ))}
        </select>
        {isValid('loanPurpose') && <span className="lh-check">✓</span>}
        {isInvalid('loanPurpose') && <span className="lh-error-msg">{errors.loanPurpose}</span>}
      </div>

      <div className="lh-field">
        <select
          value={employment}
          onChange={(e) => { setEmployment(e.target.value); markTouched('employment') }}
          onBlur={() => markTouched('employment')}
          className={fieldClass('employment')}
        >
          <option value="">Employment status</option>
          {employmentOptions?.map((o, i) => (
            <option key={i} value={o.label}>{o.label}</option>
          ))}
        </select>
        {isValid('employment') && <span className="lh-check">✓</span>}
        {isInvalid('employment') && <span className="lh-error-msg">{errors.employment}</span>}
      </div>

      <div className="lh-field">
        <div className="lh-income-wrap">
          <span className="lh-income-prefix">$</span>
          <input
            type="text"
            placeholder="Monthly income"
            value={income}
            onChange={(e) => setIncome(formatIncome(e.target.value))}
            onBlur={() => markTouched('income')}
            className={fieldClass('income')}
            style={{ paddingLeft: '28px' }}
          />
        </div>
        {isValid('income') && <span className="lh-check">✓</span>}
        {isInvalid('income') && <span className="lh-error-msg">{errors.income}</span>}
      </div>
    </div>
  )

  const renderStep2 = () => (
    <div className="lh-step-content">
      {creditQuestions?.map((q, i) => (
        <div key={i} className="lh-credit-question">
          <p className="lh-credit-q-text">{q.question}</p>
          <div className="lh-radio-cards">
            <label className={`lh-radio-card ${creditAnswers[i] === true ? 'lh-radio-card--selected' : ''}`}>
              <input
                type="radio"
                name={`credit_${i}`}
                checked={creditAnswers[i] === true}
                onChange={() => {
                  const next = [...creditAnswers]
                  next[i] = true
                  setCreditAnswers(next)
                  markTouched(`credit_${i}`)
                }}
              />
              Yes
            </label>
            <label className={`lh-radio-card ${creditAnswers[i] === false ? 'lh-radio-card--selected' : ''}`}>
              <input
                type="radio"
                name={`credit_${i}`}
                checked={creditAnswers[i] === false}
                onChange={() => {
                  const next = [...creditAnswers]
                  next[i] = false
                  setCreditAnswers(next)
                  markTouched(`credit_${i}`)
                }}
              />
              No
            </label>
          </div>
          {isInvalid(`credit_${i}`) && <span className="lh-error-msg">{errors[`credit_${i}`]}</span>}
        </div>
      ))}
    </div>
  )

  const renderStep3 = () => (
    <div className="lh-step-content">
      <div className="lh-field">
        <input
          type="text"
          placeholder="Full name"
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
          onBlur={() => markTouched('fullName')}
          className={fieldClass('fullName')}
        />
        {isValid('fullName') && <span className="lh-check">✓</span>}
        {isInvalid('fullName') && <span className="lh-error-msg">{errors.fullName}</span>}
      </div>

      <div className="lh-field">
        <input
          type="text"
          placeholder="National ID (10 digits)"
          value={nationalId}
          onChange={(e) => setNationalId(formatNationalId(e.target.value))}
          onBlur={() => markTouched('nationalId')}
          className={fieldClass('nationalId')}
          maxLength={11}
        />
        {isValid('nationalId') && <span className="lh-check">✓</span>}
        {isInvalid('nationalId') && <span className="lh-error-msg">{errors.nationalId}</span>}
      </div>

      <div className="lh-trust-badges">
        <span className="lh-trust-badge">
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <rect x="4" y="1" width="6" height="5" rx="1" stroke="#15784d" strokeWidth="1.5" fill="none" />
            <rect x="2" y="5" width="10" height="8" rx="2" fill="#15784d" />
          </svg>
          SSL encrypted
        </span>
        <span className="lh-trust-badge">
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <path d="M7 1l5 2v4c0 3-2.5 5-5 6-2.5-1-5-3-5-6V3l5-2z" stroke="#15784d" strokeWidth="1.5" fill="none" />
            <path d="M4.5 7l2 2 3-3.5" stroke="#15784d" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          GDPR compliant
        </span>
      </div>
    </div>
  )

  const renderDone = () => (
    <div className="lh-done">
      <div className="lh-spinner" />
      <h3>{doneTitle}</h3>
      <p>{doneDescription}</p>
    </div>
  )

  const stepRenderers = [renderStep0, renderStep1, renderStep2, renderStep3]

  return (
    <section className="lh-hero">
      <header className="lh-header">
        <a href="/" className="lh-logo">
          <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
            <path d="M14 2L24 8L14 14L4 8L14 2Z" fill="#DDA71D" />
            <path d="M14 14L24 8V20L14 26V14Z" fill="#B8860B" />
            <path d="M14 14L4 8V20L14 26V14Z" fill="#DAA520" />
          </svg>
          <span>{logoText}</span>
        </a>
        <a href={ctaButtonLink} className="lh-cta-btn">{ctaButtonText}</a>
      </header>

      <div className="lh-container">
        <div className="lh-left">
          <div className="lh-live-badge">
            <span className="lh-live-dot" />
            {badgeText}
          </div>
          {renderHeading()}
          <p className="lh-description">{description}</p>
          <p className="lh-borrow-amount">{maxBorrowAmount}</p>
          <div className="lh-social-proof--desktop">
            {renderSocialProof()}
          </div>
        </div>

        <div className="lh-right" id="wizard">
          <div className="lh-wizard" ref={formRef}>
            {done ? (
              renderDone()
            ) : (
              <>
                <div className="lh-wizard-header">
                  <div className="lh-wizard-header-top">
                    <span className="lh-wizard-eyebrow">{wizardEyebrow}</span>
                    <span className="lh-wizard-time">{wizardTimeBadge}</span>
                  </div>
                  <h2 className="lh-wizard-title">{stepTitles?.[step]?.title}</h2>
                  <p className="lh-wizard-encourage">{stepEncouragements?.[step]?.text}</p>
                </div>

                <div className="lh-stepper">
                  {[0, 1, 2, 3].map((s) => (
                    <React.Fragment key={s}>
                      <div className={`lh-stepper-node ${s < step ? 'lh-stepper-node--done' : ''} ${s === step ? 'lh-stepper-node--active' : ''}`}>
                        {s < step ? (
                          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                            <path d="M2 7l3.5 3.5L12 4" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                        ) : (
                          s + 1
                        )}
                      </div>
                      {s < 3 && (
                        <div className={`lh-stepper-line ${s < step ? 'lh-stepper-line--done' : ''}`} />
                      )}
                    </React.Fragment>
                  ))}
                </div>

                <div className="lh-wizard-body">
                  {stepRenderers[step]()}
                </div>

                <div className="lh-wizard-nav">
                  {step > 0 && (
                    <button type="button" className="lh-btn-back" onClick={handleBack}>
                      ← Back
                    </button>
                  )}
                  <button
                    type="button"
                    className="lh-btn-next"
                    onClick={handleNext}
                  >
                    {step === 3 ? submitButtonText : 'Continue →'}
                  </button>
                </div>

                <p className="lh-wizard-footer">{footerText}</p>
              </>
            )}
          </div>
        </div>

        <div className="lh-social-proof--mobile">
          {renderSocialProof()}
        </div>
      </div>
    </section>
  )
}

export default LendlyHeroComponent
