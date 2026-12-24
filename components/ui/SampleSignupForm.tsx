'use client'

import { useState } from 'react'
import SectionLabel from '@/components/ui/SectionLabel'
import Button from '@/components/ui/Button'
import { trackEvent } from '@/lib/analytics'

export default function SampleSignupForm() {
  const [email, setEmail] = useState('')
  const [website, setWebsite] = useState('') // honeypot
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (website || !email.trim()) return

    setStatus('submitting')
    try {
      const res = await fetch('/api/sample-signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email.trim() }),
      })
      if (!res.ok) {
        setStatus('error')
        return
      }
      trackEvent('sign_up', { method: 'sample_transmission_one' })
      setStatus('success')
    } catch {
      setStatus('error')
    }
  }

  return (
    <section
      id="transmission-two"
      className="container-prose mx-auto mt-14 rounded-2xl px-6 pt-11 pb-9 md:px-12 md:pt-12 md:pb-11 text-center scroll-mt-28"
      style={{ border: '1px solid rgba(210,175,255,0.14)', background: 'rgba(210,175,255,0.03)' }}
    >
      <SectionLabel text="Transmission Two" className="mb-5" />
      <h2
        className="font-display font-light italic text-[clamp(1.5rem,3vw,2rem)] leading-[1.3] mb-4"
        style={{ color: '#f8f5ff' }}
      >
        The next Transmission, in your inbox.
      </h2>

      {status === 'success' ? (
        <p className="font-body text-[1.02rem] leading-[1.8]" style={{ color: 'rgba(235,228,255,0.72)' }}>
          It&apos;s on its way to you.<br />Check your inbox, and your Promotions tab, just in case.
        </p>
      ) : (
        <>
          <p className="font-body text-[1.02rem] leading-[1.8] mb-7" style={{ color: 'rgba(235,228,255,0.65)' }}>
            <em>The Thoughts You Think Are Thinking You</em>, in full. Sent by Zirka, free.
          </p>
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-2.5 max-w-lg mx-auto">
            <input
              type="text"
              tabIndex={-1}
              autoComplete="off"
              value={website}
              onChange={e => setWebsite(e.target.value)}
              className="absolute -left-[9999px] w-px h-px opacity-0"
              aria-hidden="true"
            />
            <input
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder="Your email"
              required
              autoComplete="email"
              aria-label="Your email"
              suppressHydrationWarning
              className="input-base min-w-0 px-5 py-3 text-sm"
            />
            <Button type="submit" variant="primary" size="md" disabled={status === 'submitting'} className="whitespace-nowrap shrink-0">
              {status === 'submitting' ? 'Sending…' : 'Send Me Transmission Two'}
            </Button>
          </form>
          {status === 'error' && (
            <p className="font-body text-[0.95rem] mt-4" style={{ color: 'rgba(255,170,170,0.85)' }}>
              Something went wrong. Please try again.
            </p>
          )}
          <p className="font-mono text-[9px] tracking-[0.15em] uppercase mt-5" style={{ color: 'rgba(210,175,255,0.4)' }}>
            No noise · Unsubscribe anytime
          </p>
        </>
      )}
    </section>
  )
}
