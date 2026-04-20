import React from 'react'

export default function Sponsors() {
  return (
    <section className="py-16 sm:py-24 px-4 sm:px-6 relative">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <div className="inline-block mb-4 text-xs font-mono text-white/50 uppercase tracking-[0.2em]">
            ~ Backed by
          </div>
          <h2 className="font-display font-bold text-2xl sm:text-4xl tracking-tight">
            Powered by the best in the game
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 gap-4 sm:gap-5">
          {/* MoonPay */}
          <div className="card-glow rounded-3xl border border-white/10 bg-blomr-panel/60 backdrop-blur-sm p-6 sm:p-8 group">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-purple-500 to-indigo-700 flex items-center justify-center">
                {/* Moon icon */}
                <svg width="28" height="28" viewBox="0 0 24 24" fill="white">
                  <path d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"/>
                </svg>
              </div>
              <div>
                <div className="font-display font-bold text-xl">MoonPay</div>
                <div className="text-xs font-mono text-white/40">Fiat on-ramp</div>
              </div>
            </div>
            <p className="text-white/60 text-sm sm:text-base leading-relaxed">
              Card &amp; bank rails in 160+ countries. Your users fund blomr
              wallets without ever touching an exchange.
            </p>
          </div>

          {/* Reflect */}
          <div className="card-glow rounded-3xl border border-white/10 bg-blomr-panel/60 backdrop-blur-sm p-6 sm:p-8 group">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blomr-green to-blomr-blue flex items-center justify-center">
                {/* Reflect/prism icon */}
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#050008" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polygon points="12 2 22 20 2 20 12 2"/>
                  <line x1="12" y1="2" x2="12" y2="20"/>
                </svg>
              </div>
              <div>
                <div className="font-display font-bold text-xl">Reflect</div>
                <div className="text-xs font-mono text-white/40">Stablecoin infra</div>
              </div>
            </div>
            <p className="text-white/60 text-sm sm:text-base leading-relaxed">
              Yield-bearing stablecoins that stay stable. The liquidity layer
              under every blomr corridor.
            </p>
          </div>
        </div>

        {/* Stablecoin ticker */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-white/30 font-mono text-xs">
          <span>SUPPORTED</span>
          <span className="w-1 h-1 rounded-full bg-white/20"/>
          <span className="text-white/60">USDC</span>
          <span className="text-white/60">USDT</span>
          <span className="text-white/60">PYUSD</span>
          <span className="text-white/60">USDS</span>
          <span className="text-white/60">EURC</span>
          <span className="w-1 h-1 rounded-full bg-white/20"/>
          <span>SOLANA</span>
        </div>
      </div>
    </section>
  )
}
