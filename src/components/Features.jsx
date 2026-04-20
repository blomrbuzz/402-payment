import React from 'react'

const features = [
  {
    badge: '01',
    title: 'Remittance corridors',
    desc: 'Send USD → INR, PHP, MXN, NGN and more with FX rates 2% better than Wise, XE, or Remitly. Routed through stablecoin liquidity, not banks.',
    demoKey: 'remittance',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 12h18M12 3l9 9-9 9M12 3v18"/>
      </svg>
    ),
    gradient: 'from-blomr-green/20 to-transparent',
    accent: 'text-blomr-green',
    accentColor: '#2DFFB0',
  },
  {
    badge: '02',
    title: 'Merchant acceptance',
    desc: 'Any merchant, any geography. Shoppers pay with stablecoins, merchants receive local currency — or hold. Settlement in under 400ms.',
    demoKey: 'merchant',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="6" width="18" height="13" rx="2"/>
        <path d="M3 10h18M8 15h3"/>
      </svg>
    ),
    gradient: 'from-blomr-purple/20 to-transparent',
    accent: 'text-blomr-purple',
    accentColor: '#A855F7',
  },
  {
    badge: '03',
    title: 'Payroll',
    desc: 'Pay global teams in the currency they want. Contractors in 40 countries get paid same-day, in stablecoins or fiat. No correspondent banks.',
    demoKey: 'payroll',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="9" cy="8" r="4"/>
        <path d="M17 11a3 3 0 100-6M3 21v-1a6 6 0 016-6h0a6 6 0 016 6v1M21 21v-1a5 5 0 00-3-4.58"/>
      </svg>
    ),
    gradient: 'from-blomr-pink/20 to-transparent',
    accent: 'text-blomr-pink',
    accentColor: '#FF3EA5',
  },
  {
    badge: '04',
    title: 'Checkout anywhere',
    desc: 'Buy from Amazon, Shopify, and more using USDC. Our routing layer converts instantly — you pay in crypto, merchants never know the difference.',
    demoKey: 'checkout',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4H6zM3 6h18M16 10a4 4 0 01-8 0"/>
      </svg>
    ),
    gradient: 'from-blomr-blue/20 to-transparent',
    accent: 'text-blomr-blue',
    accentColor: '#5A7FFF',
  },
]

export default function Features({ onOpenDemo }) {
  return (
    <section id="features" className="py-16 sm:py-28 px-4 sm:px-6 relative">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-14">
          <div className="inline-block mb-4 text-xs font-mono text-blomr-purple uppercase tracking-[0.2em]">
            ~ What we do
          </div>
          <h2 className="font-display font-bold text-3xl sm:text-5xl leading-tight tracking-tight">
            Four rails.<br/>
            <span className="text-gradient">One stablecoin layer.</span>
          </h2>
          <p className="text-white/50 text-sm sm:text-base mt-5 max-w-lg mx-auto">
            Every use case below has a live, interactive demo. Tap <span className="text-white/80 font-medium">Try demo</span> on any card.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-4 sm:gap-5">
          {features.map((f) => (
            <div
              key={f.badge}
              className={`card-glow relative rounded-3xl border border-white/10 bg-gradient-to-br ${f.gradient} bg-blomr-panel/60 backdrop-blur-sm p-6 sm:p-8 overflow-hidden group flex flex-col`}
            >
              <div className={`absolute -top-10 -right-10 w-40 h-40 rounded-full blur-3xl opacity-20 group-hover:opacity-40 transition-opacity ${f.accent}`}
                   style={{backgroundColor: 'currentColor'}} />

              <div className="relative flex-1 flex flex-col">
                <div className="flex items-start justify-between mb-6">
                  <div className={`w-12 h-12 rounded-2xl border border-white/10 bg-white/5 flex items-center justify-center ${f.accent}`}>
                    {f.icon}
                  </div>
                  <span className="font-mono text-xs text-white/30">{f.badge}</span>
                </div>

                <h3 className="font-display font-bold text-xl sm:text-2xl mb-3">{f.title}</h3>
                <p className="text-white/60 text-sm sm:text-base leading-relaxed flex-1">{f.desc}</p>

                <button
                  onClick={() => onOpenDemo(f.demoKey)}
                  className="mt-6 inline-flex items-center gap-2 px-4 h-10 rounded-full border text-sm font-semibold transition-all self-start hover:scale-[1.03]"
                  style={{
                    borderColor: `${f.accentColor}50`,
                    backgroundColor: `${f.accentColor}15`,
                    color: f.accentColor,
                    fontFamily: '"Space Grotesk", sans-serif',
                  }}
                >
                  Try demo
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12h14M13 6l6 6-6 6"/>
                  </svg>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
