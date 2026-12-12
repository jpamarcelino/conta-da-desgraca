import { useState } from 'react'
import { alternarSom, somLigado } from '../lib/som.js'

export default function BotaoSom() {
  const [ligado, setLigado] = useState(somLigado())
  return (
    <button
      onClick={() => setLigado(alternarSom())}
      aria-label={ligado ? 'Desligar som' : 'Ligar som'}
      className="fixed right-4 top-[max(1rem,env(safe-area-inset-top))] z-40 grid h-10 w-10 place-items-center rounded-full border border-white/10 bg-black/60 text-white/70 backdrop-blur transition hover:border-sangue/60 hover:text-white"
    >
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M11 5 6 9H2v6h4l5 4V5z" />
        {ligado ? (
          <>
            <path d="M15.5 8.5a5 5 0 0 1 0 7" />
            <path d="M19 5a10 10 0 0 1 0 14" />
          </>
        ) : (
          <>
            <path d="m23 9-6 6" />
            <path d="m17 9 6 6" />
          </>
        )}
      </svg>
    </button>
  )
}
