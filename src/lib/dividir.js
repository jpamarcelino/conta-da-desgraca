// Motor da divisão: trabalha em cêntimos e usa o método do maior resto
// para que os arredondamentos somem exatamente o total.

const cent = (euros) => Math.round(euros * 100)

/** Distribui `alvo` cêntimos por chaves com valores exatos (em cêntimos, fracionários). */
export function maiorResto(exatos, alvo) {
  const chaves = Object.keys(exatos)
  const base = Object.fromEntries(chaves.map((k) => [k, Math.floor(exatos[k] + 1e-9)]))
  let falta = alvo - chaves.reduce((s, k) => s + base[k], 0)
  const porResto = [...chaves].sort(
    (a, b) => exatos[b] - Math.floor(exatos[b] + 1e-9) - (exatos[a] - Math.floor(exatos[a] + 1e-9)),
  )
  for (let i = 0; falta > 0 && i < porResto.length; i++, falta--) base[porResto[i]]++
  return base
}

/** Valor exato (cêntimos fracionários) que cada pessoa deve num consumo. */
function partesDoConsumo(c) {
  if (c.valores) return Object.fromEntries(Object.entries(c.valores).map(([n, v]) => [n, cent(v)]))
  const pesos = Object.values(c.quotas).reduce((s, p) => s + p, 0)
  return Object.fromEntries(Object.entries(c.quotas).map(([n, p]) => [n, (cent(c.total) * p) / pesos]))
}

const totalDoConsumo = (c) => (c.valores ? Object.values(c.valores).reduce((s, v) => s + cent(v), 0) : cent(c.total))

export function dividir(jantar) {
  const erros = []
  const nomes = jantar.participantes
  const exatoPorPessoa = Object.fromEntries(nomes.map((n) => [n, {}]))

  jantar.consumos.forEach((c, i) => {
    for (const [nome, v] of Object.entries(partesDoConsumo(c))) {
      if (!exatoPorPessoa[nome]) {
        erros.push(`"${nome}" aparece em "${c.item}" mas não está nos participantes.`)
        continue
      }
      exatoPorPessoa[nome][i] = (exatoPorPessoa[nome][i] || 0) + v
    }
  })

  const somaConsumos = jantar.consumos.reduce((s, c) => s + totalDoConsumo(c), 0)
  const somaPagoAParte = jantar.pagoAParte.reduce((s, p) => s + cent(p.valor), 0)
  if (somaConsumos + somaPagoAParte !== cent(jantar.totalFatura)) {
    erros.push(
      `Consumos (${(somaConsumos / 100).toFixed(2)} €) + pago à parte (${(somaPagoAParte / 100).toFixed(2)} €) ≠ fatura (${jantar.totalFatura.toFixed(2)} €).`,
    )
  }

  // 1) Total de cada pessoa, arredondado de forma a somar o total dos consumos.
  const exatoTotal = Object.fromEntries(
    nomes.map((n) => [n, Object.values(exatoPorPessoa[n]).reduce((s, v) => s + v, 0)]),
  )
  const totalCent = maiorResto(exatoTotal, somaConsumos)

  // 2) Linhas de cada pessoa, arredondadas para somar o total dela.
  const pessoas = nomes.map((nome) => {
    const linhasCent = maiorResto(exatoPorPessoa[nome], totalCent[nome])
    const linhas = Object.entries(linhasCent).map(([i, v]) => {
      const c = jantar.consumos[i]
      return { item: c.item, categoria: c.categoria, valor: v / 100, quota: descreverQuota(c, nome) }
    })
    const categorias = Object.entries(jantar.categorias)
      .map(([id, cat]) => {
        const doCat = linhas.filter((l) => l.categoria === id)
        return { id, ...cat, linhas: doCat, valor: doCat.reduce((s, l) => s + cent(l.valor), 0) / 100 }
      })
      .filter((c) => c.linhas.length)
    return { nome, valor: totalCent[nome] / 100, categorias }
  })

  const ranking = [...pessoas].sort((a, b) => b.valor - a.valor).map((p) => p.nome)
  const pagador = jantar.pagador
  const aReceber = pessoas.filter((p) => p.nome !== pagador).reduce((s, p) => s + cent(p.valor), 0) / 100

  return {
    pessoas,
    ranking,
    erros,
    somaConsumos: somaConsumos / 100,
    somaPagoAParte: somaPagoAParte / 100,
    totalFatura: jantar.totalFatura,
    aReceber,
  }
}

function descreverQuota(c, nome) {
  if (c.valores) return null
  const pesos = Object.values(c.quotas)
  const soma = pesos.reduce((s, p) => s + p, 0)
  const meu = c.quotas[nome]
  const todosIguais = pesos.every((p) => p === pesos[0])
  if (todosIguais) return `÷ ${pesos.length}`
  const fmt = (x) => String(x).replace('.', ',')
  return `${fmt(meu)} de ${fmt(soma)} quotas`
}

export const euros = (v) =>
  v.toLocaleString('pt-PT', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' €'
