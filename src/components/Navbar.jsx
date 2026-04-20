import React, { useState, useEffect } from 'react'
import { WalletMultiButton } from '@solana/wallet-adapter-react-ui'
import logo from '../assets/logo.png'

export default function Navbar({ onOpenDemo }) {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const links = [
    { label: 'X', href: 'https://x.com/blomrbuzz', external: true },
    { label: 'GitHub', href: 'https://github.com/blomrbuzz', external: true },
    { label: 'Buy Coin', href: 'https://gmgn.ai', external: true, primary: true },
  ]

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'py-3 glass' : 'py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2.5 group">
          <img
            src={logo}
            alt="blomr logo"
            className="w-9 h-9 transition-transform group-hover:scale-110 group-hover:rotate-6"
          />
          <span className="font-display font-bold text-xl tracking-tight">
            blomr
          </span>
        </a>

        {/* Desktop links */}
        <nav className="hidden md:flex items-center gap-2">
          <button
            onClick={() => onOpenDemo && onOpenDemo('remittance')}
            className="px-4 h-10 flex items-center gap-1.5 rounded-full font-display text-sm text-white/70 hover:text-white hover:bg-white/5 transition"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polygon points="5 3 19 12 5 21 5 3"/>
            </svg>
            Demo
          </button>
          {links.map((l) =>
            l.primary ? (
              <a
                key={l.label}
                href={l.href}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 h-10 flex items-center gap-1.5 rounded-full font-display text-sm font-semibold bg-gradient-to-r from-blomr-green via-blomr-purple to-blomr-pink text-black hover:brightness-110 transition shadow-[0_0_20px_rgba(168,85,247,0.3)]"
              >
                {l.label}
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M7 17L17 7M7 7h10v10" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </a>
            ) : (
              <a
                key={l.label}
                href={l.href}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 h-10 flex items-center gap-1.5 rounded-full font-display text-sm text-white/70 hover:text-white hover:bg-white/5 transition"
              >
                {l.label === 'X' && (
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                  </svg>
                )}
                {l.label === 'GitHub' && (
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 .5C5.73.5.5 5.73.5 12a11.5 11.5 0 008 10.94c.58.11.79-.25.79-.56v-2c-3.24.7-3.92-1.39-3.92-1.39-.53-1.35-1.3-1.7-1.3-1.7-1.06-.73.08-.72.08-.72 1.18.08 1.8 1.21 1.8 1.21 1.04 1.79 2.74 1.27 3.41.97.1-.76.41-1.27.74-1.56-2.59-.3-5.31-1.3-5.31-5.78 0-1.28.46-2.32 1.2-3.14-.12-.3-.52-1.5.11-3.12 0 0 .98-.31 3.2 1.2a11 11 0 015.84 0c2.22-1.51 3.2-1.2 3.2-1.2.63 1.62.23 2.82.11 3.12.75.82 1.2 1.86 1.2 3.14 0 4.49-2.73 5.47-5.33 5.77.42.36.8 1.07.8 2.16v3.2c0 .31.21.68.8.56A11.5 11.5 0 0023.5 12C23.5 5.73 18.27.5 12 .5z"/>
                  </svg>
                )}
                {l.label}
              </a>
            )
          )}
          <div className="ml-2">
            <WalletMultiButton />
          </div>
        </nav>

        {/* Mobile controls */}
        <div className="flex md:hidden items-center gap-2">
          <div className="scale-90 origin-right">
            <WalletMultiButton />
          </div>
          <button
            onClick={() => setOpen(!open)}
            aria-label="Menu"
            className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center"
          >
            <div className="flex flex-col gap-1">
              <span
                className={`block h-0.5 w-4 bg-white transition-transform ${
                  open ? 'translate-y-1.5 rotate-45' : ''
                }`}
              />
              <span className={`block h-0.5 w-4 bg-white transition-opacity ${open ? 'opacity-0' : ''}`} />
              <span
                className={`block h-0.5 w-4 bg-white transition-transform ${
                  open ? '-translate-y-1.5 -rotate-45' : ''
                }`}
              />
            </div>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden slide-down mt-3 mx-4 rounded-2xl glass p-4 flex flex-col gap-2">
          <button
            onClick={() => { setOpen(false); onOpenDemo && onOpenDemo('remittance') }}
            className="px-4 py-3 rounded-xl font-display text-sm flex items-center justify-between text-white/80 hover:bg-white/5"
          >
            <span className="flex items-center gap-2">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polygon points="5 3 19 12 5 21 5 3"/>
              </svg>
              Demo
            </span>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M9 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
          {links.map((l) => (
            <a
              key={l.label}
              href={l.href}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              className={`px-4 py-3 rounded-xl font-display text-sm flex items-center justify-between ${
                l.primary
                  ? 'bg-gradient-to-r from-blomr-green via-blomr-purple to-blomr-pink text-black font-semibold'
                  : 'text-white/80 hover:bg-white/5'
              }`}
            >
              <span>{l.label}</span>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M7 17L17 7M7 7h10v10" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </a>
          ))}
        </div>
      )}
    </header>
  )
}
