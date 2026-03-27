export const contasReceberMock = [
  { id: 1, dataDocto: '2026-01-05', documento: 'Crédito', planoConta: 'Receita com Serviços', conta: 'Plano Ouro', cliente: 'Marilda Inês Fillus Rosendo', descricao: 'Mensalidade Plano Ouro - Jan/26', banco: 'Assus', valor: 480.0, parcelas: '1 de 1', vencimento: '2026-01-10', recebimento: '2026-01-10', status: 'RECEBIDO', statusRecebto: 'EM DIA' },
  { id: 2, dataDocto: '2026-01-05', documento: 'Crédito', planoConta: 'Receita com Serviços', conta: 'Plano Diamante', cliente: 'Alessandra Silveira Bastos', descricao: 'Mensalidade Plano Diamante - Jan/26', banco: 'Assus', valor: 890.0, parcelas: '1 de 1', vencimento: '2026-01-10', recebimento: '2026-01-08', status: 'RECEBIDO', statusRecebto: 'ADIANTADO' },
  { id: 3, dataDocto: '2026-01-10', documento: 'Pix', planoConta: 'Receita com Serviços', conta: 'Plano Prata', cliente: 'Carlos Eduardo Santos', descricao: 'Mensalidade Plano Prata - Jan/26', banco: 'Nubank', valor: 290.0, parcelas: '1 de 1', vencimento: '2026-01-15', recebimento: null, status: 'EM ABERTO', statusRecebto: 'EM DIA' },
  { id: 4, dataDocto: '2026-02-05', documento: 'Crédito', planoConta: 'Receita com Serviços', conta: 'Plano Ouro', cliente: 'Marilda Inês Fillus Rosendo', descricao: 'Mensalidade Plano Ouro - Fev/26', banco: 'Assus', valor: 480.0, parcelas: '1 de 1', vencimento: '2026-02-10', recebimento: '2026-02-10', status: 'RECEBIDO', statusRecebto: 'EM DIA' },
  { id: 5, dataDocto: '2026-02-05', documento: 'Crédito', planoConta: 'Receita com Serviços', conta: 'Plano Diamante', cliente: 'Alessandra Silveira Bastos', descricao: 'Mensalidade Plano Diamante - Fev/26', banco: 'Assus', valor: 890.0, parcelas: '1 de 1', vencimento: '2026-02-10', recebimento: '2026-02-12', status: 'RECEBIDO', statusRecebto: 'ATRASADO' },
  { id: 6, dataDocto: '2026-03-05', documento: 'Crédito', planoConta: 'Receita com Serviços', conta: 'Plano Ouro', cliente: 'Marilda Inês Fillus Rosendo', descricao: 'Mensalidade Plano Ouro - Mar/26', banco: 'Assus', valor: 480.0, parcelas: '1 de 1', vencimento: '2026-03-10', recebimento: null, status: 'EM ABERTO', statusRecebto: 'EM DIA' },
  { id: 7, dataDocto: '2026-03-01', documento: 'Pix', planoConta: 'Receita com Produtos', conta: 'Produto 1', cliente: 'Roberto Alves Pereira', descricao: 'Venda de produto - Kit harmonização', banco: 'Nubank', valor: 350.0, parcelas: '1 de 1', vencimento: '2026-03-01', recebimento: '2026-03-01', status: 'RECEBIDO', statusRecebto: 'EM DIA' },
  { id: 8, dataDocto: '2026-03-15', documento: 'Boleto', planoConta: 'Receita com Serviços', conta: 'Plano Prata', cliente: 'Ana Paula Moreira', descricao: 'Mensalidade Plano Prata - Mar/26', banco: 'Itaú', valor: 290.0, parcelas: '1 de 1', vencimento: '2026-03-20', recebimento: null, status: 'EM ABERTO', statusRecebto: 'EM DIA' },
]

export const contasPagarMock = [
  { id: 1, dataDocto: '2026-01-01', documento: 'Pix', planoConta: 'Despesas com Ocupação', conta: 'Aluguel', fornecedor: 'Marcio Ballera', descricao: 'Aluguel Janeiro/26', banco: 'Itaú', valor: 3000.0, parcelas: '1 de 1', vencimento: '2026-01-05', pagamento: '2026-01-05', status: 'PAGO', statusPagto: 'EM DIA' },
  { id: 2, dataDocto: '2026-01-10', documento: 'Boleto', planoConta: 'Despesas com Serviços', conta: 'Marketing', fornecedor: 'Criativo Company', descricao: 'Social Media - Janeiro/26', banco: 'Itaú', valor: 1450.0, parcelas: '1 de 1', vencimento: '2026-01-15', pagamento: '2026-01-15', status: 'PAGO', statusPagto: 'EM DIA' },
  { id: 3, dataDocto: '2026-01-01', documento: 'Débito', planoConta: 'Despesas com Ocupação', conta: 'Energia Elétrica', fornecedor: 'Copel', descricao: 'Conta de energia - Jan/26', banco: 'Itaú', valor: 420.0, parcelas: '1 de 1', vencimento: '2026-01-20', pagamento: '2026-01-20', status: 'PAGO', statusPagto: 'EM DIA' },
  { id: 4, dataDocto: '2026-02-01', documento: 'Pix', planoConta: 'Despesas com Ocupação', conta: 'Aluguel', fornecedor: 'Marcio Ballera', descricao: 'Aluguel Fevereiro/26', banco: 'Itaú', valor: 3000.0, parcelas: '1 de 1', vencimento: '2026-02-05', pagamento: '2026-02-05', status: 'PAGO', statusPagto: 'EM DIA' },
  { id: 5, dataDocto: '2026-02-10', documento: 'Boleto', planoConta: 'Despesas com Serviços', conta: 'Marketing', fornecedor: 'Criativo Company', descricao: 'Social Media - Fevereiro/26', banco: 'Itaú', valor: 1450.0, parcelas: '1 de 1', vencimento: '2026-02-15', pagamento: '2026-02-18', status: 'PAGO', statusPagto: 'ATRASADO' },
  { id: 6, dataDocto: '2026-03-01', documento: 'Pix', planoConta: 'Despesas com Ocupação', conta: 'Aluguel', fornecedor: 'Marcio Ballera', descricao: 'Aluguel Março/26', banco: 'Itaú', valor: 3000.0, parcelas: '1 de 1', vencimento: '2026-03-05', pagamento: null, status: 'EM ABERTO', statusPagto: 'EM DIA' },
  { id: 7, dataDocto: '2026-03-01', documento: 'Boleto', planoConta: 'Despesas com Ocupação', conta: 'Água', fornecedor: 'Sanepar', descricao: 'Conta de água - Mar/26', banco: 'Itaú', valor: 180.0, parcelas: '1 de 1', vencimento: '2026-03-15', pagamento: null, status: 'EM ABERTO', statusPagto: 'EM DIA' },
]

