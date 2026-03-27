import { useState } from 'react'
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer
} from 'recharts'
import { ChevronLeft, ChevronRight } from 'lucide-react'

const fmt = (v: number) => v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })

function generateDayData(year: number, month: number) {
  const days = new Date(year, month, 0).getDate()
  let saldo = 5000 + Math.random() * 3000

  return Array.from({ length: days }, (_, i) => {
    const entradas = Math.random() > 0.4 ? Math.round(Math.random() * 1200 + 100) : 0
    const saidas = Math.random() > 0.5 ? Math.round(Math.random() * 900 + 100) : 0
    saldo = saldo + entradas - saidas
    return {
      dia: i + 1,
      entradas,
      saidas,
      saldo: Math.round(saldo),
    }
  })
}

const MONTHS = ['Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho',
  'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro']

export default function FCDiario() {
  const [year, setYear] = useState(2026)
  const [month, setMonth] = useState(3) // 1-based

  const data = generateDayData(year, month)

  function prev() {
    if (month === 1) { setMonth(12); setYear(y => y - 1) }
    else setMonth(m => m - 1)
  }
  function next() {
    if (month === 12) { setMonth(1); setYear(y => y + 1) }
    else setMonth(m => m + 1)
  }

  const totalEntradas = data.reduce((s, d) => s + d.entradas, 0)
  const totalSaidas = data.reduce((s, d) => s + d.saidas, 0)
  const saldoFinal = data[data.length - 1]?.saldo ?? 0

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Fluxo de Caixa Diário</h1>
          <p className="text-sm text-gray-500 mt-1">Visualização dia a dia do movimento financeiro</p>
        </div>
        <div className="flex items-center gap-2">
          <button onClick={prev} className="p-2 rounded-lg border border-gray-200 hover:bg-gray-50">
            <ChevronLeft size={16} />
          </button>
          <span className="text-sm font-semibold text-gray-700 w-40 text-center">
            {MONTHS[month - 1]} / {year}
          </span>
          <button onClick={next} className="p-2 rounded-lg border border-gray-200 hover:bg-gray-50">
            <ChevronRight size={16} />
          </button>
        </div>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white rounded-xl border border-gray-200 border-l-4 border-l-emerald-500 p-4">
          <p className="text-xs text-gray-500">Total de Entradas</p>
          <p className="text-xl font-bold text-emerald-600 mt-1">{fmt(totalEntradas)}</p>
        </div>
        <div className="bg-white rounded-xl border border-gray-200 border-l-4 border-l-red-400 p-4">
          <p className="text-xs text-gray-500">Total de Saídas</p>
          <p className="text-xl font-bold text-red-500 mt-1">{fmt(totalSaidas)}</p>
        </div>
        <div className="bg-white rounded-xl border border-gray-200 border-l-4 border-l-blue-500 p-4">
          <p className="text-xs text-gray-500">Saldo Final do Mês</p>
          <p className="text-xl font-bold text-blue-600 mt-1">{fmt(saldoFinal)}</p>
        </div>
      </div>

      {/* Chart */}
      <div className="bg-white rounded-xl border border-gray-200 p-5">
        <h2 className="text-sm font-semibold text-gray-700 mb-4">Evolução do Saldo Diário</h2>
        <ResponsiveContainer width="100%" height={220}>
          <AreaChart data={data}>
            <defs>
              <linearGradient id="saldoGrad2" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#6366f1" stopOpacity={0.15} />
                <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis dataKey="dia" tick={{ fontSize: 10 }} interval={2} />
            <YAxis tickFormatter={v => `R$${(v / 1000).toFixed(0)}k`} tick={{ fontSize: 10 }} />
            <Tooltip formatter={(v: any) => fmt(Number(v))} labelFormatter={l => `Dia ${l}`} />
            <Area type="monotone" dataKey="saldo" name="Saldo" stroke="#6366f1" strokeWidth={2} fill="url(#saldoGrad2)" />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-gray-800 text-white text-xs">
                <th className="text-center px-4 py-3 font-semibold w-16">Dia</th>
                <th className="text-right px-4 py-3 font-semibold">Entradas</th>
                <th className="text-right px-4 py-3 font-semibold">Saídas</th>
                <th className="text-right px-4 py-3 font-semibold">Resultado do Dia</th>
                <th className="text-right px-4 py-3 font-semibold bg-gray-700">Saldo Acumulado</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {data.map(row => {
                const result = row.entradas - row.saidas
                return (
                  <tr key={row.dia} className="hover:bg-gray-50 text-xs">
                    <td className="text-center px-4 py-2.5 font-medium text-gray-600">{row.dia}</td>
                    <td className="text-right px-4 py-2.5 text-emerald-600 font-medium tabular-nums">
                      {row.entradas > 0 ? fmt(row.entradas) : '-'}
                    </td>
                    <td className="text-right px-4 py-2.5 text-red-500 font-medium tabular-nums">
                      {row.saidas > 0 ? fmt(-row.saidas) : '-'}
                    </td>
                    <td className={`text-right px-4 py-2.5 font-medium tabular-nums ${result >= 0 ? 'text-emerald-600' : 'text-red-600'}`}>
                      {fmt(result)}
                    </td>
                    <td className="text-right px-4 py-2.5 font-semibold text-gray-700 tabular-nums bg-gray-50">
                      {fmt(row.saldo)}
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
