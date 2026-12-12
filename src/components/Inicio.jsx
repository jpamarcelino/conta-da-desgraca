import { motion } from 'framer-motion'
import { euros } from '../lib/dividir.js'
import { sons } from '../lib/som.js'

const sair = { opacity: 0, scale: 1.08, filter: 'blur(8px)', transition: { duration: 0.4 } }

export default function Inicio({ nomes, jaPagos, escolhido, onEscolher, onComecar, totalFatura }) {
  return (
    <motion.section exit={sair} className="flex flex-1 flex-col">
      <div className="flex flex-1 flex-col justify-center py-10">
        <motion.p
          initial={{ opacity: 0, letterSpacing: '0.8em' }}
          animate={{ opacity: 1, letterSpacing: '0.35em' }}
          transition={{ duration: 1.4, ease: 'easeOut' }}
          className="mb-4 text-center text-[11px] font-semibold uppercase text-sangue"
        >
          Fatura de {euros(totalFatura)}
        </motion.p>

        <h1 className="font-cine text-center uppercase leading-[0.86]">
          {['A Conta', 'da Desgraça'].map((linha, i) => (
            <motion.span
              key={linha}
              initial={{ opacity: 0, y: 40, filter: 'blur(12px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ delay: 0.3 + i * 0.25, duration: 0.9, ease: [0.2, 0.8, 0.2, 1] }}
              className={`block ${i ? 'brilho-sangue text-sangue' : 'text-white'} text-[clamp(3.4rem,17vw,6.5rem)]`}
            >
              {linha}
            </motion.span>
          ))}
        </h1>

        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ delay: 1, duration: 0.8 }}
          className="mx-auto mt-6 h-px w-32 bg-gradient-to-r from-transparent via-sangue to-transparent"
        />

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="mt-8 text-center text-sm font-medium uppercase tracking-[0.2em] text-white/50"
        >
          Quem és tu?
        </motion.p>

        <motion.div
          initial="h"
          animate="v"
          variants={{ v: { transition: { staggerChildren: 0.05, delayChildren: 1.3 } } }}
          className="mt-5 grid grid-cols-3 gap-2.5"
        >
          {nomes.map((nome) => {
            const ativo = escolhido === nome
            const pago = jaPagos.some((p) => p.nome === nome)
            return (
              <motion.button
                key={nome}
                variants={{ h: { opacity: 0, y: 14 }, v: { opacity: 1, y: 0 } }}
                whileTap={{ scale: 0.94 }}
                onClick={() => {
                  sons.clique()
                  onEscolher(nome)
                }}
                className={`relative rounded-xl border px-2 py-3.5 text-[15px] font-semibold transition-colors ${
                  ativo
                    ? 'border-sangue bg-sangue/15 text-white shadow-[0_0_24px_rgba(255,42,42,0.35)]'
                    : 'border-white/10 bg-white/[0.03] text-white/75 hover:border-white/25'
                }`}
              >
                {nome}
                {pago && (
                  <span className="absolute -top-2 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-emerald-500 px-1.5 py-px text-[9px] font-bold uppercase tracking-wider text-black">
                    Já pagou
                  </span>
                )}
              </motion.button>
            )
          })}
        </motion.div>
      </div>

      <motion.button
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: escolhido ? 1 : 0.35, y: 0 }}
        transition={{ delay: escolhido ? 0 : 1.8 }}
        whileTap={escolhido ? { scale: 0.97 } : {}}
        disabled={!escolhido}
        onClick={onComecar}
        className="font-cine group relative w-full overflow-hidden rounded-2xl bg-sangue py-5 text-2xl uppercase tracking-wide text-black disabled:cursor-not-allowed"
      >
        <span className="relative z-10">Descobrir a minha desgraça</span>
        {escolhido && (
          <motion.span
            className="absolute inset-y-0 w-1/3 -skew-x-12 bg-white/40"
            animate={{ x: ['-150%', '400%'] }}
            transition={{ repeat: Infinity, duration: 2.2, ease: 'easeInOut', repeatDelay: 0.8 }}
          />
        )}
      </motion.button>
    </motion.section>
  )
}
