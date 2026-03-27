import { Routes, Route, Navigate } from 'react-router-dom'
import Layout from './components/Layout'
import Dashboard from './pages/Dashboard'
import ContasReceber from './pages/ContasReceber'
import ContasPagar from './pages/ContasPagar'
import Clientes from './pages/Clientes'
import Fornecedores from './pages/Fornecedores'
import PlanoDeContas from './pages/PlanoDeContas'
import DRE from './pages/DRE'
import FCMensal from './pages/FCMensal'
import FCDiario from './pages/FCDiario'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Dashboard />} />
        <Route path="lancamentos">
          <Route index element={<Navigate to="contas-receber" replace />} />
          <Route path="contas-receber" element={<ContasReceber />} />
          <Route path="contas-pagar" element={<ContasPagar />} />
        </Route>
        <Route path="cadastros">
          <Route index element={<Navigate to="clientes" replace />} />
          <Route path="clientes" element={<Clientes />} />
          <Route path="fornecedores" element={<Fornecedores />} />
          <Route path="plano-de-contas" element={<PlanoDeContas />} />
        </Route>
        <Route path="relatorios">
          <Route index element={<Navigate to="dre" replace />} />
          <Route path="dre" element={<DRE />} />
          <Route path="fc-mensal" element={<FCMensal />} />
          <Route path="fc-diario" element={<FCDiario />} />
        </Route>
      </Route>
    </Routes>
  )
}
