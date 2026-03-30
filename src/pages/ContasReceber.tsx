import { useState } from 'react'
import { Plus, X, Calendar, Search } from 'lucide-react'
import DataTable from '../components/DataTable'
import { contasReceberMock } from '../data/mock'

type Conta = typeof contasReceberMock[0] & { id: number }

const statusClass: Record<string, string> = {
  'RECEBIDO': 'bg-emerald-100 text-emerald-700',
  'EM ABERTO': 'bg-amber-100 text-amber-700',
  'VENCIDO':   'bg-red-100 text-red-700',
}
const statusRecebtoClass: Record<string, string> = {
  'EM DIA':    'bg-blue-100 text-blue-700',
  'ADIANTADO': 'bg-emerald-100 text-emerald-700',
  'ATRASADO':  'bg-red-100 text-red-700',
}

const fmt = (v: number) => v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
const fmtDate = (d: string | null) => d ? new Date(d + 'T00:00:00').toLocaleDateString('pt-BR') : '-'

const clientes = ['Marilda Inês Fillus Rosendo', 'Alessandra Silveira Bastos', 'Carlos Eduardo Santos', 'Ana Paula Moreira', 'Roberto Alves Pereira']
const tiposDoc = ['Crédito', 'Pix', 'Boleto', 'Dinheiro', 'Débito']
const planosContas = ['Receita com Produtos', 'Receita com Serviços', 'Outras Receitas', 'Receitas Financeiras']
const bancos = ['Assus', 'Nubank', 'Itaú', 'Sicredi']
const intervalos = ['Mensal', 'Semanal', 'Quinzenal', 'Anual']

const emptyForm = {
  dataDocto: new Date().toISOString().slice(0, 10),
  numeroDocumento: '',
  cliente: '',
  documento: '',
  planoConta: '',
  conta: '',
  banco: '',
  descricao: '',
  valor: '',
  parcelas: '1',
  vencimento: '',
  intervalo: 'Mensal',
  recorrente: false,
}

type FilterStatus = 'todos' | 'em-aberto' | 'recebido' | 'vencido'

