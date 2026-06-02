export interface FuncionarioCusto {
  id: number;
  nome: string;
  setor: string;
  cargo: string;
  dataAdmissao: string;
  salarioBase: number;
  custoAlimentacaoMensal: number;
  horasExtras: number;
}

export interface OrcamentoSetor {
  setor: string;
  anoMes: string;
  orcamentoAlocado: number;
  custoFixoInfra: number;
  metaFaturamento: number;
}

export interface RegistroRefeicao {
  id: number;
  idFuncionario: number;
  dataConsumo: string;
  tipoRefeicao: string;
  valorRefeicao: number;
  avaliacaoRefeicao: number;
}

export interface ClienteFeedback {
  idCompra: number;
  idCliente: string;
  nomeCliente: string;
  dataCompra: string;
  valorGasto: number;
  setorAtendimento: string;
  notaFeedback: number;
  comentarioFeedback: string;
}

export interface InteracaoSuporte {
  idChamado: number;
  idCompra: number;
  idFuncionario: number;
  tempoResolucaoMinutos: number;
  statusChamado: string;
  canalAtendimento: string;
}

export const funcionarios: FuncionarioCusto[] = [
  { id: 1, nome: "Carlos Silva", setor: "Operações", cargo: "Analista Jr", dataAdmissao: "2022-01-15", salarioBase: 3500, custoAlimentacaoMensal: 450, horasExtras: 12 },
  { id: 2, nome: "Mariana Costa", setor: "Vendas", cargo: "Gerente", dataAdmissao: "2020-11-03", salarioBase: 8500, custoAlimentacaoMensal: 600, horasExtras: 0 },
  { id: 3, nome: "João Pedro", setor: "TI", cargo: "Desenvolvedor", dataAdmissao: "2023-03-22", salarioBase: 5500, custoAlimentacaoMensal: 450, horasExtras: 8 },
  { id: 4, nome: "Ana Clara", setor: "Atendimento", cargo: "Assistente", dataAdmissao: "2023-08-10", salarioBase: 2500, custoAlimentacaoMensal: 450, horasExtras: 25 },
  { id: 5, nome: "Roberto Alves", setor: "Operações", cargo: "Supervisor", dataAdmissao: "2019-05-18", salarioBase: 6200, custoAlimentacaoMensal: 600, horasExtras: 5 },
  { id: 6, nome: "Fernanda Lima", setor: "TI", cargo: "Engenheira de Dados", dataAdmissao: "2021-09-01", salarioBase: 9200, custoAlimentacaoMensal: 600, horasExtras: 10 },
  { id: 7, nome: "Lucas Gomes", setor: "Vendas", cargo: "Vendedor", dataAdmissao: "2024-01-10", salarioBase: 3000, custoAlimentacaoMensal: 450, horasExtras: 15 },
  { id: 8, nome: "Beatriz Santos", setor: "RH", cargo: "Analista Pleno", dataAdmissao: "2022-07-14", salarioBase: 4800, custoAlimentacaoMensal: 450, horasExtras: 0 },
  { id: 9, nome: "Marcos Dias", setor: "Atendimento", cargo: "Assistente", dataAdmissao: "2023-11-20", salarioBase: 2500, custoAlimentacaoMensal: 450, horasExtras: 18 },
  { id: 10, nome: "Juliana Rocha", setor: "Operações", cargo: "Analista Pleno", dataAdmissao: "2021-02-28", salarioBase: 4500, custoAlimentacaoMensal: 450, horasExtras: 4 },
  { id: 11, nome: "Rafael Souza", setor: "Diretoria", cargo: "Diretor", dataAdmissao: "2018-10-15", salarioBase: 15000, custoAlimentacaoMensal: 800, horasExtras: 0 },
  { id: 12, nome: "Camila Ribeiro", setor: "TI", cargo: "Suporte", dataAdmissao: "2024-02-05", salarioBase: 3200, custoAlimentacaoMensal: 450, horasExtras: 22 },
  { id: 13, nome: "Diego Martins", setor: "Vendas", cargo: "Vendedor", dataAdmissao: "2023-05-12", salarioBase: 3000, custoAlimentacaoMensal: 450, horasExtras: 10 },
  { id: 14, nome: "Aline Mendes", setor: "Atendimento", cargo: "Supervisora", dataAdmissao: "2020-04-08", salarioBase: 5500, custoAlimentacaoMensal: 600, horasExtras: 8 },
  { id: 15, nome: "Bruno Nunes", setor: "Operações", cargo: "Assistente", dataAdmissao: "2024-03-01", salarioBase: 2200, custoAlimentacaoMensal: 450, horasExtras: 30 }
];

