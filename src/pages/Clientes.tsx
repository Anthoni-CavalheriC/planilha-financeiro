import { Plus } from 'lucide-react'
import DataTable from '../components/DataTable'
import { clientesMock } from '../data/mock'

export default function Clientes() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Clientes</h1>
          <p className="text-sm text-gray-500 mt-1">{clientesMock.length} clientes cadastrados</p>
        </div>
        <button className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-medium px-4 py-2.5 rounded-lg transition-colors">
          <Plus size={16} />
          Novo Cliente
        </button>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 p-5">
        <DataTable
          data={clientesMock}
          searchKeys={['nome', 'cidade', 'email']}
          columns={[
            { key: 'codigo', label: 'Código' },
            { key: 'nome', label: 'Nome' },
            { key: 'cidade', label: 'Cidade' },
            { key: 'uf', label: 'UF' },
            { key: 'telefone', label: 'Telefone' },
            { key: 'email', label: 'E-mail' },
            {
              key: 'tipo',
              label: 'Tipo',
              render: r => (
                <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${r.tipo === 'Pessoa Jurídica' ? 'bg-purple-100 text-purple-700' : 'bg-blue-100 text-blue-700'}`}>
                  {r.tipo}
                </span>
              ),
            },
            { key: 'cpfCnpj', label: 'CPF / CNPJ' },
          ]}
        />
      </div>
    </div>
  )
}