export default function ContasReceber() {
  const [dados, setDados] = useState<Conta[]>(contasReceberMock.map((c, i) => ({ ...c, id: i + 1 })))
  const [modalAberto, setModalAberto] = useState(false)
  const [form, setForm] = useState({ ...emptyForm })
  const [filtroStatus, setFiltroStatus] = useState<FilterStatus>('todos')
  const [filtros, setFiltros] = useState({
    emissaoInicial: '', emissaoFinal: '',
    pagamentoInicial: '', pagamentoFinal: '',
    vencimentoInicial: '', vencimentoFinal: '',
  })

  const totalReceber = dados.filter(c => c.status === 'EM ABERTO').reduce((s, c) => s + c.valor, 0)
  const totalRecebido = dados.filter(c => c.status === 'RECEBIDO').reduce((s, c) => s + c.valor, 0)

  const dadosFiltrados = dados.filter(c => {
    if (filtroStatus === 'em-aberto') return c.status === 'EM ABERTO'
    if (filtroStatus === 'recebido') return c.status === 'RECEBIDO'
    if (filtroStatus === 'vencido') return c.statusRecebto === 'ATRASADO'
    return true
  })

  function handleSalvar() {
    if (!form.cliente || !form.documento || !form.planoConta || !form.valor || !form.vencimento) return

    const nova: Conta = {
      id: dados.length + 1,
      dataDocto: form.dataDocto,
      documento: form.documento,
      planoConta: form.planoConta,
      conta: form.conta,
      cliente: form.cliente,
      descricao: form.descricao,
      banco: form.banco,
      valor: parseFloat(form.valor.replace(',', '.')),
      parcelas: `1 de ${form.parcelas}`,
      vencimento: form.vencimento,
      recebimento: null,
      status: 'EM ABERTO',
      statusRecebto: 'EM DIA',
    }
    setDados(prev => [...prev, nova])
    setModalAberto(false)
    setForm({ ...emptyForm })
  }

  const set = (key: string, val: string | boolean) => setForm(f => ({ ...f, [key]: val }))

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Contas a Receber</h1>
          <nav className="text-xs text-gray-400 mt-0.5">
            Home / <span className="text-gray-600 font-medium">Contas a Receber</span>
          </nav>
        </div>
        <button
          onClick={() => setModalAberto(true)}
          className="flex items-center gap-2 bg-[#26c6da] hover:bg-[#00acc1] text-white text-sm font-medium px-4 py-2.5 rounded-lg transition-colors"
        >
          <Plus size={16} />
          Adicionar Contas a Receber
        </button>
      </div>

      {/* Filter panel */}
      <div className="bg-gray-100 rounded-xl p-4 space-y-3">
        <p className="text-xs font-semibold text-[#26c6da]">Filtros pré-definidos</p>
        <div className="flex flex-wrap items-center gap-2">
          {/* Status tabs */}
          {(
            [
              { key: 'todos',    label: 'Todos',     dot: null },
              { key: 'em-aberto', label: 'Em aberto', dot: 'bg-blue-500' },
              { key: 'recebido', label: 'Pago',       dot: 'bg-emerald-500' },
              { key: 'vencido',  label: 'Vencido',    dot: 'bg-red-500' },
            ] as const
          ).map(({ key, label, dot }) => (
            <button
              key={key}
              onClick={() => setFiltroStatus(key)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded border text-xs font-medium transition-colors ${
                filtroStatus === key
                  ? 'bg-white border-gray-300 text-gray-700 shadow-sm'
                  : 'border-transparent text-gray-500 hover:bg-white'
              }`}
            >
              {dot && <span className={`w-2 h-2 rounded-full ${dot}`} />}
              {!dot && <span className="text-gray-400">☰</span>}
              {label}
            </button>
          ))}

          <select className="ml-2 text-xs border border-gray-300 rounded px-2 py-1.5 bg-white text-gray-600 focus:outline-none focus:ring-1 focus:ring-[#26c6da]">
            <option>Outros filtros...</option>
            <option>Por cliente</option>
            <option>Por plano de contas</option>
            <option>Por banco</option>
          </select>
        </div>

        {/* Date filters */}
        <div className="grid grid-cols-1 md:grid-cols-3 xl:grid-cols-4 gap-3 items-end">
          <DateRangeInput
            label="Data de emissão"
            valueIni={filtros.emissaoInicial}
            valueFin={filtros.emissaoFinal}
            onChangeIni={v => setFiltros(f => ({ ...f, emissaoInicial: v }))}
            onChangeFin={v => setFiltros(f => ({ ...f, emissaoFinal: v }))}
          />
          <DateRangeInput
            label="Data de pagamento"
            valueIni={filtros.pagamentoInicial}
            valueFin={filtros.pagamentoFinal}
            onChangeIni={v => setFiltros(f => ({ ...f, pagamentoInicial: v }))}
            onChangeFin={v => setFiltros(f => ({ ...f, pagamentoFinal: v }))}
          />
          <DateRangeInput
            label="Data de vencimento"
            valueIni={filtros.vencimentoInicial}
            valueFin={filtros.vencimentoFinal}
            onChangeIni={v => setFiltros(f => ({ ...f, vencimentoInicial: v }))}
            onChangeFin={v => setFiltros(f => ({ ...f, vencimentoFinal: v }))}
          />
          <button className="flex items-center gap-1.5 self-end bg-[#26c6da] hover:bg-[#00acc1] text-white text-xs font-medium px-3 py-2 rounded transition-colors whitespace-nowrap">
            <Search size={13} />
            Mais opções de busca
          </button>
        </div>

        <div className="flex gap-2">
          <button className="bg-[#26c6da] hover:bg-[#00acc1] text-white text-xs font-medium px-4 py-2 rounded transition-colors">
            Buscar
          </button>
          <button
            onClick={() => { setFiltros({ emissaoInicial: '', emissaoFinal: '', pagamentoInicial: '', pagamentoFinal: '', vencimentoInicial: '', vencimentoFinal: '' }); setFiltroStatus('todos') }}
            className="bg-white hover:bg-gray-50 border border-gray-300 text-gray-600 text-xs font-medium px-4 py-2 rounded transition-colors"
          >
            Limpar filtros
          </button>
          <button className="bg-[#26c6da] hover:bg-[#00acc1] text-white text-xs font-medium px-4 py-2 rounded transition-colors">
            Exportar
          </button>
        </div>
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
          data={dadosFiltrados}
          searchKeys={['cliente', 'descricao', 'planoConta']}
          columns={[
            { key: 'dataDocto', label: 'Emissão', render: r => fmtDate(r.dataDocto) },
            { key: 'documento', label: 'Doc' },
            { key: 'planoConta', label: 'Plano de Conta' },
            { key: 'cliente', label: 'Cliente' },
            { key: 'banco', label: 'Banco' },
            { key: 'valor', label: 'Valor', render: r => <span className="font-medium">{fmt(r.valor)}</span> },
            { key: 'vencimento', label: 'Vencimento', render: r => fmtDate(r.vencimento) },
            { key: 'recebimento', label: 'Pagamento', render: r => fmtDate(r.recebimento) },
            {
              key: 'status', label: 'Status',
              render: r => (
                <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${statusClass[r.status] ?? 'bg-gray-100 text-gray-600'}`}>
                  {r.status}
                </span>
              ),
            },
            {
              key: 'statusRecebto', label: 'Pontualidade',
              render: r => (
                <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${statusRecebtoClass[r.statusRecebto] ?? 'bg-gray-100 text-gray-600'}`}>
                  {r.statusRecebto}
                </span>
              ),
            },
          ]}
        />
      </div>

      {/* Modal */}
      {modalAberto && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
          <div className="bg-white rounded-xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            {/* Modal header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200">
              <h2 className="text-lg font-semibold text-gray-800">Cadastro de Conta a Receber</h2>
              <button onClick={() => setModalAberto(false)} className="text-gray-400 hover:text-gray-600">
                <X size={20} />
              </button>
            </div>

            {/* Modal body */}
            <div className="px-6 py-5 space-y-4">
              {/* Row 1 */}
              <div className="grid grid-cols-3 gap-4">
                <div>
                  <label className="text-xs font-medium text-gray-600 block mb-1">Número</label>
                  <input value={dados.length + 1} readOnly className="w-full border border-gray-300 rounded px-3 py-2 text-sm bg-gray-50 text-gray-500" />
                </div>
                <div>
                  <label className="text-xs font-medium text-gray-600 block mb-1">Data Emissão <span className="text-red-500">*</span></label>
                  <input type="date" value={form.dataDocto} onChange={e => set('dataDocto', e.target.value)} className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-[#26c6da]" />
                </div>
                <div>
                  <label className="text-xs font-medium text-gray-600 block mb-1">Número Documento</label>
                  <input value={form.numeroDocumento} onChange={e => set('numeroDocumento', e.target.value)} className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-[#26c6da]" />
                </div>
              </div>

              {/* Row 2 */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label className="text-xs font-medium text-gray-600">Cliente <span className="text-red-500">*</span></label>
                    <button className="text-xs text-[#26c6da] hover:underline">+ Adicionar novo cliente</button>
                  </div>
                  <select value={form.cliente} onChange={e => set('cliente', e.target.value)} className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-[#26c6da]">
                    <option value="">Selecione</option>
                    {clientes.map(c => <option key={c}>{c}</option>)}
                  </select>
                </div>
                <div>
                  <label className="text-xs font-medium text-gray-600 block mb-1">Tipo Documento <span className="text-red-500">*</span></label>
                  <select value={form.documento} onChange={e => set('documento', e.target.value)} className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-[#26c6da]">
                    <option value="">Selecione</option>
                    {tiposDoc.map(t => <option key={t}>{t}</option>)}
                  </select>
                </div>
              </div>

              {/* Row 3 */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label className="text-xs font-medium text-gray-600">Plano de Contas <span className="text-red-500">*</span></label>
                    <button className="text-xs text-[#26c6da] hover:underline">+ Adicionar novo plano</button>
                  </div>
                  <select value={form.planoConta} onChange={e => set('planoConta', e.target.value)} className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-[#26c6da]">
                    <option value="">Selecione</option>
                    {planosContas.map(p => <option key={p}>{p}</option>)}
                  </select>
                </div>
                <div>
                  <label className="text-xs font-medium text-gray-600 block mb-1">Banco</label>
                  <select value={form.banco} onChange={e => set('banco', e.target.value)} className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-[#26c6da]">
                    <option value="">Selecione</option>
                    {bancos.map(b => <option key={b}>{b}</option>)}
                  </select>
                </div>
              </div>

              {/* Descrição */}
              <div>
                <label className="text-xs font-medium text-gray-600 block mb-1">Descrição</label>
                <input value={form.descricao} onChange={e => set('descricao', e.target.value)} className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-[#26c6da]" />
              </div>

              {/* Row 4 */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div>
                  <label className="text-xs font-medium text-gray-600 block mb-1">Valor Total <span className="text-red-500">*</span></label>
                  <input
                    type="number"
                    placeholder="0,00"
                    value={form.valor}
                    onChange={e => set('valor', e.target.value)}
                    className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-[#26c6da]"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-gray-600 block mb-1">Parcelas</label>
                  <input
                    type="number"
                    min={1}
                    value={form.parcelas}
                    onChange={e => set('parcelas', e.target.value)}
                    className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-[#26c6da]"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-gray-600 block mb-1">Vencimento <span className="text-red-500">*</span></label>
                  <input
                    type="date"
                    value={form.vencimento}
                    onChange={e => set('vencimento', e.target.value)}
                    className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-[#26c6da]"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-gray-600 block mb-1">Intervalo</label>
                  <select value={form.intervalo} onChange={e => set('intervalo', e.target.value)} className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-[#26c6da]">
                    {intervalos.map(i => <option key={i}>{i}</option>)}
                  </select>
                </div>
              </div>

              {/* Recorrente */}
              <div className="flex items-center gap-3">
                <label className="text-xs font-medium text-gray-600">Recorrente</label>
                <button
                  onClick={() => set('recorrente', !form.recorrente)}
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${form.recorrente ? 'bg-[#26c6da]' : 'bg-gray-300'}`}
                >
                  <span className={`inline-block h-4 w-4 transform rounded-full bg-white shadow transition-transform ${form.recorrente ? 'translate-x-6' : 'translate-x-1'}`} />
                </button>
                <span className="text-xs text-gray-500">{form.recorrente ? 'Sim' : 'Não'}</span>
              </div>
            </div>

            {/* Modal footer */}
            <div className="px-6 py-4 border-t border-gray-100 flex gap-3">
              <button
                onClick={handleSalvar}
                disabled={!form.cliente || !form.documento || !form.planoConta || !form.valor || !form.vencimento}
                className="bg-[#26c6da] hover:bg-[#00acc1] disabled:opacity-40 text-white text-sm font-medium px-6 py-2 rounded transition-colors"
              >
                Salvar
              </button>
              <button onClick={() => setModalAberto(false)} className="text-sm text-gray-500 hover:text-gray-700 px-4 py-2">
                Cancelar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

function DateRangeInput({ label, valueIni, valueFin, onChangeIni, onChangeFin }: {
  label: string
  valueIni: string
  valueFin: string
  onChangeIni: (v: string) => void
  onChangeFin: (v: string) => void
}) {
  return (
    <div>
      <label className="text-xs font-medium text-gray-600 block mb-1">{label}</label>
      <div className="flex items-center gap-1">
        <div className="relative flex-1">
          <input
            type="date"
            value={valueIni}
            onChange={e => onChangeIni(e.target.value)}
            placeholder="Inicial"
            className="w-full border border-gray-300 rounded px-2 py-1.5 text-xs bg-white focus:outline-none focus:ring-1 focus:ring-[#26c6da]"
          />
        </div>
        <Calendar size={14} className="text-[#26c6da] shrink-0" />
        <div className="relative flex-1">
          <input
            type="date"
            value={valueFin}
            onChange={e => onChangeFin(e.target.value)}
            placeholder="Final"
            className="w-full border border-gray-300 rounded px-2 py-1.5 text-xs bg-white focus:outline-none focus:ring-1 focus:ring-[#26c6da]"
          />
        </div>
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
