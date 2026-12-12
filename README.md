# A Conta da Desgraça 💀

Mini app para dividir a conta de um jantar com drama, suspense e humor.

## Novo jantar

Só se mexe em **`src/data/jantar.js`**:

- `totalFatura`, `pagador`, `pagamento` (MB WAY / IBAN que vão no texto copiado)
- `participantes` e `pagoAParte` (valores da fatura já pagos fora da divisão)
- `consumos`: cada linha tem `total` + `quotas` (divide por pesos) **ou** `valores` (valores exatos por pessoa)
- `mensagens` de cada pessoa e frases do `suspense`

A app verifica sozinha se consumos + pago à parte = fatura e mostra o erro se não baterem.
Os arredondamentos usam o método do maior resto: os cêntimos somam sempre o total.

Se mudares os valores, atualiza também `src/lib/dividir.test.js` (os valores esperados).

## Comandos

```bash
npm install
npm run dev      # http://localhost:5173
npm test         # valida a divisão
npm run build    # gera dist/ (site estático)
```

## Link direto por pessoa

`https://…/#ulisses` abre já com o nome escolhido (sem acentos, minúsculas).

## Publicar (grátis, sem Vercel)

- **GitHub Pages**: o workflow `.github/workflows/pages.yml` publica a cada push para `main`.
  Repositório público → Settings → Pages → Source: GitHub Actions.
- **Cloudflare Pages**: `npm run build && npx wrangler pages deploy dist --project-name conta-da-desgraca`
- **Netlify Drop**: arrastar a pasta `dist/` para https://app.netlify.com/drop
