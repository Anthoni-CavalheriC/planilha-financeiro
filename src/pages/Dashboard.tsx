import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from 'recharts'
import { TrendingDown, AlertCircle, CheckCircle, Clock } from 'lucide-react'
import { dreData, fcMensalData, contasReceberMock, contasPagarMock } from '../data/mock'

const COLORS = ['#10b981', '#f59e0b', '#ef4444', '#6366f1', '#8b5cf6']

const receitaVsDespesa = dreData.meses.map((mes, i) => ({
  mes,
  Receitas: dreData.receitaProdutos[i] + dreData.receitaServicos[i] + dreData.outrasReceitas[i],
  Despesas:
    dreData.custosVariaveis[i] +
    dreData.despOcupacao[i] +
    dreData.despServicos[i] +
    dreData.despPessoal[i] +
    dreData.impostos[i],
}))

const saldoData = fcMensalData.meses.map((mes, i) => ({
  mes,
  Saldo: fcMensalData.saldoInicial[i] + fcMensalData.entradas[i] - fcMensalData.saidas[i],
}))

const pieData = [
  { name: 'Plano Ouro', value: 480 * 3 },
  { name: 'Plano Diamante', value: 890 * 2 },
  { name: 'Plano Prata', value: 290 * 2 },
  { name: 'Produtos', value: 1050 },
]

const totalReceber = contasReceberMock.filter(c => c.status === 'EM ABERTO').reduce((s, c) => s + c.valor, 0)
const totalPagar = contasPagarMock.filter(c => c.status === 'EM ABERTO').reduce((s, c) => s + c.valor, 0)
const totalRecebido = contasReceberMock.filter(c => c.status === 'RECEBIDO').reduce((s, c) => s + c.valor, 0)
const lucroMes = totalRecebido - contasPagarMock.filter(c => c.status === 'PAGO').reduce((s, c) => s + c.valor, 0)

const fmt = (v: number) =>
  v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })

