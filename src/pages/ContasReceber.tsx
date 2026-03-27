import { Plus } from 'lucide-react'
import DataTable from '../components/DataTable'
import { contasReceberMock } from '../data/mock'

const statusClass: Record<string, string> = {
  'RECEBIDO': 'bg-emerald-100 text-emerald-700',
  'EM ABERTO': 'bg-amber-100 text-amber-700',
}

const statusRecebtoClass: Record<string, string> = {
  'EM DIA': 'bg-blue-100 text-blue-700',
  'ADIANTADO': 'bg-emerald-100 text-emerald-700',
  'ATRASADO': 'bg-red-100 text-red-700',
}

const fmt = (v: number) => v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
const fmtDate = (d: string | null) => d ? new Date(d + 'T00:00:00').toLocaleDateString('pt-BR') : '-'

const totalReceber = contasReceberMock.filter(c => c.status === 'EM ABERTO').reduce((s, c) => s + c.valor, 0)
const totalRecebido = contasReceberMock.filter(c => c.status === 'RECEBIDO').reduce((s, c) => s + c.valor, 0)

export default function ContasReceber() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Contas a Receber</h1>
          <p className="text-sm text-gray-500 mt-1">Controle de recebimentos e cobranças</p>
        </div>
        <button className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-medium px-4 py-2.5 rounded-lg transition-colors">
          <Plus size={16} />
          Novo Lançamento
        </button>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <SummaryCard label="Total a Receber" value={fmt(totalReceber)} color="amber" />
        <SummaryCard label="Total Recebido" value={fmt(totalRecebido)} color="emerald" />
        <SummaryCard label="Total Geral" value={fmt(totalReceber + totalRecebido)} color="blue" />
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl border border-gray-200 p-5">
        <DataTable
          data={contasReceberMock}
          searchKeys={['cliente', 'descricao', 'planoConta']}
          columns={[
            { key: 'dataDocto', label: 'Data', render: r => fmtDate(r.dataDocto) },
            { key: 'documento', label: 'Doc' },
            { key: 'planoConta', label: 'Plano de Conta' },
            { key: 'conta', label: 'Conta' },
            { key: 'cliente', label: 'Cliente' },
            { key: 'banco', label: 'Banco' },
            {
              key: 'valor',
              label: 'Valor',
              render: r => <span className="font-medium text-gray-800">{fmt(r.valor)}</span>,
            },
            { key: 'vencimento', label: 'Vencimento', render: r => fmtDate(r.vencimento) },
            { key: 'recebimento', label: 'Recebimento', render: r => fmtDate(r.recebimento) },
            {
              key: 'status',
              label: 'Status',
              render: r => (
                <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${statusClass[r.status] ?? 'bg-gray-100 text-gray-600'}`}>
                  {r.status}
                </span>
              ),
            },
            {
              key: 'statusRecebto',
              label: 'Pontualidade',
              render: r => (
                <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${statusRecebtoClass[r.statusRecebto] ?? 'bg-gray-100 text-gray-600'}`}>
                  {r.statusRecebto}
                </span>
              ),
            },
          ]}
        />
      </div>
    </div>
  )
}

function SummaryCard({ label, value, color }: { label: string; value: string; color: string }) {
  const colors: Record<string, string> = {
    amber: 'border-l-amber-400',
    emerald: 'border-l-emerald-500',
    blue: 'border-l-blue-500',
  }
  return (
    <div className={`bg-white rounded-xl border border-gray-200 border-l-4 ${colors[color]} p-4`}>
      <p className="text-xs text-gray-500 font-medium">{label}</p>
      <p className="text-xl font-bold text-gray-800 mt-1">{value}</p>
    </div>
  )
}
