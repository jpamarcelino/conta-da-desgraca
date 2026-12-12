import { describe, expect, it } from 'vitest'
import { jantar } from '../data/jantar.js'
import { dividir } from './dividir.js'

const esperado = {
  Marce: 26.13,
  Ulisses: 36.88,
  Zé: 25.63,
  Chico: 27.38,
  Cardosa: 20.13,
  André: 12.64,
  Mafalda: 14.38,
  Gui: 11.88,
}

describe('A Conta da Desgraça', () => {
  const r = dividir(jantar)
  const c = (v) => Math.round(v * 100)

  it('não tem erros de dados', () => expect(r.erros).toEqual([]))

  it('dá a cada pessoa o valor combinado', () => {
    for (const p of r.pessoas) expect([p.nome, p.valor]).toEqual([p.nome, esperado[p.nome]])
  })

  it('consumos + pago à parte somam exatamente a fatura', () => {
    const soma = r.pessoas.reduce((s, p) => s + c(p.valor), 0)
    expect(soma).toBe(17505)
    expect(soma + c(r.somaPagoAParte)).toBe(c(jantar.totalFatura))
  })

  it('a discriminação de cada pessoa soma o total dela', () => {
    for (const p of r.pessoas) {
      const linhas = p.categorias.flatMap((k) => k.linhas).reduce((s, l) => s + c(l.valor), 0)
      const cats = p.categorias.reduce((s, k) => s + c(k.valor), 0)
      expect(linhas).toBe(c(p.valor))
      expect(cats).toBe(c(p.valor))
    }
  })

  it('o Marce recebe 148,92 € dos outros', () => expect(r.aReceber).toBe(148.92))
})
