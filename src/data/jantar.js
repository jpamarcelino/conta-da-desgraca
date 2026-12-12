// ─────────────────────────────────────────────────────────────
//  DADOS DO JANTAR — é só este ficheiro que muda de jantar para jantar.
//  O código visual (src/components) lê tudo daqui.
// ─────────────────────────────────────────────────────────────

const OITO = ['Marce', 'Ulisses', 'Zé', 'Chico', 'Cardosa', 'André', 'Mafalda', 'Gui']

/** Quota igual para cada nome da lista. */
const iguais = (nomes) => Object.fromEntries(nomes.map((n) => [n, 1]))

/** Quotas das cervejas e dos shots: Gui tem meia quota. */
const QUOTAS_ALCOOL = { Marce: 1, Zé: 1, Ulisses: 1, Chico: 1, Cardosa: 1, Gui: 0.5 }

export const jantar = {
  titulo: 'A Conta da Desgraça',
  evento: 'Jantar dos amigos',
  // Total impresso na fatura (inclui o que já foi pago à parte).
  totalFatura: 185.05,

  // Quem pagou a fatura inteira e vai receber as transferências.
  pagador: 'Marce',

  // Dados de pagamento. Com `mbway` preenchido, cada devedor vê o cartão MB WAY.
  pagamento: {
    mbway: '962077982',
    iban: '',
  },

  // Ordem em que os nomes aparecem no ecrã inicial.
  participantes: OITO,

  // Quem já acertou contas à parte (entra na fatura, mas fica fora da divisão).
  jaPagos: [
    {
      nome: 'Dori',
      valor: 10,
      oQue: 'Pica-pau',
      mensagem:
        'Pagaste o teu pica-pau antes de alguém pedir. És oficialmente a única adulta funcional deste jantar. Podes ir embora com dignidade.',
    },
  ],

  // Categorias da discriminação (a ordem conta).
  categorias: {
    comida: { nome: 'Comida', cor: '#ff3b3b' },
    alcool: { nome: 'Álcool', cor: '#ff8a00' },
    semAlcool: { nome: 'Sem álcool', cor: '#3bc9ff' },
    jogos: { nome: 'Jogos', cor: '#b46bff' },
  },

  // Consumos. Use `quotas` para dividir um total por pesos,
  // ou `valores` para valores exatos por pessoa.
  consumos: [
    { item: 'Pão', categoria: 'comida', total: 5, quotas: iguais(OITO) },
    { item: 'Chouriça e queijos', categoria: 'comida', total: 17.5, quotas: iguais(['Marce', 'Ulisses', 'Zé', 'Chico', 'Mafalda']) },
    { item: 'Pica-pau', categoria: 'comida', valores: { Chico: 5, Marce: 2.5, Zé: 2.5 } },
    { item: 'Hambúrguer', categoria: 'comida', valores: { Mafalda: 8.5, Ulisses: 8.5, André: 8.5 } },
    { item: 'Tosta', categoria: 'comida', valores: { Ulisses: 4 } },

    { item: 'Cervejas', categoria: 'alcool', total: 68.7, quotas: QUOTAS_ALCOOL },
    { item: 'Shots', categoria: 'alcool', total: 22, quotas: QUOTAS_ALCOOL },
    { item: 'Aguardente', categoria: 'alcool', valores: { Marce: 1.25, Gui: 1.25, Cardosa: 1.25 } },

    { item: 'Coca-Cola', categoria: 'semAlcool', valores: { Mafalda: 1.75 } },
    { item: 'Pedras Sabores', categoria: 'semAlcool', valores: { André: 1.75 } },
    { item: 'Água das Pedras', categoria: 'semAlcool', valores: { Ulisses: 1.25 } },
    { item: 'Café', categoria: 'semAlcool', valores: { Ulisses: 0.75, Zé: 0.75 } },

    { item: 'Jogos e matrecos', categoria: 'jogos', total: 12.35, quotas: iguais(OITO.filter((n) => n !== 'Mafalda')) },
  ],

  // Mensagem final de cada um. {valor} é substituído pelo montante.
  mensagens: {
    Marce:
      'Adiantaste a fatura inteira como um mecenas da boémia. A tua parte fica paga por definição — agora senta-te e vê as notificações do MB WAY a cair.',
    Ulisses:
      'Hambúrguer, tosta, cervejas, shots, café e ainda uma Água das Pedras para fingir que és saudável. Medalha de ouro da desgraça. O pódio é teu.',
    Zé: 'Pica-pau, cerveja, shots e um café para disfarçar. Equilibrado como um Orçamento do Estado: ninguém percebe bem, mas paga-se.',
    Chico:
      'Cinco euros de pica-pau só para ti. Não partilhaste, não perguntaste, não te arrependes. Respeitamos. Cobramos na mesma.',
    Cardosa:
      'Cerveja, shots e aguardente. Zero comida, tirando o pão. Uma dieta líquida com consequências bem sólidas.',
    André:
      'Um hambúrguer e uma Pedras Sabores. Saíste quase ileso — a tua carteira agradece, os teus amigos desconfiam.',
    Mafalda:
      'Hambúrguer, Coca-Cola e nem um cêntimo nos matrecos. A única pessoa que não financiou aquela vergonha à mesa de jogo.',
    Gui: 'Meia quota nas cervejas e nos shots. Bebeste metade, pagas metade, levas metade do respeito.',
  },

  // Frases do suspense (são baralhadas a cada visualização).
  suspense: [
    'A consultar o extrato da vergonha…',
    'A contar as cervejas que juras que não bebeste…',
    'A dividir o pão por oito com precisão cirúrgica…',
    'A calcular o impacto dos matrecos no PIB…',
    'A avisar o teu banco para se sentar…',
    'A pedir à Dori que não se ria…',
    'A arredondar ao cêntimo. Sem misericórdia.',
    'A rever as imagens dos shots. Frame a frame.',
  ],
}
