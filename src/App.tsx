import { useState } from "react";
import { motion } from "motion/react";
import { 
  Briefcase, 
  Clock, 
  HelpCircle, 
  TrendingUp, 
  AlertTriangle, 
  Users, 
  Sparkles, 
  Database, 
  Award,
  ChevronRight,
  UserCheck
} from "lucide-react";

import KPICards from "./components/KPICards";
import MetricCharts from "./components/MetricCharts";
import ExecutiveSummary from "./components/ExecutiveSummary";
import AIChatBot from "./components/AIChatBot";

export default function App() {
  // Global simulation states representing business numbers (can be changed by scenario simulators)
  const [csatMedio, setCsatMedio] = useState(3.73);
  const [faturamentoRisco, setFaturamentoRisco] = useState(14620);
  const [horasExtrasTotais, setHorasExtrasTotais] = useState(170);
  const [faturamentoReal, setFaturamentoReal] = useState(38761.50);
  
  // High-level target threshold is stable
  const faturamentoMeta = 200000;

  // Selected correlation selector (for quick cross-linking with Chat inputs)
  const [selectedCorrelation, setSelectedCorrelation] = useState<string>("none");

  // Handler for custom Scenario inputs
  const handleApplySimulators = (simulated: {
    csat: number;
    risk: number;
    burnout: number;
    sales: number;
  }) => {
    setCsatMedio(simulated.csat);
    setFaturamentoRisco(simulated.risk);
    setHorasExtrasTotais(simulated.burnout);
    setFaturamentoReal(simulated.sales);
  };

  const handleSelectCorrelationChange = (corrName: string) => {
    setSelectedCorrelation(corrName);
  };

  return (
    <div className="min-h-screen bg-slate-50/70 pb-12 antialiased">
      {/* 1. Header Area with corporate Navy Blue & clean White identity */}
      <header className="bg-white border-b border-slate-100 sticky top-0 z-40 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div className="flex items-center gap-3">
              <div className="bg-blue-600 text-white p-2.5 rounded-xl flex items-center justify-center shadow-sm">
                <Database className="w-5.5 h-5.5" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h1 className="text-lg font-bold text-slate-800 tracking-tight">AUDITORIA OPERACIONAL</h1>
                  <span className="text-[10px] bg-blue-100 text-blue-800 font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">
                    Senior Panel
                  </span>
                </div>
                <p className="text-xs text-slate-500 font-medium">
                  Cruzamento Analítico de Clima Interno, Retenção & Performance Comercial • UI+ Design
                </p>
              </div>
            </div>

            {/* Senior details info box */}
            <div className="flex flex-wrap items-center gap-4 bg-slate-50 p-2 rounded-lg border border-slate-100 text-slate-500 text-xs">
              <div className="flex items-center gap-1.5 px-2 py-1">
                <Clock className="w-4 h-4 text-blue-600" />
                <span className="font-mono">Auditoria: 2024-04</span>
              </div>
              <div className="hidden sm:flex items-center gap-1.5 px-2 py-1 border-l border-slate-200">
                <Briefcase className="w-4 h-4 text-blue-600" />
                <span>Analista: ThaisColinas@gmail.com</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* 2. Page Container */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        
        {/* Intro critical notification bar */}
        <motion.div 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8 p-4 bg-white border-l-4 border-red-500 rounded-lg shadow-xs flex items-start gap-3.5"
          id="critical-alert-banner"
        >
          <AlertTriangle className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
          <div className="text-xs">
            <span className="font-bold text-slate-800">Alerta de Governança Operacional:</span> Atingimos apenas <span className="font-bold text-red-600">19.3% da nossa meta global de faturamento</span> (R$ {totalRealOriginalValue().toLocaleString("pt-BR", { minimumFractionDigits: 2 })} realizados / R$ 200.000,00 pretendidos). Nossa auditoria cruzou dados de feedbacks com helpdesks e clima interno e identificou que o gargalo reside na **recorrência de falha logística** e no desgaste agudo da equipe operacional (Burnout). <span className="font-semibold text-blue-600">Clique em qualquer ponto ou gráfico para focar as correlações</span>.
          </div>
        </motion.div>

        {/* 3. Global KPI blocks representing current status */}
        <KPICards
          faturamentoReal={faturamentoReal}
          faturamentoMeta={faturamentoMeta}
          faturamentoRisco={faturamentoRisco}
          csatMedio={csatMedio}
          horasExtrasTotais={horasExtrasTotais}
        />

        {/* 4. Main grid divided into 2 primary areas: Left (Visual Analytics), Right (AI Assistant) */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Dashboard Left components (Charts & Multi-panel planner) - Width 2/3 */}
          <div className="lg:col-span-2 space-y-8 flex flex-col">
            
            {/* Header section with focus selection list */}
            <div className="bg-white rounded-xl p-5 border border-slate-100 shadow-xs flex items-center justify-between flex-wrap gap-4">
              <div>
                <h3 className="text-sm font-bold text-slate-800">Direcionais de Auditoria (Correlações Mapeadas)</h3>
                <p className="text-[11px] text-slate-400">Selecione uma correlação para filtrar e guiar o Consultor IA no painel ao lado.</p>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {[
                  { value: "comercial", label: "Meta de Faturamento" },
                  { value: "frustracao", label: "Tempo vs CSAT (-0.59)" },
                  { value: "clima", label: "Extras vs Alimentação" },
                  { value: "equity", label: "Salário vs Burnout" },
                  { value: "risk", label: "Faturamento sob Risco" }
                ].map((item) => (
                  <button
                    key={item.value}
                    id={`btn-filter-${item.value}`}
                    onClick={() => handleSelectCorrelationChange(item.value)}
                    className={`text-[10px] font-bold px-3 py-1.5 rounded-lg border transition-all ${
                      selectedCorrelation === item.value
                        ? "bg-blue-600 text-white border-blue-600 shadow-xs"
                        : "bg-white text-slate-500 border-slate-200 hover:border-slate-300 hover:bg-slate-50"
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
                {selectedCorrelation !== "none" && (
                  <button
                    onClick={() => setSelectedCorrelation("none")}
                    className="text-[10px] font-semibold text-slate-400 hover:text-slate-600 underline px-1.5"
                  >
                    Limpar
                  </button>
                )}
              </div>
            </div>

            {/* Custom SVG Analytics Graphics Frame */}
            <MetricCharts 
              onSelectCorrelation={handleSelectCorrelationChange}
              selectedCorrelation={selectedCorrelation}
            />

            {/* Dynamic recommendations simulator section */}
            <ExecutiveSummary onApplySimulators={handleApplySimulators} />

          </div>

          {/* Dashboard Right Column (Cognitive Sidebar Analyst Bot) - Width 1/3 */}
          <div className="lg:col-span-1">
            <div className="lg:sticky lg:top-[90px] h-[520px] lg:h-[calc(100vh-140px)]">
              <AIChatBot selectedCorrelation={selectedCorrelation} />
            </div>
          </div>

        </div>

      </main>

      {/* 5. Footer and credentials section */}
      <footer className="mt-16 bg-white border-t border-slate-100 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center md:flex md:justify-between items-center text-slate-400 text-xs">
          <p>© 2026 Auditoria de Diagnóstico & Cruzamento Operacional. Todos os direitos reservados.</p>
          <div className="flex justify-center gap-4 mt-2 md:mt-0 font-medium text-slate-500">
            <span className="flex items-center gap-1">
              <UserCheck className="w-3.5 h-3.5 text-blue-600" />
              <span>Analista Sênior de Dados</span>
            </span>
            <span>•</span>
            <span>Fullstack UI+ Design</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

function totalRealOriginalValue() {
  return 38761.50;
}
