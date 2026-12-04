'use client'

import { useState } from 'react'
import AudioSample from '@/components/ui/AudioSample'

export default function ListenTransmission() {
  const [open, setOpen] = useState(false)

  return (
    <span className="block mt-2.5">
      {!open && (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="inline-flex items-center gap-1.5 font-mono text-[10px] tracking-[0.14em] uppercase text-[rgba(200,166,255,0.85)] hover:text-[#f0ecff] underline underline-offset-4 decoration-[rgba(179,136,255,0.35)] transition-colors duration-200"
        >
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M3 18v-6a9 9 0 0 1 18 0v6" />
            <path d="M21 19a2 2 0 0 1-2 2h-1v-6h3zM3 19a2 2 0 0 0 2 2h1v-6H3z" />
          </svg>
          Listen to Transmission 12
        </button>
      )}
      {open && <AudioSample />}
    </span>
  )
}
