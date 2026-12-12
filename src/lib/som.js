// Efeitos sonoros sintetizados com Web Audio (sem ficheiros). Desligados por omissão.
let ctx = null
let ligado = localStorage.getItem('desgraca.som') === '1'

export const somLigado = () => ligado
export function alternarSom() {
  ligado = !ligado
  localStorage.setItem('desgraca.som', ligado ? '1' : '0')
  if (ligado) audio()
  return ligado
}

function audio() {
  if (!ctx) ctx = new (window.AudioContext || window.webkitAudioContext)()
  if (ctx.state === 'suspended') ctx.resume()
  return ctx
}

function tom({ freq = 440, fim = freq, dur = 0.2, tipo = 'sine', vol = 0.2, atraso = 0 }) {
  if (!ligado) return
  const a = audio()
  const t = a.currentTime + atraso
  const o = a.createOscillator()
  const g = a.createGain()
  o.type = tipo
  o.frequency.setValueAtTime(freq, t)
  o.frequency.exponentialRampToValueAtTime(Math.max(fim, 1), t + dur)
  g.gain.setValueAtTime(vol, t)
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur)
  o.connect(g).connect(a.destination)
  o.start(t)
  o.stop(t + dur + 0.02)
}

function ruido({ dur = 0.6, vol = 0.4, atraso = 0 }) {
  if (!ligado) return
  const a = audio()
  const t = a.currentTime + atraso
  const buf = a.createBuffer(1, a.sampleRate * dur, a.sampleRate)
  const d = buf.getChannelData(0)
  for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / d.length) ** 2
  const s = a.createBufferSource()
  const f = a.createBiquadFilter()
  f.type = 'lowpass'
  f.frequency.value = 900
  const g = a.createGain()
  g.gain.value = vol
  s.buffer = buf
  s.connect(f).connect(g).connect(a.destination)
  s.start(t)
}

export const sons = {
  batimento: () => {
    tom({ freq: 70, fim: 40, dur: 0.18, vol: 0.5 })
    tom({ freq: 65, fim: 38, dur: 0.16, vol: 0.35, atraso: 0.22 })
  },
  tique: () => tom({ freq: 1800, fim: 1200, dur: 0.03, tipo: 'square', vol: 0.03 }),
  boom: () => {
    tom({ freq: 120, fim: 28, dur: 1.2, vol: 0.7 })
    ruido({ dur: 1.1, vol: 0.5 })
  },
  clique: () => tom({ freq: 600, fim: 300, dur: 0.06, tipo: 'triangle', vol: 0.08 }),
  sucesso: () => {
    tom({ freq: 660, dur: 0.12, tipo: 'triangle', vol: 0.12 })
    tom({ freq: 990, dur: 0.18, tipo: 'triangle', vol: 0.12, atraso: 0.1 })
  },
}
