import { forwardRef, useEffect, useImperativeHandle, useRef } from 'react'

// Canvas de fundo: brasas a subir sempre; `explodir()` lança estilhaços e notas de euro.
const Particulas = forwardRef(function Particulas(_, ref) {
  const canvas = useRef(null)
  const estado = useRef({ brasas: [], estilhacos: [] })

  useImperativeHandle(ref, () => ({
    explodir(intensidade = 1) {
      const c = canvas.current
      if (!c) return
      const cx = c.width / 2
      const cy = c.height * 0.42
      const n = Math.round(160 * intensidade)
      for (let i = 0; i < n; i++) {
        const ang = Math.random() * Math.PI * 2
        const vel = (4 + Math.random() * 14) * devicePixelRatio
        const tipo = Math.random()
        estado.current.estilhacos.push({
          x: cx,
          y: cy,
          vx: Math.cos(ang) * vel,
          vy: Math.sin(ang) * vel - 4 * devicePixelRatio,
          rot: Math.random() * 6,
          vr: (Math.random() - 0.5) * 0.4,
          vida: 1,
          tam: (6 + Math.random() * 14) * devicePixelRatio,
          tipo: tipo < 0.35 ? 'euro' : tipo < 0.7 ? 'nota' : 'caco',
          cor: ['#ff2a2a', '#ff6a00', '#ff4d4d', '#8b0000'][Math.floor(Math.random() * 4)],
        })
      }
    },
  }))

  useEffect(() => {
    const c = canvas.current
    const g = c.getContext('2d')
    const reduzir = matchMedia('(prefers-reduced-motion: reduce)').matches
    let raf

    const ajustar = () => {
      c.width = innerWidth * devicePixelRatio
      c.height = innerHeight * devicePixelRatio
    }
    ajustar()
    addEventListener('resize', ajustar)

    const novaBrasa = (inicio) => ({
      x: Math.random() * c.width,
      y: inicio ? Math.random() * c.height : c.height + 10,
      r: (0.6 + Math.random() * 2) * devicePixelRatio,
      vy: (0.2 + Math.random() * 0.8) * devicePixelRatio,
      osc: Math.random() * 100,
      a: 0.2 + Math.random() * 0.6,
    })
    const nBrasas = reduzir ? 0 : Math.min(70, Math.round(innerWidth / 8))
    estado.current.brasas = Array.from({ length: nBrasas }, () => novaBrasa(true))

    const desenhar = () => {
      g.clearRect(0, 0, c.width, c.height)
      const { brasas, estilhacos } = estado.current

      for (const b of brasas) {
        b.y -= b.vy
        b.osc += 0.02
        b.x += Math.sin(b.osc) * 0.3 * devicePixelRatio
        if (b.y < -10) Object.assign(b, novaBrasa(false))
        g.globalAlpha = b.a * Math.min(1, b.y / c.height + 0.2)
        g.fillStyle = '#ff3b1f'
        g.shadowColor = '#ff2a2a'
        g.shadowBlur = 8 * devicePixelRatio
        g.beginPath()
        g.arc(b.x, b.y, b.r, 0, Math.PI * 2)
        g.fill()
      }
      g.shadowBlur = 0

      for (let i = estilhacos.length - 1; i >= 0; i--) {
        const p = estilhacos[i]
        p.vy += 0.35 * devicePixelRatio
        p.vx *= 0.985
        p.x += p.vx
        p.y += p.vy
        p.rot += p.vr
        p.vida -= 0.006
        if (p.vida <= 0 || p.y > c.height + 50) {
          estilhacos.splice(i, 1)
          continue
        }
        g.save()
        g.globalAlpha = Math.min(1, p.vida * 1.5)
        g.translate(p.x, p.y)
        g.rotate(p.rot)
        if (p.tipo === 'euro') {
          g.fillStyle = p.cor
          g.font = `900 ${p.tam * 1.6}px Anton, Impact, sans-serif`
          g.textAlign = 'center'
          g.fillText('€', 0, p.tam / 2)
        } else if (p.tipo === 'nota') {
          g.fillStyle = '#2b0a0a'
          g.strokeStyle = p.cor
          g.lineWidth = devicePixelRatio
          g.fillRect(-p.tam, -p.tam / 2, p.tam * 2, p.tam)
          g.strokeRect(-p.tam, -p.tam / 2, p.tam * 2, p.tam)
        } else {
          g.fillStyle = p.cor
          g.beginPath()
          g.moveTo(0, -p.tam / 2)
          g.lineTo(p.tam / 2, p.tam / 3)
          g.lineTo(-p.tam / 3, p.tam / 2)
          g.closePath()
          g.fill()
        }
        g.restore()
      }
      g.globalAlpha = 1
      raf = requestAnimationFrame(desenhar)
    }
    desenhar()
    return () => {
      cancelAnimationFrame(raf)
      removeEventListener('resize', ajustar)
    }
  }, [])

  return <canvas ref={canvas} className="pointer-events-none fixed inset-0 z-0 h-full w-full" />
})

export default Particulas
