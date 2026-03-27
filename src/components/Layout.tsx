import { useState } from 'react'
import { NavLink, Outlet, useLocation } from 'react-router-dom'
import {
  LayoutDashboard,
  ArrowDownCircle,
  Users,
  BarChart2,
  ChevronDown,
  Menu,
  X,
  Building2,
} from 'lucide-react'

interface NavGroup {
  label: string
  icon: React.ReactNode
  basePath: string
  children: { label: string; path: string }[]
}

const navGroups: NavGroup[] = [
  {
    label: 'Lançamentos',
    icon: <ArrowDownCircle size={18} />,
    basePath: '/lancamentos',
    children: [
      { label: 'Contas a Receber', path: '/lancamentos/contas-receber' },
      { label: 'Contas a Pagar', path: '/lancamentos/contas-pagar' },
    ],
  },
  {
    label: 'Cadastros',
    icon: <Users size={18} />,
    basePath: '/cadastros',
    children: [
      { label: 'Clientes', path: '/cadastros/clientes' },
      { label: 'Fornecedores', path: '/cadastros/fornecedores' },
      { label: 'Plano de Contas', path: '/cadastros/plano-de-contas' },
    ],
  },
  {
    label: 'Relatórios',
    icon: <BarChart2 size={18} />,
    basePath: '/relatorios',
    children: [
      { label: 'DRE', path: '/relatorios/dre' },
      { label: 'Fluxo de Caixa Mensal', path: '/relatorios/fc-mensal' },
      { label: 'Fluxo de Caixa Diário', path: '/relatorios/fc-diario' },
    ],
  },
]

export default function Layout() {
  const [collapsed, setCollapsed] = useState(false)
  const [openGroups, setOpenGroups] = useState<string[]>(['/lancamentos', '/cadastros', '/relatorios'])
  const location = useLocation()

  function toggleGroup(basePath: string) {
    setOpenGroups(prev =>
      prev.includes(basePath) ? prev.filter(p => p !== basePath) : [...prev, basePath]
    )
  }

  return (
    <div className="flex h-screen w-full overflow-hidden bg-gray-50">
      {/* Sidebar */}
      <aside
        className={`flex flex-col bg-gray-900 text-white transition-all duration-300 ${
          collapsed ? 'w-16' : 'w-60'
        } shrink-0`}
      >
        {/* Logo / Brand */}
        <div className="flex items-center gap-3 px-4 py-5 border-b border-gray-700">
          <div className="shrink-0 w-8 h-8 bg-emerald-500 rounded-lg flex items-center justify-center">
            <Building2 size={18} className="text-white" />
          </div>
          {!collapsed && (
            <div className="overflow-hidden">
              <p className="text-xs font-semibold text-emerald-400 uppercase tracking-wider leading-tight">
                Aysú
              </p>
              <p className="text-xs text-gray-400 leading-tight truncate">Gestão Financeira</p>
            </div>
          )}
          <button
            onClick={() => setCollapsed(!collapsed)}
            className="ml-auto shrink-0 text-gray-400 hover:text-white transition-colors"
          >
            {collapsed ? <Menu size={18} /> : <X size={18} />}
          </button>
        </div>

        {/* Nav */}
        <nav className="flex-1 overflow-y-auto py-4 px-2 space-y-1">
          {/* Dashboard */}
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                isActive
                  ? 'bg-emerald-600 text-white'
                  : 'text-gray-300 hover:bg-gray-800 hover:text-white'
              }`
            }
          >
            <LayoutDashboard size={18} className="shrink-0" />
            {!collapsed && <span>Dashboard</span>}
          </NavLink>

          {/* Groups */}
          {navGroups.map(group => {
            const isGroupActive = location.pathname.startsWith(group.basePath)
            const isOpen = openGroups.includes(group.basePath)

            return (
              <div key={group.basePath}>
                <button
                  onClick={() => toggleGroup(group.basePath)}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                    isGroupActive
                      ? 'text-emerald-400'
                      : 'text-gray-300 hover:bg-gray-800 hover:text-white'
                  }`}
                >
                  <span className="shrink-0">{group.icon}</span>
                  {!collapsed && (
                    <>
                      <span className="flex-1 text-left">{group.label}</span>
                      <ChevronDown
                        size={14}
                        className={`transition-transform ${isOpen ? 'rotate-180' : ''}`}
                      />
                    </>
                  )}
                </button>
                {!collapsed && isOpen && (
                  <div className="ml-4 mt-1 space-y-0.5 border-l border-gray-700 pl-3">
                    {group.children.map(child => (
                      <NavLink
                        key={child.path}
                        to={child.path}
                        className={({ isActive }) =>
                          `flex items-center px-2 py-2 rounded-md text-xs transition-colors ${
                            isActive
                              ? 'bg-emerald-600 text-white font-medium'
                              : 'text-gray-400 hover:bg-gray-800 hover:text-white'
                          }`
                        }
                      >
                        {child.label}
                      </NavLink>
                    ))}
                  </div>
                )}
              </div>
            )
          })}
        </nav>

        {/* Footer */}
        {!collapsed && (
          <div className="px-4 py-3 border-t border-gray-700">
            <p className="text-xs text-gray-500">WJR Consulting · v10.0</p>
          </div>
        )}
      </aside>

      {/* Main content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top bar */}
        <header className="bg-white border-b border-gray-200 px-6 py-3 flex items-center justify-between shrink-0">
          <Breadcrumb />
          <div className="flex items-center gap-3">
            <span className="text-sm text-gray-500">2026</span>
            <div className="w-8 h-8 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center text-sm font-semibold">
              A
            </div>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 overflow-y-auto p-6">
          <Outlet />
        </main>
      </div>
    </div>
  )
}

function Breadcrumb() {
  const location = useLocation()
  const segments = location.pathname.split('/').filter(Boolean)

  const labels: Record<string, string> = {
    lancamentos: 'Lançamentos',
    'contas-receber': 'Contas a Receber',
    'contas-pagar': 'Contas a Pagar',
    cadastros: 'Cadastros',
    clientes: 'Clientes',
    fornecedores: 'Fornecedores',
    'plano-de-contas': 'Plano de Contas',
    relatorios: 'Relatórios',
    dre: 'DRE',
    'fc-mensal': 'Fluxo de Caixa Mensal',
    'fc-diario': 'Fluxo de Caixa Diário',
  }

  if (segments.length === 0) {
    return <span className="text-sm font-semibold text-gray-700">Dashboard</span>
  }

  return (
    <div className="flex items-center gap-1 text-sm text-gray-500">
      {segments.map((seg, i) => (
        <span key={seg} className="flex items-center gap-1">
          {i > 0 && <span>/</span>}
          <span className={i === segments.length - 1 ? 'text-gray-800 font-semibold' : ''}>
            {labels[seg] ?? seg}
          </span>
        </span>
      ))}
    </div>
  )
}
