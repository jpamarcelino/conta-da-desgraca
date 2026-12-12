import { describe, expect, it } from 'vitest'
import { jantar } from '../data/jantar.js'
import { dividir } from './dividir.js'

const esperado = {
  Marce: 26.34,
  Ulisses: 37.09,
  Zé: 25.84,
  Chico: 27.59,
  Cardosa: 19.5,
  André: 12.85,
  Mafalda: 14.58,
  Gui: 11.26,
}

describe('A Conta da Desgraça', () => {
  const r = dividir(jantar)
  const c = (v) => Math.round(v * 100)

  it('não tem erros de dados', () => expect(r.erros).toEqual([]))

  it('dá a cada pessoa o valor combinado', () => {
    for (const p of r.pessoas) expect([p.nome, p.valor]).toEqual([p.nome, esperado[p.nome]])
  })

  it('os valores somam exatamente a fatura de 175,05 €', () => {
    const soma = r.pessoas.reduce((s, p) => s + c(p.valor), 0)
    expect(soma).toBe(17505)
    expect(soma).toBe(c(jantar.totalFatura))
  })

  it('a discriminação de cada pessoa soma o total dela', () => {
    for (const p of r.pessoas) {
      const linhas = p.categorias.flatMap((k) => k.linhas).reduce((s, l) => s + c(l.valor), 0)
      const cats = p.categorias.reduce((s, k) => s + c(k.valor), 0)
      expect(linhas).toBe(c(p.valor))
      expect(cats).toBe(c(p.valor))
    }
  })

  it('o Marce recebe 148,71 € dos outros', () => expect(r.aReceber).toBe(148.71))
})
