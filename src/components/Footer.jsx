import React from 'react'
import logo from '../assets/logo.png'

export default function Footer() {
  return (
    <footer className="relative border-t border-white/10 mt-16">
      {/* CTA strip */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-20">
        <div className="relative rounded-3xl overflow-hidden p-8 sm:p-12 text-center border border-white/10">
          {/* Background gradient */}
          <div className="absolute inset-0 bg-gradient-to-br from-blomr-green/10 via-blomr-purple/10 to-blomr-pink/10"/>
          <div className="absolute inset-0 opacity-30"
               style={{background: 'conic-gradient(from 0deg at 50% 50%, #2DFFB0, #A855F7, #FF3EA5, #2DFFB0)', filter: 'blur(100px)'}}/>

          <div className="relative">
            <h3 className="font-display font-bold text-3xl sm:text-5xl tracking-tight mb-4">
              Start moving money
              <br/>
              <span className="text-gradient">the way money should move.</span>
            </h3>
            <p className="text-white/60 max-w-xl mx-auto mb-7 text-sm sm:text-base">
              Connect a wallet, or grab $BLOMR to join the party early.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <a
                href="https://gmgn.ai"
                target="_blank"
                rel="noopener noreferrer"
                className="px-7 h-12 flex items-center justify-center gap-2 rounded-full font-display font-semibold text-black bg-gradient-to-r from-blomr-green via-blomr-purple to-blomr-pink shadow-[0_0_30px_rgba(168,85,247,0.4)] hover:shadow-[0_0_40px_rgba(168,85,247,0.7)] hover:scale-[1.02] transition-all"
              >
                Buy $BLOMR
              </a>
              <a
                href="https://x.com/blomrbuzz"
                target="_blank"
                rel="noopener noreferrer"
                className="px-7 h-12 flex items-center justify-center gap-2 rounded-full font-display font-semibold text-white border border-white/15 hover:border-white/30 hover:bg-white/5 transition"
              >
                Follow on X
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/5">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-5">
          <div className="flex items-center gap-2.5">
            <img src={logo} alt="blomr" className="w-7 h-7"/>
            <div>
              <div className="font-display font-semibold leading-none">blomr</div>
              <div className="text-xs text-white/40 font-mono mt-1">stablecoin rails, real flows</div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <a
              href="https://x.com/blomrbuzz"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="X"
              className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:border-white/30 hover:bg-white/5 transition"
            >
              <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
              </svg>
            </a>
            <a
              href="https://github.com/blomrbuzz"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:border-white/30 hover:bg-white/5 transition"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 .5C5.73.5.5 5.73.5 12a11.5 11.5 0 008 10.94c.58.11.79-.25.79-.56v-2c-3.24.7-3.92-1.39-3.92-1.39-.53-1.35-1.3-1.7-1.3-1.7-1.06-.73.08-.72.08-.72 1.18.08 1.8 1.21 1.8 1.21 1.04 1.79 2.74 1.27 3.41.97.1-.76.41-1.27.74-1.56-2.59-.3-5.31-1.3-5.31-5.78 0-1.28.46-2.32 1.2-3.14-.12-.3-.52-1.5.11-3.12 0 0 .98-.31 3.2 1.2a11 11 0 015.84 0c2.22-1.51 3.2-1.2 3.2-1.2.63 1.62.23 2.82.11 3.12.75.82 1.2 1.86 1.2 3.14 0 4.49-2.73 5.47-5.33 5.77.42.36.8 1.07.8 2.16v3.2c0 .31.21.68.8.56A11.5 11.5 0 0023.5 12C23.5 5.73 18.27.5 12 .5z"/>
              </svg>
            </a>
            <a
              href="https://gmgn.ai"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Buy Coin"
              className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:border-white/30 hover:bg-white/5 transition"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="9"/>
                <path d="M8 12h8M12 8v8"/>
              </svg>
            </a>
          </div>

          <div className="text-xs font-mono text-white/30">
            © 2026 blomr · built on solana
          </div>
        </div>
      </div>
    </footer>
  )
}
