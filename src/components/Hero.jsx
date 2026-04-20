import React from 'react'
import logo from '../assets/logo.png'

export default function Hero({ onOpenDemo }) {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-28 pb-20 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto w-full">
        {/* Status chip */}
        <div className="flex justify-center mb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-white/10 bg-white/5 backdrop-blur text-xs font-mono">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blomr-green opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-blomr-green"></span>
            </span>
            <span className="text-white/70">Live on Solana</span>
            <span className="text-white/30">·</span>
            <span className="text-gradient font-semibold">Beta</span>
          </div>
        </div>

        {/* Logo showcase */}
        <div className="flex justify-center mb-8">
          <div className="relative">
            <div className="absolute inset-0 blur-3xl opacity-50 animate-pulse-slow"
                 style={{background: 'conic-gradient(from 0deg, #2DFFB0, #A855F7, #FF3EA5, #2DFFB0)'}} />
            <img
              src={logo}
              alt="blomr"
              className="relative w-24 h-24 sm:w-32 sm:h-32 animate-float"
            />
          </div>
        </div>

        {/* Headline */}
        <h1 className="font-display font-bold text-center text-4xl sm:text-6xl md:text-7xl lg:text-8xl leading-[0.95] tracking-tight mb-6">
          Stablecoin rails for
          <br />
          <span className="text-gradient">real-world flows.</span>
        </h1>

        {/* Subhead */}
        <p className="text-center text-base sm:text-lg md:text-xl text-white/60 max-w-2xl mx-auto mb-10 leading-relaxed">
          Remittance corridors, merchant acceptance, and payroll — all built on
          stablecoins. Faster settlement, better FX, zero bank friction.
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row gap-3 justify-center items-center mb-16">
          <button
            onClick={() => onOpenDemo('remittance')}
            className="w-full sm:w-auto px-7 h-12 flex items-center justify-center gap-2 rounded-full font-display font-semibold text-black bg-gradient-to-r from-blomr-green via-blomr-purple to-blomr-pink shadow-[0_0_30px_rgba(168,85,247,0.4)] hover:shadow-[0_0_40px_rgba(168,85,247,0.7)] hover:scale-[1.02] transition-all"
          >
            Try the demo
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
          <a
            href="https://gmgn.ai"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto px-7 h-12 flex items-center justify-center gap-2 rounded-full font-display font-semibold text-white border border-white/15 hover:border-white/30 hover:bg-white/5 transition"
          >
            Buy $BLOMR
          </a>
        </div>

        {/* Hero stats strip */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-px rounded-2xl overflow-hidden border border-white/10 bg-white/[0.02] backdrop-blur-sm max-w-4xl mx-auto">
          {[
            { k: '2%', v: 'Better FX rates' },
            { k: '<400ms', v: 'Settlement' },
            { k: '$0.0001', v: 'Avg tx fee' },
            { k: '180+', v: 'Corridors' },
          ].map((s, i) => (
            <div key={i} className="p-5 bg-blomr-bg/60 text-center">
              <div className="font-display font-bold text-2xl sm:text-3xl text-gradient mb-1">{s.k}</div>
              <div className="text-xs text-white/50 uppercase tracking-wider font-mono">{s.v}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
