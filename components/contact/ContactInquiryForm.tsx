'use client'

import { useEffect, useState, type FormEvent } from 'react'

const INPUT_CLASS =
  'w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-gray-900 outline-none focus:border-violet-600 focus:ring-2 focus:ring-violet-100'

const EMAIL = 'mohdhaziq1962@gmail.com'
const INSTAGRAM = 'https://www.instagram.com/haziq.built'

export default function ContactInquiryForm() {
  const [name, setName] = useState('')
  const [businessType, setBusinessType] = useState('')
  const [budget, setBudget] = useState('')
  const [message, setMessage] = useState('')
  const [copiedEmail, setCopiedEmail] = useState(false)
  const [copiedInquiry, setCopiedInquiry] = useState(false)
  const [statusMsg, setStatusMsg] = useState('')

  useEffect(() => {
    if (typeof window === 'undefined') return
    const params = new URLSearchParams(window.location.search)
    const plan = params.get('plan')?.toLowerCase()
    const project = params.get('project')
    if (plan === 'starter') setBudget('₹2,500–₹6,000')
    else if (plan === 'business') setBudget('₹6,000–₹12,000')
    else if (plan === 'premium') setBudget('₹12,000+')
    if (project) {
      setMessage(`Hi Haziq, I would like to see a demo of ${project} and discuss a similar project.`)
    }
  }, [])

  const buildSummary = () =>
    [
      `Name: ${name.trim() || '(not provided)'}`,
      `Business Type: ${businessType.trim() || '(not provided)'}`,
      `Budget Tier: ${budget || 'Not sure yet'}`,
      '',
      'Project Details:',
      message.trim() || '(no details entered)',
    ].join('\n')

  const copyText = async (text: string, which: 'email' | 'inquiry') => {
    try {
      await navigator.clipboard.writeText(text)
      if (which === 'email') {
        setCopiedEmail(true)
        setTimeout(() => setCopiedEmail(false), 2200)
      } else {
        setCopiedInquiry(true)
        setTimeout(() => setCopiedInquiry(false), 2200)
      }
    } catch {
      setStatusMsg('Could not copy automatically — please select and copy manually.')
    }
  }

  const openGmail = (e: FormEvent) => {
    e.preventDefault()
    const subject = encodeURIComponent(`Website Inquiry — ${businessType.trim() || name.trim() || 'New Project'}`)
    const body = encodeURIComponent(buildSummary())
    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${EMAIL}&su=${subject}&body=${body}`
    window.open(gmailUrl, '_blank', 'noopener,noreferrer')
    setStatusMsg('Opened Gmail compose in a new tab! You can also copy the inquiry or DM on Instagram.')
  }

  const openMailApp = () => {
    const subject = encodeURIComponent(`Website Inquiry — ${businessType.trim() || name.trim() || 'New Project'}`)
    const body = encodeURIComponent(buildSummary())
    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`
  }

  const openInstaWithCopy = async () => {
    if (name.trim() || message.trim()) {
      await copyText(buildSummary(), 'inquiry')
    }
    window.open(INSTAGRAM, '_blank', 'noopener,noreferrer')
    setStatusMsg('Inquiry copied — paste it right into Instagram DM (@haziq.built)!')
  }

  return (
    <div className="grid w-full min-w-0 grid-cols-1 gap-8 mt-10 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,.8fr)]">
      <form onSubmit={openGmail} className="min-w-0 rounded-3xl border border-gray-200 bg-white p-6 md:p-9 shadow-sm">
        <div className="grid sm:grid-cols-2 gap-5">
          <label className="text-sm font-semibold text-gray-800">
            Name *
            <input
              className={`${INPUT_CLASS} mt-2`}
              name="Name"
              required
              minLength={2}
              maxLength={80}
              autoComplete="name"
              placeholder="Your name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </label>
          <label className="text-sm font-semibold text-gray-800">
            Business type *
            <input
              className={`${INPUT_CLASS} mt-2`}
              name="Business Type"
              required
              maxLength={100}
              placeholder="Restaurant, coaching, gym, startup…"
              value={businessType}
              onChange={(e) => setBusinessType(e.target.value)}
            />
          </label>
          <label className="text-sm font-semibold text-gray-800 sm:col-span-2">
            Budget tier *
            <select
              className={`${INPUT_CLASS} mt-2`}
              name="Budget Tier"
              required
              value={budget}
              onChange={(e) => setBudget(e.target.value)}
            >
              <option value="" disabled>
                Select a budget range
              </option>
              <option value="₹2,500–₹6,000">₹2,500–₹6,000 (Starter / Landing Page)</option>
              <option value="₹6,000–₹12,000">₹6,000–₹12,000 (Business Multi-Page)</option>
              <option value="₹12,000+">₹12,000+ (Full-Stack Web App / Android)</option>
              <option value="Not sure yet">Not sure yet — suggest best plan</option>
            </select>
          </label>
          <label className="text-sm font-semibold text-gray-800 sm:col-span-2">
            Project details *
            <textarea
              className={`${INPUT_CLASS} mt-2 min-h-36`}
              name="Message"
              required
              minLength={10}
              maxLength={2000}
              placeholder="What would you like to build? Include key features and timing."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
            />
          </label>
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          <button
            className="rounded-xl bg-violet-700 px-6 py-3.5 text-white font-semibold hover:bg-violet-800 transition-colors"
            type="submit"
          >
            Send via Gmail ↗
          </button>
          <button
            type="button"
            onClick={openMailApp}
            className="rounded-xl border border-gray-300 bg-white px-5 py-3.5 text-gray-800 font-semibold hover:bg-gray-50 transition-colors"
          >
            Open Email App
          </button>
          <button
            type="button"
            onClick={() => void copyText(buildSummary(), 'inquiry')}
            className="rounded-xl border border-violet-200 bg-violet-50 px-5 py-3.5 text-violet-700 font-semibold hover:bg-violet-100 transition-colors"
          >
            {copiedInquiry ? 'Copied Inquiry ✓' : 'Copy Inquiry'}
          </button>
        </div>

        {statusMsg && (
          <p role="status" className="mt-4 rounded-xl border border-violet-100 bg-violet-50 px-4 py-2.5 text-xs font-medium text-violet-800">
            {statusMsg}
          </p>
        )}
        <p className="text-xs text-gray-500 mt-3">
          No account or login needed. Typical response within 2 hours (9 AM – 10 PM IST).
        </p>
      </form>

      <aside className="min-w-0 space-y-5">
        <div className="rounded-3xl border border-violet-100 bg-violet-50 p-7 text-gray-900">
          <h2 className="text-xl font-bold">Prefer a quick message?</h2>
          <p className="text-gray-600 mt-2 text-sm">
            Direct email or Instagram DM — zero phone call pressure, fast replies.
          </p>
          <div className="mt-5 rounded-xl border border-violet-200 bg-white p-3.5 flex items-center justify-between gap-2">
            <a className="font-semibold text-sm text-violet-700 truncate" href={`mailto:${EMAIL}`}>
              {EMAIL}
            </a>
            <button
              type="button"
              onClick={() => void copyText(EMAIL, 'email')}
              className="shrink-0 rounded-lg bg-violet-50 px-3 py-1.5 text-xs font-semibold text-violet-700 hover:bg-violet-100"
            >
              {copiedEmail ? 'Copied ✓' : 'Copy'}
            </button>
          </div>
          <button
            type="button"
            onClick={() => void openInstaWithCopy()}
            className="mt-3 w-full rounded-xl bg-violet-700 px-5 py-3 text-center font-semibold text-white hover:bg-violet-800 transition-colors"
          >
            DM on Instagram (@haziq.built) ↗
          </button>
        </div>

        <div className="rounded-3xl border border-violet-100 bg-violet-50 p-7">
          <h2 className="text-xl font-bold text-gray-900">Free homepage mockup</h2>
          <p className="text-gray-600 mt-2 text-sm">
            See a live custom homepage direction for your business before paying anything.
          </p>
          <a href="/free-mockup" className="inline-block mt-4 font-semibold text-violet-700 hover:underline">
            Explore the free mockup →
          </a>
        </div>
      </aside>
    </div>
  )
}