export const clientesMock = [
  { codigo: '0001', nome: 'Marilda Inês Fillus Rosendo', cidade: 'Curitiba', uf: 'PR', telefone: '(41) 98765-4321', email: 'marilda@email.com', tipo: 'Pessoa Física', cpfCnpj: '123.456.789-00' },
  { codigo: '0002', nome: 'Alessandra Silveira Bastos', cidade: 'Curitiba', uf: 'PR', telefone: '(41) 91234-5678', email: 'alessandra@email.com', tipo: 'Pessoa Física', cpfCnpj: '987.654.321-00' },
  { codigo: '0003', nome: 'Carlos Eduardo Santos', cidade: 'São José dos Pinhais', uf: 'PR', telefone: '(41) 99876-5432', email: 'carlos@email.com', tipo: 'Pessoa Física', cpfCnpj: '456.789.123-00' },
  { codigo: '0004', nome: 'Ana Paula Moreira', cidade: 'Curitiba', uf: 'PR', telefone: '(41) 97654-3210', email: 'ana@email.com', tipo: 'Pessoa Física', cpfCnpj: '321.654.987-00' },
  { codigo: '0005', nome: 'Roberto Alves Pereira', cidade: 'Pinhais', uf: 'PR', telefone: '(41) 98881-1234', email: 'roberto@email.com', tipo: 'Pessoa Física', cpfCnpj: '654.321.098-00' },
]

export const fornecedoresMock = [
  { codigo: '0001', nome: 'Marcio Ballera', cidade: 'Curitiba', uf: 'PR', telefone: '(41) 98000-0001', email: 'marcio@email.com', tipo: 'Pessoa Física', cpfCnpj: '111.222.333-44' },
  { codigo: '0002', nome: 'Criativo Company', cidade: 'Curitiba', uf: 'PR', telefone: '(41) 3222-5555', email: 'contato@criativo.com.br', tipo: 'Pessoa Jurídica', cpfCnpj: '12.345.678/0001-90' },
  { codigo: '0003', nome: 'Copel', cidade: 'Curitiba', uf: 'PR', telefone: '0800 722 2196', email: 'copel@copel.com', tipo: 'Pessoa Jurídica', cpfCnpj: '76.483.006/0001-06' },
  { codigo: '0004', nome: 'Sanepar', cidade: 'Curitiba', uf: 'PR', telefone: '0800 200 0115', email: 'sanepar@sanepar.com.br', tipo: 'Pessoa Jurídica', cpfCnpj: '76.484.013/0001-45' },
  { codigo: '0005', nome: 'Vivo', cidade: 'São Paulo', uf: 'SP', telefone: '1058', email: 'vivo@vivo.com.br', tipo: 'Pessoa Jurídica', cpfCnpj: '02.558.157/0001-62' },
]

export const dreData = {
  meses: ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez'],
  receitaProdutos:    [350, 420, 700, 500, 600, 580, 620, 680, 700, 720, 800, 950],
  receitaServicos:    [5200, 5400, 5600, 5600, 5800, 5800, 6000, 6200, 6400, 6600, 6800, 7200],
  outrasReceitas:     [0, 0, 100, 200, 0, 0, 150, 0, 0, 300, 0, 500],
  custosVariaveis:    [800, 850, 900, 880, 920, 940, 960, 980, 1000, 1020, 1050, 1200],
  despOcupacao:       [3420, 3420, 3420, 3420, 3420, 3420, 3420, 3420, 3420, 3420, 3420, 3420],
  despServicos:       [1450, 1450, 1450, 1450, 1500, 1500, 1500, 1500, 1550, 1550, 1550, 1600],
  despPessoal:        [2000, 2000, 2000, 2000, 2000, 2200, 2200, 2200, 2200, 2200, 2200, 2200],
  impostos:           [260, 270, 280, 280, 290, 290, 300, 310, 320, 330, 340, 360],
}

export const fcMensalData = {
  meses: ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez'],
  saldoInicial: [8000, 5620, 3470, 3320, 3090, 3360, 2890, 3180, 3150, 3160, 3560, 4600],
  entradas:     [5550, 5820, 6400, 6300, 6400, 6380, 6770, 6880, 7100, 7620, 7600, 8650],
  saidas:       [7930, 7970, 6550, 6530, 6130, 6850, 6480, 6910, 7090, 7220, 6560, 7050],
}
