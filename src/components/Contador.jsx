import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { euros } from '../lib/dividir.js'
import { sons } from '../lib/som.js'

const DURACAO = 2800

// Conta de `desde` até `alvo`, a abrandar no fim, com tremor crescente.
export default function Contador({ alvo, desde = 0, onFim }) {
  const [valor, setValor] = useState(desde)
  const [progresso, setProgresso] = useState(0)

  useEffect(() => {
    let raf
    let ultimoTique = 0
    const t0 = performance.now()
    const passo = (agora) => {
      const p = Math.min(1, (agora - t0) / DURACAO)
      const e = 1 - Math.pow(1 - p, 4)
      setValor(desde + (alvo - desde) * e)
      setProgresso(p)
      if (agora - ultimoTique > 70 + p * 160) {
        sons.tique()
        ultimoTique = agora
      }
      if (p < 1) raf = requestAnimationFrame(passo)
      else setTimeout(() => {
        sons.boom()
        onFim()
      }, 380)
    }
    raf = requestAnimationFrame(passo)
    return () => cancelAnimationFrame(raf)
  }, [alvo, desde, onFim])

  const tremor = progresso * 5
  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.6, filter: 'blur(20px) brightness(3)', transition: { duration: 0.3 } }}
      className="flex flex-1 flex-col items-center justify-center"
    >
      <p className="mb-4 text-xs font-semibold uppercase tracking-[0.4em] text-white/40">A apurar a dívida</p>
      <div
        style={{ transform: `translate(${(Math.random() - 0.5) * tremor}px, ${(Math.random() - 0.5) * tremor}px)` }}
        className="font-cine brilho-sangue whitespace-nowrap text-[clamp(4rem,22vw,8rem)] tabular-nums leading-none text-sangue"
      >
        {euros(valor)}
      </div>
    </motion.section>
  )
}
