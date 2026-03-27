import { dreData } from '../data/mock'

const fmt = (v: number) =>
  v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 })

const fmtPct = (v: number) => `${(v * 100).toFixed(1)}%`

function rowTotal(arr: number[]) {
  return arr.reduce((a, b) => a + b, 0)
}

export default function DRE() {
  const { meses, receitaProdutos, receitaServicos, outrasReceitas, custosVariaveis, despOcupacao, despServicos, despPessoal, impostos } = dreData

  const receitaBruta = meses.map((_, i) => receitaProdutos[i] + receitaServicos[i] + outrasReceitas[i])
  const receitaLiquida = receitaBruta
  const margemContribuicao = meses.map((_, i) => receitaLiquida[i] - custosVariaveis[i])
  const despesasOp = meses.map((_, i) => despOcupacao[i] + despServicos[i] + despPessoal[i])
  const lucroOp = meses.map((_, i) => margemContribuicao[i] - despesasOp[i])
  const lucroLiquido = meses.map((_, i) => lucroOp[i] - impostos[i])

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-800">DRE — Demonstrativo de Resultado</h1>
        <p className="text-sm text-gray-500 mt-1">Exercício 2026</p>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-xs">
            <thead>
              <tr className="bg-gray-800 text-white">
                <th className="text-left px-4 py-3 font-semibold w-52">Conta</th>
                {meses.map(m => (
                  <th key={m} className="text-right px-3 py-3 font-semibold whitespace-nowrap">{m}</th>
                ))}
                <th className="text-right px-3 py-3 font-semibold bg-gray-700">Total</th>
              </tr>
            </thead>
            <tbody>
              <DREGroup label="RECEITA BRUTA" />
              <DRERow label="  Receita com Produtos" values={receitaProdutos} color="green" />
              <DRERow label="  Receita com Serviços" values={receitaServicos} color="green" />
              <DRERow label="  Outras Receitas" values={outrasReceitas} color="green" />
              <DRERow label="RECEITA LÍQUIDA" values={receitaLiquida} bold />

              <DREGroup label="CUSTOS" />
              <DRERow label="  Custos Variáveis" values={custosVariaveis} color="red" negate />
              <DRERow label="MARGEM DE CONTRIBUIÇÃO" values={margemContribuicao} bold />
              <DRERow
                label="  % Margem"
                values={margemContribuicao.map((v, i) => receitaLiquida[i] ? v / receitaLiquida[i] : 0)}
                isPct
              />

              <DREGroup label="DESPESAS OPERACIONAIS" />
              <DRERow label="  Despesas com Ocupação" values={despOcupacao} color="red" negate />
              <DRERow label="  Despesas com Serviços" values={despServicos} color="red" negate />
              <DRERow label="  Despesas com Pessoal" values={despPessoal} color="red" negate />
              <DRERow label="LUCRO OPERACIONAL" values={lucroOp} bold />

              <DREGroup label="RESULTADO FINAL" />
              <DRERow label="  Impostos" values={impostos} color="red" negate />
              <DRERow label="LUCRO LÍQUIDO" values={lucroLiquido} bold highlight />
              <DRERow
                label="  % Margem Líquida"
                values={lucroLiquido.map((v, i) => receitaLiquida[i] ? v / receitaLiquida[i] : 0)}
                isPct
              />
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

function DREGroup({ label }: { label: string }) {
  return (
    <tr className="bg-gray-100">
      <td colSpan={14} className="px-4 py-2 text-xs font-bold text-gray-600 uppercase tracking-wide">
        {label}
      </td>
    </tr>
  )
}

function DRERow({
  label,
  values,
  bold,
  highlight,
  color,
  negate,
  isPct,
}: {
  label: string
  values: number[]
  bold?: boolean
  highlight?: boolean
  color?: 'red' | 'green'
  negate?: boolean
  isPct?: boolean
}) {
  const total = rowTotal(values)
  const bgClass = highlight ? 'bg-emerald-50' : ''
  const textClass = bold ? 'font-semibold text-gray-800' : 'text-gray-600'

  return (
    <tr className={`border-b border-gray-100 hover:bg-gray-50 ${bgClass}`}>
      <td className={`px-4 py-2 ${textClass} whitespace-nowrap`}>{label}</td>
      {values.map((v, i) => {
        const display = isPct ? fmtPct(v) : fmt(negate ? -v : v)
        const valueColor = isPct
          ? v < 0 ? 'text-red-600' : 'text-blue-600'
          : color === 'red' ? 'text-red-600' : color === 'green' ? 'text-emerald-600' : ''
        return (
          <td key={i} className={`text-right px-3 py-2 ${textClass} ${valueColor} tabular-nums whitespace-nowrap`}>
            {display}
          </td>
        )
      })}
      <td className={`text-right px-3 py-2 font-semibold tabular-nums whitespace-nowrap ${highlight ? 'text-emerald-700 bg-emerald-100' : 'bg-gray-50 text-gray-700'}`}>
        {isPct ? fmtPct(total / values.length) : fmt(negate ? -total : total)}
      </td>
    </tr>
  )
}
