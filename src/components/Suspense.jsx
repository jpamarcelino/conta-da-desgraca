import { useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { sons } from '../lib/som.js'

const DURACAO_FRASE = 1150
const N_FRASES = 4

export default function Suspense({ nome, frases, onFim }) {
  const escolhidas = useMemo(() => [...frases].sort(() => Math.random() - 0.5).slice(0, N_FRASES), [frases])
  const [i, setI] = useState(0)

  useEffect(() => {
    sons.batimento()
    const bate = setInterval(sons.batimento, 900)
    const t = setInterval(() => setI((x) => x + 1), DURACAO_FRASE)
    const fim = setTimeout(onFim, DURACAO_FRASE * N_FRASES)
    return () => {
      clearInterval(bate)
      clearInterval(t)
      clearTimeout(fim)
    }
  }, [onFim])

  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.25 } }}
      className="flex flex-1 flex-col items-center justify-center text-center"
      onClick={onFim}
    >
      {/* barras de cinema */}
      <motion.div initial={{ height: 0 }} animate={{ height: '12vh' }} className="fixed inset-x-0 top-0 z-20 bg-black" />
      <motion.div initial={{ height: 0 }} animate={{ height: '12vh' }} className="fixed inset-x-0 bottom-0 z-20 bg-black" />

      <div className="relative mb-12 grid h-40 w-40 place-items-center">
        {[0, 1, 2].map((k) => (
          <motion.span
            key={k}
            className="absolute inset-0 rounded-full border border-sangue"
            animate={{ scale: [0.6, 1.6], opacity: [0.8, 0] }}
            transition={{ repeat: Infinity, duration: 1.8, delay: k * 0.6, ease: 'easeOut' }}
          />
        ))}
        <motion.span
          className="h-16 w-16 rounded-full bg-sangue shadow-[0_0_60px_rgba(255,42,42,0.8)]"
          animate={{ scale: [1, 1.25, 1, 1.15, 1] }}
          transition={{ repeat: Infinity, duration: 0.9, times: [0, 0.15, 0.3, 0.45, 1] }}
        />
      </div>

      <motion.p
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-xs font-semibold uppercase tracking-[0.4em] text-white/40"
      >
        Tribunal da Fatura · Banco dos réus
      </motion.p>
      <motion.h2
        initial={{ opacity: 0, scale: 1.3, filter: 'blur(10px)' }}
        animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
        transition={{ duration: 0.8 }}
        className="font-cine mt-2 text-6xl uppercase text-white"
      >
        {nome}
      </motion.h2>

      <div className="mt-8 h-14 w-full">
        <AnimatePresence mode="wait">
          <motion.p
            key={i}
            initial={{ opacity: 0, y: 12, filter: 'blur(6px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            exit={{ opacity: 0, y: -12, filter: 'blur(6px)' }}
            transition={{ duration: 0.35 }}
            className="px-4 text-lg text-white/80"
          >
            {escolhidas[Math.min(i, N_FRASES - 1)]}
          </motion.p>
        </AnimatePresence>
      </div>

      <div className="mt-6 h-1 w-56 overflow-hidden rounded-full bg-white/10">
        <motion.div
          className="h-full bg-sangue"
          initial={{ width: '0%' }}
          animate={{ width: '100%' }}
          transition={{ duration: (DURACAO_FRASE * N_FRASES) / 1000, ease: [0.6, 0, 0.9, 0.6] }}
        />
      </div>
      <p className="mt-10 text-[11px] uppercase tracking-widest text-white/25">Toca para saltar o drama</p>
    </motion.section>
  )
}
