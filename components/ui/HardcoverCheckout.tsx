'use client'

import { useEffect, useState } from 'react'
import Button from '@/components/ui/Button'
import { beginHardcoverCheckout } from '@/lib/checkout'

// Keep in step with SHIPPING_CENTS in the create-hardcover-checkout function,
// which sets what is actually charged.
const DESTINATIONS = [
  { code: 'US', name: 'United States', shipping: 0 },
  { code: 'CA', name: 'Canada', shipping: 50 },
  { code: 'GB', name: 'United Kingdom', shipping: 65 },
  { code: 'AU', name: 'Australia', shipping: 80 },
  { code: 'NZ', name: 'New Zealand', shipping: 80 },
]

// Safari ignores the dark background unless its own menu style is turned off,
// which also removes the arrow — so the arrow is drawn here.
const ARROW =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8' fill='none' stroke='%23c8a6ff' stroke-width='1.6'%3E%3Cpath d='M1 1.5l5 5 5-5'/%3E%3C/svg%3E\")"

export default function HardcoverCheckout({ anchor }: { anchor: string }) {
  const [country, setCountry] = useState('US')
  const [isPickingCountry, setIsPickingCountry] = useState(false)
  const [isOpening, setIsOpening] = useState(false)
  const [message, setMessage] = useState<string | null>(null)

  // Safari can bring the page back from Stripe exactly as it was left.
  useEffect(() => {
    const reset = () => setIsOpening(false)
    window.addEventListener('pageshow', reset)
    return () => window.removeEventListener('pageshow', reset)
  }, [])

  const buy = async () => {
    setIsOpening(true)
    setMessage(null)
    // Backing out of Stripe returns here, not to the top of the page.
    window.history.replaceState(window.history.state, '', anchor)
    const problem = await beginHardcoverCheckout(country)
    if (problem) {
      setMessage(problem)
      setIsOpening(false)
    }
  }

  return (
    <div className="flex flex-col gap-3 mt-auto">
      {isPickingCountry && (
        <>
          <label htmlFor="ship-to" className="font-body text-[13px] text-[rgba(235,228,255,0.6)]">
            Ship to
          </label>
          <select
            id="ship-to"
            value={country}
            onChange={e => { setCountry(e.target.value); setMessage(null) }}
            style={{ backgroundImage: ARROW, backgroundRepeat: 'no-repeat', backgroundPosition: 'right 16px center' }}
            className="appearance-none bg-[#1a1430] border border-[rgba(179,136,255,0.18)] rounded-lg pl-4 pr-10 py-3.5 font-body text-[16px] text-[rgba(240,236,255,0.9)] focus:outline-none focus:border-[rgba(179,136,255,0.45)] transition-colors"
          >
            {DESTINATIONS.map(d => (
              <option key={d.code} value={d.code}>
                {d.name}: {d.shipping ? `$${d.shipping} shipping` : 'free shipping'}
              </option>
            ))}
          </select>
        </>
      )}
      {message && (
        <p role="alert" className="font-body text-[13px] text-center text-[rgba(255,140,140,0.85)]">{message}</p>
      )}
      <Button
        variant="solid"
        size="lg"
        onClick={buy}
        disabled={isOpening}
        className="w-full justify-center max-sm:!px-3 max-sm:!tracking-[0.14em]"
      >
        {isOpening ? 'Opening…' : 'Get The Hardcover ✦'}
      </Button>
      {!isPickingCountry && (
        <p className="font-body text-[12px] text-center text-[rgba(235,228,255,0.5)]">
          Free US shipping ·{' '}
          <button
            type="button"
            onClick={() => setIsPickingCountry(true)}
            className="underline underline-offset-4 decoration-[rgba(179,136,255,0.4)] text-[rgba(200,166,255,0.85)] hover:text-[rgba(220,196,255,1)] focus-visible:outline focus-visible:outline-1 focus-visible:outline-[rgba(179,136,255,0.6)] rounded-sm transition-colors"
          >
            Shipping outside the US?
          </button>
        </p>
      )}
    </div>
  )
}