export default function Dashboard() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-800">Dashboard</h1>
        <p className="text-sm text-gray-500 mt-1">Visão geral financeira — 2026</p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <KPICard
          label="Contas a receber em atraso"
          value={fmt(totalReceber)}
          icon={<Clock size={28} />}
          color="cyan"
        />
        <KPICard
          label="Contas a receber em aberto para este mês"
          value={fmt(totalRecebido)}
          icon={<CheckCircle size={28} />}
          color="green"
        />
        <KPICard
          label="Contas a pagar em aberto para este mês"
          value={fmt(totalPagar)}
          icon={<TrendingDown size={28} />}
          color="orange"
        />
        <KPICard
          label="Contas a pagar em atraso"
          value={fmt(lucroMes < 0 ? Math.abs(lucroMes) : 0)}
          icon={<AlertCircle size={28} />}
          color="red"
        />
      </div>

      {/* Charts row 1 */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
        <div className="xl:col-span-2 bg-white rounded-xl border border-gray-200 p-5">
          <h2 className="text-sm font-semibold text-gray-700 mb-4">Receitas vs Despesas (2026)</h2>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={receitaVsDespesa} barSize={12}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="mes" tick={{ fontSize: 11 }} />
              <YAxis tickFormatter={v => `R$${(v / 1000).toFixed(0)}k`} tick={{ fontSize: 11 }} />
              <Tooltip formatter={(v: any) => fmt(Number(v))} />
              <Legend iconSize={10} />
              <Bar dataKey="Receitas" fill="#10b981" radius={[4, 4, 0, 0]} />
              <Bar dataKey="Despesas" fill="#f87171" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white rounded-xl border border-gray-200 p-5">
          <h2 className="text-sm font-semibold text-gray-700 mb-4">Receitas por Categoria</h2>
          <ResponsiveContainer width="100%" height={260}>
            <PieChart>
              <Pie
                data={pieData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={90}
                paddingAngle={3}
                dataKey="value"
                label={({ name, percent }) => `${name} ${((percent ?? 0) * 100).toFixed(0)}%`}
                labelLine={false}
              >
                {pieData.map((_, i) => (
                  <Cell key={i} fill={COLORS[i % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip formatter={(v: any) => fmt(Number(v))} />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Saldo evolution */}
      <div className="bg-white rounded-xl border border-gray-200 p-5">
        <h2 className="text-sm font-semibold text-gray-700 mb-4">Evolução do Saldo (2026)</h2>
        <ResponsiveContainer width="100%" height={200}>
          <AreaChart data={saldoData}>
            <defs>
              <linearGradient id="saldoGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#10b981" stopOpacity={0.2} />
                <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis dataKey="mes" tick={{ fontSize: 11 }} />
            <YAxis tickFormatter={v => `R$${(v / 1000).toFixed(0)}k`} tick={{ fontSize: 11 }} />
            <Tooltip formatter={(v: any) => fmt(Number(v))} />
            <Area
              type="monotone"
              dataKey="Saldo"
              stroke="#10b981"
              strokeWidth={2}
              fill="url(#saldoGrad)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Recent transactions */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
        <RecentTable
          title="Últimos Recebimentos"
          rows={contasReceberMock.slice(0, 5)}
          type="receber"
        />
        <RecentTable
          title="Últimos Pagamentos"
          rows={contasPagarMock.slice(0, 5)}
          type="pagar"
        />
      </div>
    </div>
  )
}

function KPICard({
  label,
  value,
  icon,
  color,
}: {
  label: string
  value: string
  icon: React.ReactNode
  color: string
}) {
  const bgColors: Record<string, string> = {
    cyan:   'bg-[#26c6da]',
    green:  'bg-[#4caf50]',
    orange: 'bg-[#ff9800]',
    red:    'bg-[#ef5350]',
  }
  const iconBgColors: Record<string, string> = {
    cyan:   'bg-[#00acc1]',
    green:  'bg-[#388e3c]',
    orange: 'bg-[#e65100]',
    red:    'bg-[#c62828]',
  }
  return (
    <div className={`${bgColors[color]} rounded-xl overflow-hidden flex items-stretch shadow-sm`}>
      {/* Icon panel */}
      <div className={`${iconBgColors[color]} flex items-center justify-center px-5`}>
        <span className="text-white opacity-90">{icon}</span>
      </div>
      {/* Text panel */}
      <div className="flex flex-col justify-center px-5 py-4">
        <p className="text-white text-xs font-medium leading-snug opacity-90 mb-1">{label}</p>
        <p className="text-white text-2xl font-bold leading-tight">{value}</p>
      </div>
    </div>
  )
}

function RecentTable({ title, rows, type }: { title: string; rows: any[]; type: 'receber' | 'pagar' }) {
  return (
    <div className="bg-white rounded-xl border border-gray-200 p-5">
      <h2 className="text-sm font-semibold text-gray-700 mb-4">{title}</h2>
      <div className="space-y-2">
        {rows.map(row => (
          <div key={row.id} className="flex items-center justify-between py-2 border-b border-gray-50 last:border-0">
            <div>
              <p className="text-sm font-medium text-gray-700">
                {type === 'receber' ? row.cliente : row.fornecedor}
              </p>
              <p className="text-xs text-gray-400">{row.descricao}</p>
            </div>
            <div className="text-right">
              <p className="text-sm font-semibold text-gray-800">
                {row.valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
              </p>
              <StatusBadge status={row.status} />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

function StatusBadge({ status }: { status: string }) {
  const map: Record<string, string> = {
    'RECEBIDO': 'bg-emerald-100 text-emerald-700',
    'PAGO': 'bg-emerald-100 text-emerald-700',
    'EM ABERTO': 'bg-amber-100 text-amber-700',
  }
  return (
    <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${map[status] ?? 'bg-gray-100 text-gray-600'}`}>
      {status}
    </span>
  )
}
