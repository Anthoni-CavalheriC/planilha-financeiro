import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  Legend, ResponsiveContainer, ReferenceLine
} from 'recharts'
import { fcMensalData } from '../data/mock'

const fmt = (v: number) => v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 })

export default function FCMensal() {
  const { meses, saldoInicial, entradas, saidas } = fcMensalData
  const saldoFinal = meses.map((_, i) => saldoInicial[i] + entradas[i] - saidas[i])
  const resultado = meses.map((_, i) => entradas[i] - saidas[i])

  const chartData = meses.map((mes, i) => ({
    mes,
    Entradas: entradas[i],
    Saídas: saidas[i],
    Resultado: resultado[i],
  }))

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-800">Fluxo de Caixa Mensal</h1>
        <p className="text-sm text-gray-500 mt-1">Exercício 2026</p>
      </div>

      {/* Chart */}
      <div className="bg-white rounded-xl border border-gray-200 p-5">
        <h2 className="text-sm font-semibold text-gray-700 mb-4">Entradas vs Saídas por Mês</h2>
        <ResponsiveContainer width="100%" height={280}>
          <BarChart data={chartData} barSize={14}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis dataKey="mes" tick={{ fontSize: 11 }} />
            <YAxis tickFormatter={v => `R$${(v / 1000).toFixed(0)}k`} tick={{ fontSize: 11 }} />
            <Tooltip formatter={(v: any) => fmt(Number(v))} />
            <Legend iconSize={10} />
            <ReferenceLine y={0} stroke="#94a3b8" />
            <Bar dataKey="Entradas" fill="#10b981" radius={[3, 3, 0, 0]} />
            <Bar dataKey="Saídas" fill="#f87171" radius={[3, 3, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-xs">
            <thead>
              <tr className="bg-gray-800 text-white">
                <th className="text-left px-4 py-3 font-semibold w-44">Conta</th>
                {meses.map(m => (
                  <th key={m} className="text-right px-3 py-3 font-semibold whitespace-nowrap">{m}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              <FCRow label="(A) SALDO INICIAL" values={saldoInicial} bold />
              <tr className="bg-emerald-50">
                <td colSpan={13} className="px-4 py-1.5 text-xs font-bold text-emerald-700 uppercase">
                  (B) ENTRADAS
                </td>
              </tr>
              <FCRow label="  Receitas de Serviços" values={fcMensalData.meses.map((_, i) => Math.round(entradas[i] * 0.85))} color="green" />
              <FCRow label="  Receitas de Produtos" values={fcMensalData.meses.map((_, i) => Math.round(entradas[i] * 0.12))} color="green" />
              <FCRow label="  Outras Receitas" values={fcMensalData.meses.map((_, i) => Math.round(entradas[i] * 0.03))} color="green" />
              <FCRow label="  TOTAL ENTRADAS" values={entradas} bold />

              <tr className="bg-red-50">
                <td colSpan={13} className="px-4 py-1.5 text-xs font-bold text-red-600 uppercase">
                  (C) SAÍDAS
                </td>
              </tr>
              <FCRow label="  Custos Variáveis" values={fcMensalData.meses.map((_, i) => Math.round(saidas[i] * 0.13))} color="red" negate />
              <FCRow label="  Despesas com Ocupação" values={fcMensalData.meses.map((_, i) => Math.round(saidas[i] * 0.43))} color="red" negate />
              <FCRow label="  Despesas com Serviços" values={fcMensalData.meses.map((_, i) => Math.round(saidas[i] * 0.21))} color="red" negate />
              <FCRow label="  Despesas com Pessoal" values={fcMensalData.meses.map((_, i) => Math.round(saidas[i] * 0.27))} color="red" negate />
              <FCRow label="  TOTAL SAÍDAS" values={saidas} bold />

              <FCRow
                label="RESULTADO (B - C)"
                values={resultado}
                bold
                highlight
              />
              <FCRow
                label="SALDO FINAL (A + B - C)"
                values={saldoFinal}
                bold
                highlight
              />
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

function FCRow({
  label,
  values,
  bold,
  highlight,
  color,
  negate,
}: {
  label: string
  values: number[]
  bold?: boolean
  highlight?: boolean
  color?: 'red' | 'green'
  negate?: boolean
}) {
  const textClass = bold ? 'font-semibold text-gray-800' : 'text-gray-600'
  const bgClass = highlight ? 'bg-blue-50' : ''

  return (
    <tr className={`border-b border-gray-100 hover:bg-gray-50 ${bgClass}`}>
      <td className={`px-4 py-2 ${textClass} whitespace-nowrap`}>{label}</td>
      {values.map((v, i) => {
        const display = fmt(negate ? -v : v)
        const valueColor = color === 'red' ? 'text-red-600' : color === 'green' ? 'text-emerald-600' : ''
        return (
          <td key={i} className={`text-right px-3 py-2 ${textClass} ${valueColor} tabular-nums whitespace-nowrap`}>
            {display}
          </td>
        )
      })}
    </tr>
  )
}
