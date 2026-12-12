import { useCallback, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { jantar } from './data/jantar.js'
import { dividir } from './lib/dividir.js'
import Particulas from './components/Particulas.jsx'
import Inicio from './components/Inicio.jsx'
import Suspense from './components/Suspense.jsx'
import Contador from './components/Contador.jsx'
import Revelacao from './components/Revelacao.jsx'
import BotaoSom from './components/BotaoSom.jsx'

const normalizar = (s) =>
  s
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()

export default function App() {
  const conta = useMemo(() => dividir(jantar), [])
  const nomes = useMemo(() => [...jantar.participantes, ...jantar.jaPagos.map((p) => p.nome)], [])

  // Link direto: …/#ulisses já vem com o nome escolhido.
  const [escolhido, setEscolhido] = useState(() => {
    const h = normalizar(decodeURIComponent(location.hash.slice(1)))
    return nomes.find((n) => normalizar(n) === h) || null
  })
  const [fase, setFase] = useState('inicio') // inicio → suspense → contador → revelacao
  const [ronda, setRonda] = useState(0)
  const particulas = useRef(null)
  const [abanao, setAbanao] = useState(0)

  const pessoa = conta.pessoas.find((p) => p.nome === escolhido)
  const jaPago = jantar.jaPagos.find((p) => p.nome === escolhido)

  const comecar = () => {
    setRonda((r) => r + 1)
    setFase('suspense')
  }
  const paraContador = useCallback(() => setFase('contador'), [])
  const rebentar = useCallback(() => {
    particulas.current?.explodir(jaPago ? 0.5 : 1)
    setAbanao((a) => a + 1)
    setFase('revelacao')
  }, [jaPago])

  if (conta.erros.length) {
    return (
      <div className="mx-auto max-w-lg p-6 text-sm text-red-300">
        <h1 className="font-cine mb-4 text-3xl text-white">Os dados do jantar não batem certo</h1>
        <ul className="list-disc space-y-2 pl-5">
          {conta.erros.map((e) => (
            <li key={e}>{e}</li>
          ))}
        </ul>
      </div>
    )
  }

  return (
    <div className="grao relative min-h-dvh overflow-hidden">
      <Particulas ref={particulas} />
      <div className="vinheta pointer-events-none fixed inset-0 z-[1]" />
      <BotaoSom />

      <motion.main
        key={abanao}
        animate={abanao ? { x: [0, -14, 12, -9, 7, -4, 0], y: [0, 8, -6, 4, -2, 0] } : {}}
        transition={{ duration: 0.55 }}
        className="relative z-10 mx-auto flex min-h-dvh w-full max-w-xl flex-col px-5 pb-[max(2rem,env(safe-area-inset-bottom))] pt-[max(1.5rem,env(safe-area-inset-top))]"
      >
        <AnimatePresence mode="wait">
          {fase === 'inicio' && (
            <Inicio
              key="inicio"
              nomes={nomes}
              jaPagos={jantar.jaPagos}
              escolhido={escolhido}
              onEscolher={setEscolhido}
              onComecar={comecar}
              totalFatura={conta.totalFatura}
            />
          )}
          {fase === 'suspense' && (
            <Suspense key={`s${ronda}`} nome={escolhido} frases={jantar.suspense} onFim={paraContador} />
          )}
          {fase === 'contador' && (
            <Contador
              key={`c${ronda}`}
              alvo={pessoa ? pessoa.valor : 0}
              desde={jaPago ? conta.totalFatura : 0}
              onFim={rebentar}
            />
          )}
          {fase === 'revelacao' && (
            <Revelacao
              key={`r${ronda}`}
              jantar={jantar}
              conta={conta}
              pessoa={pessoa}
              jaPago={jaPago}
              onRepetir={comecar}
              onTrocar={() => setFase('inicio')}
            />
          )}
        </AnimatePresence>
      </motion.main>
    </div>
  )
}
