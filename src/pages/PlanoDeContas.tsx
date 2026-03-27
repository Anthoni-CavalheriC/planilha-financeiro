import { Plus } from 'lucide-react'

const receitas = [
  { codigo: '1.1', grupo: 'Receita com Produtos', contas: ['Produto 1', 'Produto 2', 'Produto 3', 'Produto 4', 'Produto 5'] },
  { codigo: '1.2', grupo: 'Receita com Serviços', contas: ['Plano Prata', 'Plano Ouro', 'Plano Diamante'] },
  { codigo: '1.3', grupo: 'Outras Receitas', contas: [] },
  { codigo: '1.4', grupo: 'Outras Receitas 2', contas: [] },
  { codigo: '1.5', grupo: 'Outras Receitas 3', contas: [] },
  { codigo: '1.6', grupo: 'Receitas Financeiras', contas: [] },
]

const despesas = [
  { codigo: '2.1', grupo: 'Custos Variáveis', contas: ['Custo de Mercadoria', 'Custo de Serviço'] },
  { codigo: '2.2', grupo: 'Despesas com Ocupação', contas: ['Aluguel', 'Energia Elétrica', 'Água', 'Internet', 'Condomínio'] },
  { codigo: '2.3', grupo: 'Despesas com Serviços', contas: ['Marketing', 'Contabilidade', 'Jurídico', 'TI'] },
  { codigo: '2.4', grupo: 'Despesas com Pessoal', contas: ['Salários', 'Encargos', 'Vale Transporte', 'Vale Refeição'] },
  { codigo: '2.5', grupo: 'Deduções sobre Vendas', contas: ['Impostos sobre Receita'] },
  { codigo: '2.6', grupo: 'Impostos Diretos', contas: ['IRPJ', 'CSLL'] },
]

export default function PlanoDeContas() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Plano de Contas</h1>
          <p className="text-sm text-gray-500 mt-1">Estrutura de receitas e despesas</p>
        </div>
        <button className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-medium px-4 py-2.5 rounded-lg transition-colors">
          <Plus size={16} />
          Nova Conta
        </button>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        <AccountGroup title="Receitas" items={receitas} color="emerald" />
        <AccountGroup title="Despesas" items={despesas} color="red" />
      </div>
    </div>
  )
}

function AccountGroup({
  title,
  items,
  color,
}: {
  title: string
  items: { codigo: string; grupo: string; contas: string[] }[]
  color: 'emerald' | 'red'
}) {
  const headerColor = color === 'emerald' ? 'bg-emerald-600' : 'bg-red-500'
  const tagColor = color === 'emerald' ? 'bg-emerald-50 text-emerald-700' : 'bg-red-50 text-red-700'

  return (
    <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
      <div className={`${headerColor} text-white px-5 py-3`}>
        <h2 className="text-sm font-semibold">{title}</h2>
      </div>
      <div className="divide-y divide-gray-100">
        {items.map(item => (
          <div key={item.codigo} className="px-5 py-4">
            <div className="flex items-center gap-2 mb-2">
              <span className={`text-xs font-mono font-semibold px-2 py-0.5 rounded ${tagColor}`}>
                {item.codigo}
              </span>
              <span className="text-sm font-semibold text-gray-700">{item.grupo}</span>
            </div>
            {item.contas.length > 0 ? (
              <div className="flex flex-wrap gap-1.5 ml-1">
                {item.contas.map(conta => (
                  <span
                    key={conta}
                    className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-md"
                  >
                    {conta}
                  </span>
                ))}
              </div>
            ) : (
              <p className="text-xs text-gray-400 ml-1 italic">Nenhuma sub-conta cadastrada</p>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
