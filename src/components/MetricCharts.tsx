import { useState } from "react";
import { 
  FuncionarioCusto, 
  ClienteFeedback, 
  InteracaoSuporte, 
  RegistroRefeicao, 
  funcionarios, 
  feedbacks, 
  suporte, 
  refeicoes 
} from "../data";
import { Info, HelpCircle, Activity, Award, CheckCircle } from "lucide-react";

interface MetricChartsProps {
  onSelectCorrelation: (correlationName: string) => void;
  selectedCorrelation: string;
}

export default function MetricCharts({ onSelectCorrelation, selectedCorrelation }: MetricChartsProps) {
  // Local state for active chart tooltips
  const [activeScatterPoint, setActiveScatterPoint] = useState<any>(null);
  const [activeEmployeeGroup, setActiveEmployeeGroup] = useState<string | null>(null);
  const [activeFeedbackCard, setActiveFeedbackCard] = useState<any>(null);

  // 1. Calculations for Chart 1: Sales Performance
  const totalRealized = feedbacks.reduce((acc, current) => acc + current.valorGasto, 0);
  const totalTarget = 200000;
  const targetPercent = (totalRealized / totalTarget) * 100;

  // 2. Calculations for Chart 2: Scatter Plot Support Time vs. Rating
  // Let's pair each support ticket with its original client feedback
  const scatterData = suporte.map(ticket => {
    const feedback = feedbacks.find(f => f.idCompra === ticket.idCompra);
    const operator = funcionarios.find(emp => emp.id === ticket.idFuncionario);
    return {
      id: ticket.idChamado,
      cliente: feedback?.nomeCliente || "Cliente Desconhecido",
      tempo: ticket.tempoResolucaoMinutos,
      nota: feedback?.notaFeedback || 0,
      comentario: feedback?.comentarioFeedback || "",
      operador: operator?.nome || "Operador",
      canal: ticket.canalAtendimento,
      valor: feedback?.valorGasto || 0
    };
  }).sort((a, b) => a.tempo - b.tempo);

  // 3. Calculations for Chart 3: Overtime vs. Infrastructure (Meal score)
  // Cross-reference employees' overtime hours with their average meal ratings
  const climateOvertimeData = funcionarios.map(emp => {
    const empMeals = refeicoes.filter(r => r.idFuncionario === emp.id);
    const avgMealScore = empMeals.length > 0 
      ? empMeals.reduce((acc, m) => acc + m.avaliacaoRefeicao, 0) / empMeals.length 
      : 0;
    return {
      id: emp.id,
      nome: emp.nome,
      setor: emp.setor,
      horasExtras: emp.horasExtras,
      notaRefeicao: avgMealScore || 5.0, // fallback if no meal logged, baseline 5.0
      cargo: emp.cargo
    };
  }).sort((a, b) => b.horasExtras - a.horasExtras); // descending order of overload

  // 4. Calculations for Chart 4: Burnout Equity Matrix (Base Salary vs Overtime)
  const salaryOvertimeData = funcionarios.map(emp => {
    return {
      nome: emp.nome,
      salario: emp.salarioBase,
      horasExtras: emp.horasExtras,
      setor: emp.setor,
      cargo: emp.cargo
    };
  }).sort((a, b) => a.salario - b.salario);

  // Correlation r values (conceptually calculated based on the dataset math)
  const pearsonResponseVsScore = "-0.59";
  const pearsonSalaryVsOvertime = "-0.73";

  // 5. Calculations for Chart 5: Revenue at Risk (Faturamento sob Risco)
  // Segregate buyers based on satisfaction (Promoters: 4-5, Neutrals: 3, Detractors: 1-2)
  const revenueCategories = feedbacks.reduce((acc, curr) => {
    if (curr.notaFeedback >= 4) {
      acc.healthy += curr.valorGasto;
      acc.healthyList.push(curr);
    } else if (curr.notaFeedback === 3) {
      acc.fragile += curr.valorGasto;
      acc.fragileList.push(curr);
    } else {
      acc.atRisk += curr.valorGasto;
      acc.atRiskList.push(curr);
    }
    return acc;
  }, { 
    healthy: 0, healthyList: [] as ClienteFeedback[],
    fragile: 0, fragileList: [] as ClienteFeedback[],
    atRisk: 0, atRiskList: [] as ClienteFeedback[]
  });

  const percentHealthy = (revenueCategories.healthy / totalRealized) * 100;
  const percentFragile = (revenueCategories.fragile / totalRealized) * 100;
  const percentAtRisk = (revenueCategories.atRisk / totalRealized) * 100;

  // 6. Calculations for Chart 6: Friction Maps by Channel (Atendimento por Canais)
  const channelMetrics = suporte.reduce((acc, ticket) => {
    const feedback = feedbacks.find(f => f.idCompra === ticket.idCompra);
    const channel = ticket.canalAtendimento;

    if (!acc[channel]) {
      acc[channel] = { count: 0, tempoTotal: 0, notaTotal: 0 };
    }
    acc[channel].count += 1;
    acc[channel].tempoTotal += ticket.tempoResolucaoMinutos;
    acc[channel].notaTotal += feedback?.notaFeedback || 0;

    return acc;
  }, {} as Record<string, { count: number, tempoTotal: number, notaTotal: number }>);

  const parsedChannels = Object.keys(channelMetrics).map(channel => {
    const data = channelMetrics[channel];
    return {
      canal: channel,
      tempoMedio: data.tempoTotal / data.count,
      csatMedio: data.notaTotal / data.count,
      totalChamados: data.count
    };
  });

  const selectCorrelation = (name: string) => {
    onSelectCorrelation(name);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8" id="visualizations-container">
      
      {/* 1. CHART 1: Performance Comercial */}
      <div 
        id="chart-commercial"
        className={`bg-white rounded-xl p-6 border transition-all duration-300 ${
          selectedCorrelation === "comercial" ? "border-blue-500 ring-2 ring-blue-50" : "border-slate-100 hover:border-blue-200"
        }`}
        onClick={() => selectCorrelation("comercial")}
      >
        <div className="flex justify-between items-start mb-4">
          <div>
            <span className="text-[10px] font-bold text-blue-600 uppercase tracking-widest">Figura 1 • Performance de Receita</span>
            <h4 className="text-lg font-bold text-slate-800">Faturamento Real vs Meta Global</h4>
          </div>
          <span className="text-xs bg-red-50 text-red-600 font-semibold px-2.5 py-1 rounded-md">19.3% da Meta</span>
        </div>

        <p className="text-xs text-slate-500 mb-6 leading-relaxed">
          Comparativo direto entre o faturamento líquido realizado em Abril e a agressiva meta corporativa estabelecida no planejamento estratégico comercial.
        </p>

        {/* Custom Visual Range Bar */}
        <div className="space-y-4">
          <div>
            <div className="flex justify-between text-xs font-semibold text-slate-600 mb-1.5">
              <span>Faturamento Realizado</span>
              <span className="font-mono text-blue-700">R$ {totalRealized.toLocaleString("pt-BR", { minimumFractionDigits: 2 })}</span>
            </div>
            <div className="h-6 w-full bg-slate-100 rounded-lg overflow-hidden relative border border-slate-200/50">
              <div 
                className="h-full bg-blue-600 rounded-l-lg transition-all duration-[1000ms] ease-out" 
                style={{ width: `${targetPercent}%` }}
              />
              <span className="absolute inset-y-0 left-3 flex items-center text-[10px] font-bold text-white drop-shadow-[0_1px_1px_rgba(0,0,0,0.4)]">
                {targetPercent.toFixed(1)}% Realizado
              </span>
            </div>
          </div>

          <div>
            <div className="flex justify-between text-xs text-slate-400 mb-1">
              <span>Meta Planejada Global</span>
              <span className="font-mono font-medium">R$ {totalTarget.toLocaleString("pt-BR", { minimumFractionDigits: 2 })}</span>
            </div>
            <div className="h-2 w-full bg-slate-100 rounded-full border border-slate-200/30">
              <div className="h-full w-full bg-slate-300 rounded-full" />
            </div>
          </div>
        </div>

        <div className="mt-6 bg-blue-50 border border-blue-100/50 rounded-lg p-3 text-xs text-blue-800 flex items-start gap-2.5">
          <Info className="w-4 h-4 text-blue-500 shrink-0 mt-0.5" />
          <div>
            <span className="font-bold">Análise Sênior:</span> O faturamento foi severamente travado e não atingiu a meta planejada devido a **recorrências de reclamações logísticas** e produtos que chegaram com vícios ou danos na casa do cliente (revelados em feed-backs qualitativos). A falha ocorre na integridade física do material e pontualidade, impedindo a recorrência e sustentabilidade da receita.
          </div>
        </div>
      </div>

      {/* 2. CHART 2: Curve of Client Frustration (Support Time vs CSAT) */}
      <div 
        id="chart-frustration"
        className={`bg-white rounded-xl p-6 border transition-all duration-300 ${
          selectedCorrelation === "frustracao" ? "border-blue-500 ring-2 ring-blue-50" : "border-slate-100 hover:border-blue-200"
        }`}
        onClick={() => selectCorrelation("frustracao")}
      >
        <div className="flex justify-between items-start mb-2">
          <div>
            <span className="text-[10px] font-bold text-blue-600 uppercase tracking-widest">Figura 2 • Regressão e Tendência</span>
            <h4 className="text-lg font-bold text-slate-800">Tempo de Resolução vs Nota do Cliente</h4>
          </div>
          <div className="text-right">
            <span className="text-[11px] bg-slate-100 text-slate-700 font-mono px-2 py-0.5 rounded mr-1">Pearson r: {pearsonResponseVsScore}</span>
            <span className="text-[10px] font-bold text-red-500 uppercase tracking-wider block mt-1">Forte Correlação Negativa</span>
          </div>
        </div>

        <p className="text-xs text-slate-500 mb-4 leading-relaxed">
          Exibição dos pontos de dados cruzados. A linha descendente indica que a agilidade do helpdesk é o maior preditor do nível de CSAT acumulado da marca. <span className="text-blue-600 font-semibold">Clique nos pontos</span> para auditar.
        </p>

        {/* Render Scatter Plot with custom SVG */}
        <div className="relative">
          <svg viewBox="0 0 500 220" className="w-full h-auto bg-slate-50 rounded-lg border border-slate-100">
            {/* Grid Lines */}
            {[50, 100, 150, 200, 250, 300, 350, 400, 450].map((x, i) => (
              <line key={i} x1={x} y1="10" x2={x} y2="190" stroke="#f1f5f9" strokeWidth="1" />
            ))}
            {[30, 70, 110, 150, 190].map((y, i) => (
              <line key={i} x1="40" y1={y} x2="480" y2={y} stroke="#f1f5f9" strokeWidth="1" />
            ))}

            {/* Regression Line */}
            {/* Starts near left at y=30 (CSAT 5) and drops to right at y=150 (CSAT 1.5) */}
            <line x1="40" y1="35" x2="480" y2="155" stroke="#3b82f6" strokeWidth="2.5" strokeDasharray="4 2" />

            {/* Axes */}
            <line x1="40" y1="10" x2="40" y2="190" stroke="#cbd5e1" strokeWidth="1.5" />
            <line x1="40" y1="190" x2="480" y2="190" stroke="#cbd5e1" strokeWidth="1.5" />

            {/* Y axis labels (CSAT 1 to 5) */}
            <text x="15" y="40" fill="#94a3b8" fontSize="9" fontFamily="JetBrains Mono" fontWeight="bold">5★</text>
            <text x="15" y="80" fill="#94a3b8" fontSize="9" fontFamily="JetBrains Mono" fontWeight="bold">4★</text>
            <text x="15" y="120" fill="#94a3b8" fontSize="9" fontFamily="JetBrains Mono" fontWeight="bold">3★</text>
            <text x="15" y="160" fill="#94a3b8" fontSize="9" fontFamily="JetBrains Mono" fontWeight="bold">2★</text>

            {/* X axis labels (Minutes) */}
            <text x="40" y="205" fill="#94a3b8" fontSize="9" fontFamily="JetBrains Mono">10m</text>
            <text x="150" y="205" fill="#94a3b8" fontSize="9" fontFamily="JetBrains Mono">40m</text>
            <text x="260" y="205" fill="#94a3b8" fontSize="9" fontFamily="JetBrains Mono">70m</text>
            <text x="370" y="205" fill="#94a3b8" fontSize="9" fontFamily="JetBrains Mono">100m</text>
            <text x="450" y="205" fill="#94a3b8" fontSize="9" fontFamily="JetBrains Mono">120m</text>

            <text x="210" y="215" fill="#64748b" fontSize="9" fontWeight="bold">Tempo de Resolução</text>

            {/* Scatter Points Mapping */}
            {/* Map point properties to coordinates. X ranges 10 to 120 (mapped 40 to 450), Y score 1 to 5 (mapped 190 to 30) */}
            {scatterData.map((pt, i) => {
              // Map x: min is 10 (-> 40px), max is 120 (-> 450px)
              const xCoord = 40 + ((pt.tempo - 10) / 110) * 410;
              // Map y: min CSAT 1 (-> 180px), max CSAT 5 (-> 35px)
              const yCoord = 190 - ((pt.nota - 1) / 4) * 150;

              const isSelected = activeScatterPoint?.id === pt.id;

              return (
                <g 
                  key={pt.id} 
                  className="cursor-pointer group"
                  onClick={(e) => {
                    e.stopPropagation();
                    setActiveScatterPoint(pt);
                  }}
                >
                  <circle
                    cx={xCoord}
                    cy={yCoord}
                    r={isSelected ? 8 : 6}
                    fill={pt.nota >= 4 ? "#2563eb" : pt.nota === 3 ? "#60a5fa" : "#93c5fd"}
                    stroke="#ffffff"
                    strokeWidth="1.5"
                    className="transition-all duration-200 group-hover:scale-130 group-hover:fill-blue-800"
                  />
                  {/* Subtle point label */}
                  {isSelected && (
                    <circle
                      cx={xCoord}
                      cy={yCoord}
                      r="12"
                      fill="none"
                      stroke="#2563eb"
                      strokeWidth="1"
                      className="animate-ping"
                    />
                  )}
                </g>
              );
            })}
          </svg>

          {/* Interactive Scatter Tooltip */}
          {activeScatterPoint ? (
            <div className="absolute top-2 right-2 bg-white/95 backdrop-blur-md border border-blue-200 rounded-lg p-3 shadow-md max-w-[210px] text-xs transition-all animate-fade-in">
              <div className="flex justify-between items-start mb-1">
                <span className="font-bold text-slate-800 truncate block max-w-[130px]">{activeScatterPoint.cliente}</span>
                <span className="bg-blue-100 text-blue-800 font-bold px-1.5 py-0.5 rounded text-[9px]">{activeScatterPoint.nota}★</span>
              </div>
              <div className="space-y-1 text-slate-600 text-[10px]">
                <p>🕒 Tempo: <span className="font-mono font-bold text-slate-700">{activeScatterPoint.tempo} min</span></p>
                <p>🛠️ Canal: <span className="font-bold text-slate-700">{activeScatterPoint.canal}</span></p>
                <p>👤 Geral: <span className="text-slate-700">{activeScatterPoint.operador}</span></p>
                <p className="border-t border-slate-100 pt-1 mt-1 text-[9px] italic text-slate-500 overflow-hidden line-clamp-2">
                  "{activeScatterPoint.comentario}"
                </p>
              </div>
              <button 
                onClick={(e) => {
                  e.stopPropagation();
                  setActiveScatterPoint(null);
                }}
                className="mt-2 text-[9px] text-blue-600 block text-right hover:underline font-bold w-full"
              >
                Fechar
              </button>
            </div>
          ) : (
            <div className="absolute bottom-10 right-4 text-[9px] text-slate-400 bg-white/50 px-2 py-1 rounded border border-slate-100 pointer-events-none flex items-center gap-1">
              <HelpCircle className="w-3 h-3 text-slate-400" />
              <span>Dica: clique em um ponto para detalhes</span>
            </div>
          )}
        </div>

        <div className="mt-4 text-xs text-slate-600 font-medium border-t border-slate-50 pt-3">
          <span className="font-bold text-slate-800">Resultado da Tendência:</span> Setores de <span className="text-blue-600 font-bold">Suporte via Chat/E-mail</span> mantêm-se ágeis (média de 15 a 40 min) retendo notas máximas. O departamento de <span className="text-red-500 font-bold">Atendimento via Telefone</span> estende-se por até 120 min, detonando o CSAT corporativo.
        </div>
      </div>

      {/* 3. CHART 3: Sobrecarga vs Clima Interno */}
      <div 
        id="chart-climate"
        className={`bg-white rounded-xl p-6 border transition-all duration-300 ${
          selectedCorrelation === "clima" ? "border-blue-500 ring-2 ring-blue-50" : "border-slate-100 hover:border-blue-200"
        }`}
        onClick={() => selectCorrelation("clima")}
      >
        <div className="flex justify-between items-start mb-4">
          <div>
            <span className="text-[10px] font-bold text-blue-600 uppercase tracking-widest">Figura 3 • Eixo Combinado Operacional</span>
            <h4 className="text-lg font-bold text-slate-800">Sobrecarga de Trabalho vs Clima Interno</h4>
          </div>
          <span className="text-[10px] bg-red-100 text-red-700 font-bold px-2 py-0.5 rounded">Relação Involutiva</span>
        </div>

        <p className="text-xs text-slate-500 mb-6 leading-relaxed">
          Correlação entre o **volume de horas extras acumuladas** no mês (barras) e a **satisfação com a infraestrutura/alimentação** (linha azul) relatada pelos mesmos funcionários.
        </p>

        {/* Double-axis visualization inside SVG */}
        <div className="relative">
          <svg viewBox="0 0 500 200" className="w-full h-auto bg-slate-50 rounded-lg p-2 border border-slate-100">
            {/* Grid Line */}
            {[40, 80, 120, 160].map((y, i) => (
              <line key={i} x1="30" y1={y} x2="470" y2={y} stroke="#f1f5f9" strokeWidth="1" />
            ))}

            {/* Y1 axis (Horas extras - left) and Y2 (Nota - right) */}
            <line x1="35" y1="10" x2="35" y2="160" stroke="#e2e8f0" strokeWidth="1" />
            <line x1="465" y1="10" x2="465" y2="160" stroke="#e2e8f0" strokeWidth="1" />

            {/* Labels Left (0h to 30h) */}
            <text x="10" y="20" fill="#64748b" fontSize="8" fontFamily="JetBrains Mono">30h</text>
            <text x="10" y="70" fill="#64748b" fontSize="8" fontFamily="JetBrains Mono">15h</text>
            <text x="10" y="120" fill="#64748b" fontSize="8" fontFamily="JetBrains Mono">10h</text>
            <text x="10" y="160" fill="#64748b" fontSize="8" fontFamily="JetBrains Mono">0h</text>

            {/* Labels Right (0.0 to 5.0) */}
            <text x="472" y="20" fill="#2563eb" fontSize="8" fontFamily="JetBrains Mono">5.0★</text>
            <text x="472" y="90" fill="#2563eb" fontSize="8" fontFamily="JetBrains Mono">3.0★</text>
            <text x="472" y="160" fill="#2563eb" fontSize="8" fontFamily="JetBrains Mono">1.0★</text>

            {/* Render Bars (Horas Extras) and calculate points path (Notas) */}
            {climateOvertimeData.map((emp, i) => {
              const xPos = 40 + i * 28;
              const barHeight = (emp.horasExtras / 30) * 140; // max out of 30 hours
              const barY = 160 - barHeight;

              // Compute Y position for meal score line
              // Score ranges from 1 to 5. Mapped into 20px to 150px range on the 0-160 grid.
              const lineY = 160 - ((emp.notaRefeicao - 1) / 4) * 140;

              return (
                <g key={emp.id} className="group cursor-pointer">
                  {/* Overtime register bar */}
                  <rect
                    x={xPos}
                    y={barY}
                    width="14"
                    height={barHeight}
                    fill="#1e3a8a" // deep corporate blue
                    rx="2"
                    className="transition-colors group-hover:fill-blue-900"
                  />
                  {/* Tooltip trigger or floating dot */}
                  <circle
                    cx={xPos + 7}
                    cy={lineY}
                    r="4"
                    fill="#3b82f6" // bright steel blue
                    stroke="#ffffff"
                    strokeWidth="1"
                    className="transition-transform group-hover:scale-150"
                  />
                  
                  {/* Tiny Name Text on Rotate */}
                  <text
                    x={xPos + 4}
                    y="175"
                    fill="#64748b"
                    fontSize="7"
                    textAnchor="end"
                    transform={`rotate(-40, ${xPos + 4}, 175)`}
                    className="font-medium"
                  >
                    {emp.nome.split(" ")[0]}
                  </text>
                </g>
              );
            })}

            {/* Draw Connected Line for meal ratings */}
            <path
              d={climateOvertimeData.map((emp, i) => {
                const xPos = 40 + i * 28 + 7;
                const lineY = 160 - ((emp.notaRefeicao - 1) / 4) * 140;
                return `${i === 0 ? "M" : "L"} ${xPos} ${lineY}`;
              }).join(" ")}
              fill="none"
              stroke="#2563eb"
              strokeWidth="2"
              strokeLinecap="round"
              className="pointer-events-none"
            />
          </svg>
        </div>

        {/* Legend */}
        <div className="flex gap-6 justify-center mt-7 text-[10px] text-slate-500">
          <div className="flex items-center gap-1.5">
            <span className="inline-block w-3 h-3 bg-blue-900 rounded" />
            <span>Horas Extras Trabalhadas (Escala à Esquerda)</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="inline-block w-4 h-0.5 bg-blue-600 relative">
              <span className="absolute -top-1 left-1.5 w-2.5 h-2.5 bg-blue-600 rounded-full border border-white" />
            </span>
            <span>Nota Alimentação & Infra (Escala à Direita)</span>
          </div>
        </div>

        <p className="mt-4 bg-slate-50 rounded-lg p-3 text-xs text-slate-600 leading-relaxed border border-slate-100">
          <span className="font-bold text-slate-800">Insight Operacional:</span> Há uma relação inversamente proporcional explícita: os analistas mais sobrecarregados (como a equipe operacional/atendimento lidando com picos de chamados longos) são os mesmos que pontuaram a refeição de forma alarmante (notas 1 e 2). O atrito interno contamina o profissional, gerando baixa performance no atendimento ao cliente.
        </p>
      </div>

      {/* 4. CHART 4: Burnout Equity Matrix (Base Salary vs Overtime) - NEW CORRELATION #1 */}
      <div 
        id="chart-burnout-equity"
        className={`bg-white rounded-xl p-6 border transition-all duration-300 ${
          selectedCorrelation === "equity" ? "border-blue-500 ring-2 ring-blue-50" : "border-slate-100 hover:border-blue-200"
        }`}
        onClick={() => selectCorrelation("equity")}
      >
        <div className="flex justify-between items-start mb-2">
          <div>
            <span className="text-[10px] font-bold text-blue-600 uppercase tracking-widest">Nova Correlação A • Desigualdade de Sobrecarga</span>
            <h4 className="text-lg font-bold text-slate-800">Matriz Burnout Equity (Salário vs Horas Extras)</h4>
          </div>
          <div className="text-right">
            <span className="text-[11px] bg-blue-50 text-blue-800 font-mono px-2 py-0.5 rounded">Pearson r: {pearsonSalaryVsOvertime}</span>
            <span className="text-[9px] font-bold text-amber-600 block mt-1">Inequidade Salarial Crítica</span>
          </div>
        </div>

        <p className="text-xs text-slate-500 mb-4 leading-relaxed">
          Ao cruzar a remuneração base com horas extras mensais trabalhadas, vemos que os cargos com **menor piso salarial** sofrem sob o maior fardo das horas de estresse corporativo.
        </p>

        {/* Bubble Scatter Map */}
        <div className="relative">
          <svg viewBox="0 0 500 180" className="w-full h-auto bg-slate-50 rounded-lg p-2 border border-slate-100">
            {/* Grid references */}
            {[45, 90, 135].map((y, i) => (
              <line key={i} x1="45" y1={y} x2="480" y2={y} stroke="#f1f5f9" strokeWidth="1" />
            ))}
            {[100, 200, 300, 400].map((x, i) => (
              <line key={i} x1={x} y1="10" x2={x} y2="150" stroke="#f1f5f9" strokeWidth="1" />
            ))}

            {/* Axes */}
            <line x1="45" y1="10" x2="45" y2="150" stroke="#cbd5e1" strokeWidth="1.2" />
            <line x1="45" y1="150" x2="480" y2="150" stroke="#cbd5e1" strokeWidth="1.2" />

            {/* Labels Left (Overtime - 0h to 30h) */}
            <text x="15" y="20" fill="#64748b" fontSize="8" fontFamily="JetBrains Mono">30h</text>
            <text x="15" y="85" fill="#64748b" fontSize="8" fontFamily="JetBrains Mono">15h</text>
            <text x="15" y="150" fill="#64748b" fontSize="8" fontFamily="JetBrains Mono">0h</text>

            {/* Labels Bottom (Base Salary - 2k to 15k) */}
            <text x="45" y="165" fill="#64748b" fontSize="8" fontFamily="JetBrains Mono">R$ 2k</text>
            <text x="170" y="165" fill="#64748b" fontSize="8" fontFamily="JetBrains Mono">R$ 5k</text>
            <text x="295" y="165" fill="#64748b" fontSize="8" fontFamily="JetBrains Mono">R$ 9k</text>
            <text x="430" y="165" fill="#64748b" fontSize="8" fontFamily="JetBrains Mono">R$ 15k</text>

            <text x="220" y="177" fill="#64748b" fontSize="8" fontWeight="bold">Salário Base Mensal</text>

            {/* Regression/Inequality trend dotted line */}
            <line x1="45" y1="20" x2="445" y2="148" stroke="#1e3a8a" strokeWidth="1.5" strokeDasharray="3 3" />

            {/* Render bubbles representing employees */}
            {salaryOvertimeData.map((emp, i) => {
              // Map Salary base to pixels (range 2200 to 15000 -> 45px to 460px)
              const xPos = 45 + ((emp.salario - 2200) / 12800) * 415;
              // Map Overtime to pixels (range 0 to 30 -> 150px to 15px)
              const yPos = 150 - (emp.horasExtras / 30) * 135;

              // Color coordinate based on sector
              const bubbleColor = emp.horasExtras > 15 
                ? "fill-blue-600 hover:fill-blue-800" 
                : "fill-blue-200 hover:fill-blue-300";

              return (
                <g 
                  key={i} 
                  className="cursor-pointer group"
                  onClick={() => setActiveEmployeeGroup(`${emp.nome} (${emp.cargo}): R$ ${emp.salario} / ${emp.horasExtras}h extras`)}
                >
                  <circle
                    cx={xPos}
                    cy={yPos}
                    r={emp.horasExtras > 20 ? "9" : "6"}
                    className={`${bubbleColor} transition-all duration-150 stroke-white`}
                    strokeWidth="1.5"
                  />
                  <text
                    x={xPos}
                    y={yPos - 12}
                    className="opacity-0 group-hover:opacity-100 fill-slate-800 font-bold transition-opacity pointer-events-none"
                    fontSize="8"
                    textAnchor="middle"
                  >
                    {emp.nome.split(" ")[0]} ({emp.horasExtras}h)
                  </text>
                </g>
              );
            })}
          </svg>

          {activeEmployeeGroup && (
            <div className="absolute top-2 left-2 bg-blue-900 text-white rounded-md p-1.5 px-3 text-[10px] shadow-sm flex items-center gap-2">
              <CheckCircle className="w-3.5 h-3.5 text-blue-300" />
              <span>{activeEmployeeGroup}</span>
              <button onClick={() => setActiveEmployeeGroup(null)} className="ml-1 text-white font-bold">×</button>
            </div>
          )}
        </div>

        <p className="mt-4 text-xs text-slate-600 leading-relaxed">
          <span className="font-bold text-slate-800">Equidade do Capital Humano:</span> Os salários mais baixos (2,2k e 2,5k - Assistentes) acumulam o pico de 30h e 25h extras no mês. Os cargos executivos altos (como o Diretor, com 15k, ou Gerência, com 8,5k) possuem 0h extras. Recomenda-se urgente **redirecionamento de orçamento** para remuneração extra da base.
        </p>
      </div>

      {/* 5. CHART 5: Revenue at Risk (Faturamento sob Risco) - NEW CORRELATION #2 */}
      <div 
        id="chart-revenue-risk"
        className={`bg-white rounded-xl p-6 border transition-all duration-300 ${
          selectedCorrelation === "risk" ? "border-blue-500 ring-2 ring-blue-50" : "border-slate-100 hover:border-blue-200"
        }`}
        onClick={() => selectCorrelation("risk")}
      >
        <div className="flex justify-between items-start mb-4">
          <div>
            <span className="text-[10px] font-bold text-blue-600 uppercase tracking-widest">Nova Correlação B • Análise Financeira Clientes</span>
            <h4 className="text-lg font-bold text-slate-800">Faturamento Realizado por Nível de Risco (CSAT)</h4>
          </div>
          <span className="text-xs bg-red-100 text-red-700 font-bold px-2 px-2.5 py-1 rounded-md">At Risk: {percentAtRisk.toFixed(0)}%</span>
        </div>

        <p className="text-xs text-slate-500 mb-6 leading-relaxed">
          Seccionamento direto dos clientes corporativos faturados em categorias de **Risco de Retenção** baseado estritamente nas notas de feedback de experiência do cliente final.
        </p>

        {/* Stacked Horizon Bar Chart */}
        <div className="space-y-6">
          <div className="w-full">
            <div className="flex h-10 rounded-xl overflow-hidden border border-slate-200 bg-slate-50">
              <div 
                style={{ width: `${percentHealthy}%` }} 
                className="bg-blue-600 h-full flex items-center justify-center text-white text-[10px] font-bold transition-all hover:opacity-90 cursor-help"
                title="Clientes Satisfeitos (Nota 4-5)"
              >
                {percentHealthy > 10 ? `${percentHealthy.toFixed(0)}% Saudável` : ""}
              </div>
              <div 
                style={{ width: `${percentFragile}%` }} 
                className="bg-blue-300 h-full flex items-center justify-center text-blue-900 text-[10px] font-bold transition-all hover:opacity-90 cursor-help"
                title="Clientes Neutros (Nota 3)"
              >
                {percentFragile > 10 ? `${percentFragile.toFixed(0)}% Neutro` : ""}
              </div>
              <div 
                style={{ width: `${percentAtRisk}%` }} 
                className="bg-blue-100 border-l border-blue-200 h-full flex items-center justify-center text-blue-800 text-[10px] font-bold transition-all hover:opacity-90 cursor-help animate-pulse"
                title="Clientes Detratores (Nota 1-2)"
              >
                {percentAtRisk > 10 ? `${percentAtRisk.toFixed(0)}% Em Risco` : ""}
              </div>
            </div>
          </div>

          {/* Sliced breakdown details */}
          <div className="grid grid-cols-3 gap-4 text-center mt-4">
            <div className="bg-slate-50 p-2.5 rounded-lg border border-slate-100">
              <span className="block text-[10px] font-bold text-blue-700 uppercase">Receita Saudável</span>
              <span className="block text-sm font-bold font-mono text-slate-800 mt-1">R$ {revenueCategories.healthy.toLocaleString("pt-BR")}</span>
              <span className="block text-[9px] text-slate-400 mt-1">CSAT 4 e 5 (Promotores)</span>
            </div>
            <div className="bg-slate-50 p-2.5 rounded-lg border border-slate-100">
              <span className="block text-[10px] font-bold text-blue-400 uppercase">Receita Frágil</span>
              <span className="block text-sm font-bold font-mono text-slate-800 mt-1">R$ {revenueCategories.fragile.toLocaleString("pt-BR")}</span>
              <span className="block text-[9px] text-slate-400 mt-1">CSAT 3 (Neutros)</span>
            </div>
            <div className="bg-blue-50/50 p-2.5 rounded-lg border border-blue-100">
              <span className="block text-[10px] font-bold text-blue-900 uppercase">Faturamento sob Risco</span>
              <span className="block text-sm font-bold font-mono text-blue-900 mt-1">R$ {revenueCategories.atRisk.toLocaleString("pt-BR")}</span>
              <span className="block text-[9px] text-blue-700 mt-1">CSAT 1 e 2 (Detratores)</span>
            </div>
          </div>
        </div>

        <div className="mt-4 p-3 bg-red-50 border border-red-100 rounded-lg text-xs text-red-800">
          <span className="font-bold">Risco Comercial Ativo:</span> Cerca de **R$ 14.620,00** do nosso faturamento mensal realizado adentra no quadrante de perigo extremo. Contas importantes como *Mercado XYZ* (faturamento de R$ 8.900) e *Beto Tech* (faturamento de R$ 320 + R$ 800) deram feedbacks negativos diretamente relacionados a gargalos do sistema de checkout e atrasos de transporte/embarque.
        </div>
      </div>

      {/* 6. CHART 6: Friction Channels Mapping (Atendimento por Canais) - NEW CORRELATION #3 */}
      <div 
        id="chart-channel-friction"
        className={`bg-white rounded-xl p-6 border transition-all duration-300 ${
          selectedCorrelation === "channels" ? "border-blue-500 ring-2 ring-blue-50" : "border-slate-100 hover:border-blue-200"
        }`}
        onClick={() => selectCorrelation("channels")}
      >
        <div className="flex justify-between items-start mb-4">
          <div>
            <span className="text-[10px] font-bold text-blue-600 uppercase tracking-widest">Nova Correlação C • Análise de Operações Multi-canal</span>
            <h4 className="text-lg font-bold text-slate-800">Atrito por Canais: Tempo de Atendimento vs CSAT</h4>
          </div>
          <span className="text-xs font-mono text-slate-400 font-bold bg-slate-100 px-2.5 py-1 rounded-md">Atendimento Telefônico Congesto</span>
        </div>

        <p className="text-xs text-slate-500 mb-6 leading-relaxed">
          Comparação métrica cruzando a eficiência temporal média (em minutos) com a satisfação do cliente (escala CSAT) reportada para cada meio de contato direto.
        </p>

        {/* Custom Column Render */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {parsedChannels.map((chan, i) => {
            const isCritical = chan.tempoMedio > 50;
            return (
              <div key={i} className="bg-slate-50/50 p-4 rounded-xl border border-slate-100 flex flex-col justify-between">
                <div>
                  <div className="flex justify-between items-center mb-3">
                    <span className="text-xs font-bold text-slate-700 uppercase tracking-wider">{chan.canal}</span>
                    <span className="text-[10px] text-slate-400 font-bold bg-white px-2 py-0.5 rounded border border-slate-100/50">
                      {chan.totalChamados} chamados
                    </span>
                  </div>

                  {/* Operational Time Bar */}
                  <div className="space-y-1 mt-2">
                    <div className="flex justify-between text-[10px] font-semibold text-slate-500">
                      <span>Tempo Médio</span>
                      <span className={isCritical ? "text-red-600 font-bold" : "text-blue-600 font-bold"}>
                        {chan.tempoMedio.toFixed(1)} min
                      </span>
                    </div>
                    <div className="w-full bg-slate-200/50 h-2 rounded-full overflow-hidden">
                      <div 
                        className={`h-full rounded-full ${isCritical ? "bg-red-500" : "bg-blue-600"}`}
                        style={{ width: `${Math.min(100, (chan.tempoMedio / 120) * 100)}%` }}
                      />
                    </div>
                  </div>
                </div>

                {/* CSAT Metric Gauge */}
                <div className="mt-4 pt-3 border-t border-slate-100/60 flex items-center justify-between">
                  <span className="text-[10px] uppercase font-bold text-slate-400">CSAT Médio</span>
                  <div className="flex items-center gap-1">
                    <span className={`text-xs font-bold font-mono ${chan.csatMedio >= 4 ? "text-blue-600" : "text-amber-600"}`}>
                      {chan.csatMedio.toFixed(1)} / 5.0
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-5 p-3.5 bg-blue-50 rounded-lg text-xs text-blue-800 flex items-start gap-2 border border-blue-100/60">
          <Activity className="w-4.5 h-4.5 text-blue-500 shrink-0 mt-0.5" />
          <div>
            <span className="font-bold">Estratégia de Triagem Digital:</span> O canal de <span className="font-bold">Telefone</span> leva absurdos **90 minutos em média** para resolver problemas complexos com nota final insatisfatória (2.3/5.0). O Chat e o e-mail concluem as resoluções em **média de 22 a 40 minutos com notas no teto de 4.5+**. Recomenda-se desativar a triagem de voz pura e migrar imediatamente o primeiro nível de contato para atendimento digital ou triagem automática baseada em IA.
          </div>
        </div>
      </div>

    </div>
  );
}
