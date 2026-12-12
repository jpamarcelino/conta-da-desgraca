import { useState } from 'react'
import { motion } from 'framer-motion'
import { euros } from '../lib/dividir.js'
import { sons } from '../lib/som.js'

const entrar = (atraso) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { delay: atraso, duration: 0.6, ease: [0.2, 0.8, 0.2, 1] },
})

async function copiar(texto) {
  try {
    await navigator.clipboard.writeText(texto)
    return true
  } catch {
    const t = document.createElement('textarea')
    t.value = texto
    t.style.position = 'fixed'
    t.style.opacity = '0'
    document.body.appendChild(t)
    t.select()
    const ok = document.execCommand('copy')
    t.remove()
    return ok
  }
}

const posicao = (n) => `${n}.º`

export default function Revelacao({ jantar, conta, pessoa, jaPago, onRepetir, onTrocar }) {
  const [copiado, setCopiado] = useState(false)
  const ePagador = pessoa?.nome === jantar.pagador
  const { mbway, iban } = jantar.pagamento

  let titulo, valor, subtitulo, mensagem, texto
  if (jaPago) {
    titulo = 'Absolvida'
    valor = 0
    subtitulo = `Já pagaste ${euros(jaPago.valor)} (${jaPago.oQue.toLowerCase()})`
    mensagem = jaPago.mensagem
  } else if (ePagador) {
    titulo = 'A tua parte'
    valor = pessoa.valor
    subtitulo = `E tens ${euros(conta.aReceber)} a receber`
    mensagem = jantar.mensagens[pessoa.nome]
    texto = [
      `💀 ${jantar.titulo} — ${jantar.evento}`,
      `Fatura: ${euros(conta.totalFatura)} (paga pelo ${jantar.pagador})`,
      '',
      ...conta.pessoas.filter((p) => p.nome !== jantar.pagador).map((p) => `• ${p.nome}: ${euros(p.valor)}`),
      ...jantar.jaPagos.map((p) => `• ${p.nome}: já pagou ✅`),
      mbway && `\nMB WAY: ${mbway}`,
      iban && `${mbway ? '' : '\n'}IBAN: ${iban}`,
    ]
      .filter(Boolean)
      .join('\n')
  } else {
    titulo = 'Deves'
    valor = pessoa.valor
    const pos = conta.ranking.indexOf(pessoa.nome) + 1
    subtitulo = `${posicao(pos)} maior contribuinte de ${conta.ranking.length}`
    mensagem = jantar.mensagens[pessoa.nome]
    texto = [
      `${jantar.titulo}: devo ${euros(pessoa.valor)} ao ${jantar.pagador}.`,
      mbway && `MB WAY: ${mbway}`,
      iban && `IBAN: ${iban}`,
    ]
      .filter(Boolean)
      .join('\n')
  }

  const onCopiar = async () => {
    if (await copiar(texto)) {
      sons.sucesso()
      setCopiado(true)
      setTimeout(() => setCopiado(false), 2200)
    }
  }

  return (
    <motion.section exit={{ opacity: 0, transition: { duration: 0.3 } }} className="flex flex-1 flex-col py-8">
      {/* flash */}
      <motion.div
        initial={{ opacity: 1 }}
        animate={{ opacity: 0 }}
        transition={{ duration: 0.9 }}
        className={`pointer-events-none fixed inset-0 z-30 ${jaPago ? 'bg-emerald-300' : 'bg-sangue'} mix-blend-screen`}
      />

      <div className="text-center">
        <motion.p
          initial={{ opacity: 0, scale: 3 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ type: 'spring', stiffness: 260, damping: 18 }}
          className={`font-cine text-4xl uppercase tracking-wide ${jaPago ? 'text-emerald-400' : 'text-white'}`}
        >
          {pessoa?.nome || jaPago.nome}, {titulo.toLowerCase()}
        </motion.p>
        <motion.div
          initial={{ opacity: 0, scale: 0.4, rotate: -6 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ type: 'spring', stiffness: 200, damping: 12, delay: 0.1 }}
          className={`font-cine mt-1 whitespace-nowrap text-[clamp(4rem,22vw,8rem)] tabular-nums leading-none ${
            jaPago ? 'text-emerald-400' : 'brilho-sangue text-sangue'
          }`}
        >
          {euros(valor)}
        </motion.div>
        <motion.p {...entrar(0.5)} className="mt-3 text-sm font-semibold uppercase tracking-[0.2em] text-white/50">
          {subtitulo}
        </motion.p>
      </div>

      <motion.blockquote
        {...entrar(0.8)}
        className="relative mt-8 rounded-2xl border border-white/10 bg-zinc-950/85 backdrop-blur-sm p-5 text-[15px] leading-relaxed text-white/85"
      >
        <span className="font-cine absolute -top-5 left-4 text-5xl text-sangue">“</span>
        {mensagem}
      </motion.blockquote>

      {pessoa && (
        <motion.div {...entrar(1.1)} className="mt-6 space-y-3">
          <h3 className="text-xs font-semibold uppercase tracking-[0.3em] text-white/40">O cadastro</h3>
          {pessoa.categorias.map((cat, i) => (
            <motion.div
              key={cat.id}
              {...entrar(1.2 + i * 0.12)}
              className="rounded-2xl border border-white/10 bg-zinc-950/85 backdrop-blur-sm p-4"
            >
              <div className="flex items-baseline justify-between">
                <span className="flex items-center gap-2 font-semibold">
                  <span className="h-2.5 w-2.5 rounded-full" style={{ background: cat.cor }} />
                  {cat.nome}
                </span>
                <span className="font-semibold tabular-nums">{euros(cat.valor)}</span>
              </div>
              <div className="mt-2 h-1 overflow-hidden rounded-full bg-white/5">
                <motion.div
                  className="h-full rounded-full"
                  style={{ background: cat.cor }}
                  initial={{ width: 0 }}
                  animate={{ width: `${(cat.valor / pessoa.valor) * 100}%` }}
                  transition={{ delay: 1.4 + i * 0.12, duration: 0.8 }}
                />
              </div>
              <ul className="mt-3 space-y-1 text-sm text-white/60">
                {cat.linhas.map((l) => (
                  <li key={l.item} className="flex justify-between gap-3">
                    <span>
                      {l.item}
                      {l.quota && <span className="ml-1.5 text-white/30">{l.quota}</span>}
                    </span>
                    <span className="tabular-nums">{euros(l.valor)}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </motion.div>
      )}

      <motion.div {...entrar(1.6)} className="mt-8 space-y-3">
        {texto && (
          <motion.button
            whileTap={{ scale: 0.97 }}
            onClick={onCopiar}
            className="font-cine relative w-full overflow-hidden rounded-2xl bg-sangue py-4 text-xl uppercase tracking-wide text-black"
          >
            {copiado ? 'Copiado. Agora não há desculpas.' : ePagador ? 'Copiar lista de devedores' : 'Copiar valor e dados de pagamento'}
          </motion.button>
        )}
        <div className="grid grid-cols-2 gap-3">
          <button
            onClick={onRepetir}
            className="rounded-2xl border border-white/15 py-3.5 text-sm font-semibold text-white/80 transition hover:border-sangue/60 hover:text-white"
          >
            Sofrer outra vez
          </button>
          <button
            onClick={onTrocar}
            className="rounded-2xl border border-white/15 py-3.5 text-sm font-semibold text-white/80 transition hover:border-sangue/60 hover:text-white"
          >
            Outra vítima
          </button>
        </div>
        <p className="pt-4 text-center text-[11px] uppercase tracking-widest text-white/25">
          Fatura {euros(conta.totalFatura)} · dividida ao cêntimo
        </p>
      </motion.div>
    </motion.section>
  )
}