export const orcamentos: OrcamentoSetor[] = [
  { setor: "TI", anoMes: "2024-04", orcamentoAlocado: 80000, custoFixoInfra: 15000, metaFaturamento: 0 },
  { setor: "Vendas", anoMes: "2024-04", orcamentoAlocado: 50000, custoFixoInfra: 7000, metaFaturamento: 200000 },
  { setor: "Operações", anoMes: "2024-04", orcamentoAlocado: 95000, custoFixoInfra: 25000, metaFaturamento: 0 },
  { setor: "Atendimento", anoMes: "2024-04", orcamentoAlocado: 35000, custoFixoInfra: 4500, metaFaturamento: 0 },
  { setor: "RH", anoMes: "2024-04", orcamentoAlocado: 25000, custoFixoInfra: 3000, metaFaturamento: 0 },
  { setor: "Diretoria", anoMes: "2024-04", orcamentoAlocado: 120000, custoFixoInfra: 10000, metaFaturamento: 0 }
];

export const refeicoes: RegistroRefeicao[] = [
  { id: 1, idFuncionario: 1, dataConsumo: "2024-04-01", tipoRefeicao: "Almoço", valorRefeicao: 22.50, avaliacaoRefeicao: 4 },
  { id: 2, idFuncionario: 3, dataConsumo: "2024-04-01", tipoRefeicao: "Almoço", valorRefeicao: 22.50, avaliacaoRefeicao: 5 },
  { id: 3, idFuncionario: 4, dataConsumo: "2024-04-01", tipoRefeicao: "Almoço", valorRefeicao: 22.50, avaliacaoRefeicao: 3 },
  { id: 4, idFuncionario: 5, dataConsumo: "2024-04-01", tipoRefeicao: "Almoço", valorRefeicao: 30.00, avaliacaoRefeicao: 2 },
  { id: 5, idFuncionario: 1, dataConsumo: "2024-04-02", tipoRefeicao: "Almoço", valorRefeicao: 22.50, avaliacaoRefeicao: 4 },
  { id: 6, idFuncionario: 2, dataConsumo: "2024-04-02", tipoRefeicao: "Almoço", valorRefeicao: 30.00, avaliacaoRefeicao: 5 },
  { id: 7, idFuncionario: 7, dataConsumo: "2024-04-02", tipoRefeicao: "Almoço", valorRefeicao: 22.50, avaliacaoRefeicao: 4 },
  { id: 8, idFuncionario: 9, dataConsumo: "2024-04-02", tipoRefeicao: "Almoço", valorRefeicao: 22.50, avaliacaoRefeicao: 1 },
  { id: 9, idFuncionario: 12, dataConsumo: "2024-04-02", tipoRefeicao: "Almoço", valorRefeicao: 22.50, avaliacaoRefeicao: 3 },
  { id: 10, idFuncionario: 15, dataConsumo: "2024-04-02", tipoRefeicao: "Almoço", valorRefeicao: 22.50, avaliacaoRefeicao: 4 },
  { id: 11, idFuncionario: 3, dataConsumo: "2024-04-02", tipoRefeicao: "Jantar", valorRefeicao: 25.00, avaliacaoRefeicao: 4 },
  { id: 12, idFuncionario: 6, dataConsumo: "2024-04-02", tipoRefeicao: "Almoço", valorRefeicao: 30.00, avaliacaoRefeicao: 5 }
];

