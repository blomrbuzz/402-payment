import React, { useState, useEffect } from 'react'

const products = [
  { id: 1, name: 'Sony WH-1000XM5', sub: 'Wireless Noise Cancelling Headphones', price: 349.99, emoji: '🎧' },
  { id: 2, name: 'Kindle Paperwhite', sub: '16 GB · Signature Edition', price: 189.99, emoji: '📖' },
  { id: 3, name: 'Logitech MX Master 3S', sub: 'Wireless Performance Mouse', price: 99.99, emoji: '🖱️' },
]

export default function CheckoutDemo() {
  const [product, setProduct] = useState(products[0])
  const [phase, setPhase] = useState('browse') // browse | pay | confirming | done

  useEffect(() => {
    if (phase === 'confirming') {
      const t = setTimeout(() => setPhase('done'), 1400)
      return () => clearTimeout(t)
    }
  }, [phase])

  if (phase === 'browse') {
    return (
      <div className="p-6 sm:p-8">
        <div className="text-center mb-6">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border text-xs mb-3"
               style={{ background: 'rgba(255,153,0,0.1)', borderColor: 'rgba(255,153,0,0.3)', fontFamily: '"JetBrains Mono", monospace', color: '#FF9900' }}>
            🛒 amazon.com
          </div>
          <div className="text-sm text-white/50">Pick a product to buy with stablecoins</div>
        </div>

        <div className="space-y-3 max-w-md mx-auto">
          {products.map(p => (
            <button key={p.id} onClick={() => { setProduct(p); setPhase('pay') }}
                    className="w-full p-4 rounded-2xl border border-white/10 bg-white/[0.02] hover:bg-white/[0.05] hover:border-white/20 transition text-left flex items-center gap-4">
              <div className="w-14 h-14 rounded-xl bg-white/5 flex items-center justify-center text-3xl flex-shrink-0">
                {p.emoji}
              </div>
              <div className="flex-1 min-w-0">
                <div className="font-semibold truncate" style={{ fontFamily: '"Space Grotesk", sans-serif' }}>{p.name}</div>
                <div className="text-xs text-white/50 truncate">{p.sub}</div>
              </div>
              <div className="text-right flex-shrink-0">
                <div className="font-bold" style={{ fontFamily: '"Space Grotesk", sans-serif' }}>${p.price}</div>
                <div className="text-xs" style={{ fontFamily: '"JetBrains Mono", monospace', color: '#2DFFB0' }}>via blomr</div>
              </div>
            </button>
          ))}
        </div>
      </div>
    )
  }

  if (phase === 'pay') {
    const fee = 0.00024
    const usdc = product.price // 1:1
    return (
      <div className="p-6 sm:p-8 max-w-md mx-auto">
        {/* Product summary */}
        <div className="flex items-center gap-3 p-3 rounded-2xl border border-white/10 bg-white/[0.02] mb-5">
          <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center text-2xl flex-shrink-0">
            {product.emoji}
          </div>
          <div className="flex-1 min-w-0">
            <div className="text-sm font-semibold truncate" style={{ fontFamily: '"Space Grotesk", sans-serif' }}>{product.name}</div>
            <div className="text-xs text-white/50 truncate">{product.sub}</div>
          </div>
          <div className="text-right flex-shrink-0">
            <div className="font-bold" style={{ fontFamily: '"Space Grotesk", sans-serif' }}>${product.price}</div>
          </div>
        </div>

        {/* Wallet balance */}
        <div className="mb-5 p-4 rounded-2xl border"
             style={{ background: 'linear-gradient(135deg, rgba(45,255,176,0.05), rgba(168,85,247,0.05))', borderColor: 'rgba(168,85,247,0.2)' }}>
          <div className="flex items-center justify-between mb-3">
            <div className="text-xs text-white/50 uppercase tracking-wider" style={{ fontFamily: '"JetBrains Mono", monospace' }}>Your wallet</div>
            <div className="text-xs text-white/40" style={{ fontFamily: '"JetBrains Mono", monospace' }}>4Bz...8Rk9</div>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-bold" style={{ fontFamily: '"Space Grotesk", sans-serif' }}>2,847.33</span>
            <span className="text-sm text-white/60">USDC</span>
          </div>
          <div className="text-xs text-white/40 mt-1" style={{ fontFamily: '"JetBrains Mono", monospace' }}>on Solana</div>
        </div>

        {/* Flow: USDC → USD */}
        <div className="mb-5">
          <div className="text-xs text-white/50 uppercase tracking-wider mb-2" style={{ fontFamily: '"JetBrains Mono", monospace' }}>How it works</div>
          <div className="p-3 rounded-xl border border-white/10 bg-white/[0.02]">
            <div className="flex items-center gap-2 text-sm">
              <div className="px-2 py-1 rounded-md text-xs font-semibold" style={{ backgroundColor: 'rgba(45,255,176,0.15)', color: '#2DFFB0', fontFamily: '"JetBrains Mono", monospace' }}>You pay</div>
              <span style={{ fontFamily: '"JetBrains Mono", monospace' }}>{usdc.toFixed(2)} USDC</span>
            </div>
            <div className="flex items-center justify-center my-1.5">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.3)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 5v14M19 12l-7 7-7-7"/></svg>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <div className="px-2 py-1 rounded-md text-xs font-semibold" style={{ backgroundColor: 'rgba(255,153,0,0.15)', color: '#FF9900', fontFamily: '"JetBrains Mono", monospace' }}>Amazon gets</div>
              <span style={{ fontFamily: '"JetBrains Mono", monospace' }}>${product.price} USD</span>
            </div>
          </div>
        </div>

        <div className="space-y-2 mb-5 text-sm">
          <div className="flex justify-between"><span className="text-white/60">Subtotal</span><span style={{ fontFamily: '"JetBrains Mono", monospace' }}>{usdc.toFixed(2)} USDC</span></div>
          <div className="flex justify-between"><span className="text-white/60">Network fee</span><span style={{ fontFamily: '"JetBrains Mono", monospace' }}>{fee.toFixed(5)} USDC</span></div>
          <div className="flex justify-between pt-2 border-t border-white/5">
            <span className="font-semibold">Total</span>
            <span className="font-bold" style={{ fontFamily: '"JetBrains Mono", monospace' }}>{(usdc + fee).toFixed(5)} USDC</span>
          </div>
        </div>

        <button onClick={() => setPhase('confirming')}
                className="w-full h-12 rounded-full font-semibold text-black hover:scale-[1.02] transition-all"
                style={{
                  background: 'linear-gradient(135deg, #2DFFB0 0%, #A855F7 50%, #FF3EA5 100%)',
                  fontFamily: '"Space Grotesk", sans-serif',
                  boxShadow: '0 0 30px rgba(168,85,247,0.4)',
                }}>
          Approve in wallet
        </button>
        <button onClick={() => setPhase('browse')}
                className="w-full h-10 mt-2 text-sm text-white/50 hover:text-white/80 transition"
                style={{ fontFamily: '"Space Grotesk", sans-serif' }}>
          ← Back
        </button>
      </div>
    )
  }

  if (phase === 'confirming') {
    return (
      <div className="p-6 sm:p-8 max-w-md mx-auto text-center">
        <div className="flex justify-center mb-6">
          <div className="relative w-24 h-24">
            <div className="absolute inset-0 rounded-full border-4 border-white/10"/>
            <div className="absolute inset-0 rounded-full border-4 border-transparent"
                 style={{
                   borderTopColor: '#2DFFB0',
                   borderRightColor: '#A855F7',
                   animation: 'spin 0.8s linear infinite',
                 }}/>
            <div className="absolute inset-0 flex items-center justify-center text-3xl">{product.emoji}</div>
          </div>
        </div>
        <div className="text-xl font-bold mb-2" style={{ fontFamily: '"Space Grotesk", sans-serif' }}>Processing on Solana</div>
        <div className="text-sm text-white/50 mb-1">Converting USDC → USD → merchant</div>
        <div className="text-xs text-white/40" style={{ fontFamily: '"JetBrains Mono", monospace' }}>5Kj8...xPq2r9Nm</div>
        <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
      </div>
    )
  }

  // done
  return (
    <div className="p-6 sm:p-8 max-w-md mx-auto text-center">
      <div className="flex justify-center mb-6">
        <div className="w-20 h-20 rounded-full flex items-center justify-center"
             style={{ background: 'linear-gradient(135deg, #2DFFB0, #A855F7)' }}>
          <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#000" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="20 6 9 17 4 12"/>
          </svg>
        </div>
      </div>
      <div className="text-2xl font-bold mb-1" style={{ fontFamily: '"Space Grotesk", sans-serif' }}>Order placed</div>
      <div className="text-sm text-white/60 mb-6">
        {product.name} · ${product.price}
      </div>

      <div className="space-y-2 mb-6 text-left">
        <div className="flex justify-between p-3 rounded-xl bg-white/[0.02] border border-white/5">
          <span className="text-sm text-white/60">Paid with</span>
          <span className="text-sm font-semibold" style={{ fontFamily: '"JetBrains Mono", monospace' }}>{product.price} USDC</span>
        </div>
        <div className="flex justify-between p-3 rounded-xl bg-white/[0.02] border border-white/5">
          <span className="text-sm text-white/60">Merchant received</span>
          <span className="text-sm font-semibold" style={{ fontFamily: '"JetBrains Mono", monospace' }}>${product.price} USD</span>
        </div>
        <div className="flex justify-between p-3 rounded-xl bg-white/[0.02] border border-white/5">
          <span className="text-sm text-white/60">Conversion time</span>
          <span className="text-sm font-semibold" style={{ fontFamily: '"JetBrains Mono", monospace', color: '#2DFFB0' }}>412ms</span>
        </div>
        <div className="flex justify-between p-3 rounded-xl bg-white/[0.02] border border-white/5">
          <span className="text-sm text-white/60">Network fee</span>
          <span className="text-sm" style={{ fontFamily: '"JetBrains Mono", monospace' }}>$0.00024</span>
        </div>
      </div>

      <button onClick={() => setPhase('browse')}
              className="w-full h-11 rounded-full border border-white/15 hover:border-white/30 hover:bg-white/5 transition text-sm font-semibold"
              style={{ fontFamily: '"Space Grotesk", sans-serif' }}>
        Shop again
      </button>
    </div>
  )
}