export const feedbacks: ClienteFeedback[] = [
  { idCompra: 101, idCliente: "C001", nomeCliente: "Empresa Alpha", dataCompra: "2024-04-01", valorGasto: 1540.50, setorAtendimento: "Vendas", notaFeedback: 5, comentarioFeedback: "Atendimento excelente e rápido." },
  { idCompra: 102, idCliente: "C002", nomeCliente: "Beto Tech", dataCompra: "2024-04-02", valorGasto: 320.00, setorAtendimento: "Atendimento", notaFeedback: 2, comentarioFeedback: "Demora na resolução do problema de faturamento." },
  { idCompra: 103, idCliente: "C003", nomeCliente: "Mercado XYZ", dataCompra: "2024-04-02", valorGasto: 8900.00, setorAtendimento: "Vendas", notaFeedback: 4, comentarioFeedback: "Bom produto mas entrega atrasou um dia." },
  { idCompra: 104, idCliente: "C004", nomeCliente: "Livraria Sol", dataCompra: "2024-04-03", valorGasto: 450.75, setorAtendimento: "Suporte", notaFeedback: 5, comentarioFeedback: "Problema resolvido na hora pelo time de TI." },
  { idCompra: 105, idCliente: "C001", nomeCliente: "Empresa Alpha", dataCompra: "2024-04-05", valorGasto: 2100.00, setorAtendimento: "Vendas", notaFeedback: 5, comentarioFeedback: "Nova compra realizada com sucesso." },
  { idCompra: 106, idCliente: "C005", nomeCliente: "Consultoria Beta", dataCompra: "2024-04-06", valorGasto: 650.00, setorAtendimento: "Atendimento", notaFeedback: 3, comentarioFeedback: "Atendimento mediano atendente parecia confuso." },
  { idCompra: 107, idCliente: "C006", nomeCliente: "Loja da Esquina", dataCompra: "2024-04-07", valorGasto: 120.00, setorAtendimento: "Vendas", notaFeedback: 1, comentarioFeedback: "Produto veio com defeito e ninguém me retorna." },
  { idCompra: 108, idCliente: "C002", nomeCliente: "Beto Tech", dataCompra: "2024-04-08", valorGasto: 800.00, setorAtendimento: "Suporte", notaFeedback: 4, comentarioFeedback: "Melhorou bastante em relação ao último chamado." },
  { idCompra: 109, idCliente: "C007", nomeCliente: "Construtora Alfa", dataCompra: "2024-04-09", valorGasto: 12500.00, setorAtendimento: "Vendas", notaFeedback: 5, comentarioFeedback: "Parceria sólida." },
  { idCompra: 110, idCliente: "C003", nomeCliente: "Mercado XYZ", dataCompra: "2024-04-10", valorGasto: 430.00, setorAtendimento: "Atendimento", notaFeedback: 2, comentarioFeedback: "Fiquei 40 minutos na linha esperando." },
  { idCompra: 111, idCliente: "C008", nomeCliente: "Startup Inova", dataCompra: "2024-04-10", valorGasto: 3400.00, setorAtendimento: "Suporte", notaFeedback: 5, comentarioFeedback: "Integração de sistema perfeita." },
  { idCompra: 112, idCliente: "C009", nomeCliente: "Clínica Saúde", dataCompra: "2024-04-11", valorGasto: 950.25, setorAtendimento: "Vendas", notaFeedback: 4, comentarioFeedback: "Preço um pouco alto mas a qualidade compensa." },
  { idCompra: 113, idCliente: "C004", nomeCliente: "Livraria Sol", dataCompra: "2024-04-12", valorGasto: 200.00, setorAtendimento: "Atendimento", notaFeedback: 5, comentarioFeedback: "Sempre muito bem atendido." },
  { idCompra: 114, idCliente: "C010", nomeCliente: "Escola Futuro", dataCompra: "2024-04-13", valorGasto: 5600.00, setorAtendimento: "Vendas", notaFeedback: 3, comentarioFeedback: "Faltou clareza no contrato de implantação." },
  { idCompra: 115, idCliente: "C001", nomeCliente: "Empresa Alpha", dataCompra: "2024-04-15", valorGasto: 800.00, setorAtendimento: "Suporte", notaFeedback: 5, comentarioFeedback: "Sistema está rodando liso agora." }
];

export const suporte: InteracaoSuporte[] = [
  { idChamado: 501, idCompra: 102, idFuncionario: 4, tempoResolucaoMinutos: 45, statusChamado: "Resolvido", canalAtendimento: "Chat" },
  { idChamado: 502, idCompra: 104, idFuncionario: 12, tempoResolucaoMinutos: 15, statusChamado: "Resolvido", canalAtendimento: "E-mail" },
  { idChamado: 503, idCompra: 106, idFuncionario: 9, tempoResolucaoMinutos: 120, statusChamado: "Resolvido", canalAtendimento: "Telefone" },
  { idChamado: 504, idCompra: 108, idFuncionario: 12, tempoResolucaoMinutos: 30, statusChamado: "Resolvido", canalAtendimento: "Chat" },
  { idChamado: 505, idCompra: 110, idFuncionario: 4, tempoResolucaoMinutos: 60, statusChamado: "Resolvido", canalAtendimento: "Telefone" },
  { idChamado: 506, idCompra: 111, idFuncionario: 12, tempoResolucaoMinutos: 25, statusChamado: "Resolvido", canalAtendimento: "Chat" },
  { idChamado: 507, idCompra: 113, idFuncionario: 9, tempoResolucaoMinutos: 10, statusChamado: "Resolvido", canalAtendimento: "Chat" },
  { idChamado: 508, idCompra: 115, idFuncionario: 12, tempoResolucaoMinutos: 40, statusChamado: "Resolvido", canalAtendimento: "E-mail" }
];
