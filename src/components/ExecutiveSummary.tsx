import { useState } from "react";
import { motion } from "motion/react";
import { 
  ShieldAlert, 
  Settings, 
  Coins, 
  RefreshCw, 
  Smartphone, 
  Flame, 
  UtensilsCrossed, 
  Smile 
} from "lucide-react";

interface ExecutiveSummaryProps {
  onApplySimulators: (simulatedMetrics: {
    csat: number;
    risk: number;
    burnout: number;
    sales: number;
  }) => void;
}

export default function ExecutiveSummary({ onApplySimulators }: ExecutiveSummaryProps) {
  // Scenario Toggles
  const [automatePhone, setAutomatePhone] = useState(false);
  const [reallocateFood, setReallocateFood] = useState(false);
  const [improveLogistics, setImproveLogistics] = useState(false);

  // Default values
  const defaultCsat = 3.73;
  const defaultRisk = 14620;
  const defaultBurnout = 170; // hours
  const defaultSales = 38761.50;

  // Let's compute simulated values based on active choices
  let simulatedCsat = defaultCsat;
  let simulatedRisk = defaultRisk;
  let simulatedBurnout = defaultBurnout;
  let simulatedSales = defaultSales;

  if (automatePhone) {
    simulatedCsat += 0.85; // massive CSAT recovery since Phone is the bottle-neck
    simulatedRisk -= 7000; // customer churn risk falls
    simulatedBurnout -= 43; // less operational overhead from telephone firefighting
  }

  if (reallocateFood) {
    simulatedCsat += 0.25; // happy employees provide better overall care
    simulatedBurnout -= 30; // lower overtime needed when processes run smoother
    // Internal climate score jumps!
  }

  if (improveLogistics) {
    simulatedSales += 115000; // unlocks massive frozen pipeline as products reach safely
    simulatedRisk -= 6000; // customers no longer complain about defects or package delays
    simulatedCsat += 0.15;
  }

  // Cap CSAT to 5.0
  simulatedCsat = Math.min(5.0, simulatedCsat);
  simulatedRisk = Math.max(0, simulatedRisk);
  simulatedBurnout = Math.max(20, simulatedBurnout);

  // Trigger callback to re-draw global parent indicators
  const applyScenario = () => {
    onApplySimulators({
      csat: simulatedCsat,
      risk: simulatedRisk,
      burnout: simulatedBurnout,
      sales: simulatedSales
    });
  };

  const handleReset = () => {
    setAutomatePhone(false);
    setReallocateFood(false);
    setImproveLogistics(false);
    onApplySimulators({
      csat: defaultCsat,
      risk: defaultRisk,
      burnout: defaultBurnout,
      sales: defaultSales
    });
  };

  return (
    <div className="bg-white rounded-xl p-6 border border-slate-100 mb-8" id="executive-summary-section">
      <div className="flex items-center gap-2 mb-2">
        <Smartphone className="w-5 h-5 text-blue-600" />
        <h4 className="text-lg font-bold text-slate-800">Diretrizes Estratégicas & Simulador de Recuperação</h4>
      </div>
      <p className="text-xs text-slate-500 mb-6 leading-relaxed">
        Como um Analista Sênior, compilei o diagnóstico operacional da auditoria em três frentes de intervenção direta. Ligue ou desligue os botões abaixo para ver o impacto financeiro simulado.
      </p>

      {/* Intervention Cards layout */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 mb-8">
        
        {/* Recommendation #1 */}
        <div className={`p-5 rounded-xl border transition-all ${
          automatePhone ? "bg-blue-50/40 border-blue-300" : "bg-slate-50/50 border-slate-100"
        }`}>
          <div className="flex items-start justify-between mb-3">
            <div className="p-2 bg-blue-100 text-blue-900 rounded-lg">
              <Smartphone className="w-4 h-4" />
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input 
                type="checkbox" 
                checked={automatePhone} 
                onChange={(e) => setAutomatePhone(e.target.checked)}
                className="sr-only peer"
              />
              <div className="w-9 h-5 bg-slate-300 peer-focus:outline-hidden rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-blue-600"></div>
            </label>
          </div>
          <h5 className="text-xs font-bold text-slate-800 uppercase tracking-wide">1. Automatizar Atendimento Telefônico</h5>
          <p className="text-[11px] text-slate-500 mt-1 lines leading-relaxed">
            Migrar o suporte de voz (Telefone), que consome hoje até 120 minutos por chamado, em triagens inteligentes via Chat Digital Auto-guiado.
          </p>
          <div className="mt-3 text-[10px] text-blue-800 font-semibold flex items-center gap-1">
            <Smile className="w-3.5 h-3.5" />
            <span>Reduz tempo em 82% e resgata CSAT.</span>
          </div>
        </div>

        {/* Recommendation #2 */}
        <div className={`p-5 rounded-xl border transition-all ${
          reallocateFood ? "bg-blue-50/40 border-blue-300" : "bg-slate-50/50 border-slate-100"
        }`}>
          <div className="flex items-start justify-between mb-3">
            <div className="p-2 bg-blue-100 text-blue-900 rounded-lg">
              <UtensilsCrossed className="w-4 h-4" />
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input 
                type="checkbox" 
                checked={reallocateFood} 
                onChange={(e) => setReallocateFood(e.target.checked)}
                className="sr-only peer"
              />
              <div className="w-9 h-5 bg-slate-300 peer-focus:outline-hidden rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-blue-600"></div>
            </label>
          </div>
          <h5 className="text-xs font-bold text-slate-800 uppercase tracking-wide">2. Melhorar Infraestrutura e Refeições</h5>
          <p className="text-[11px] text-slate-500 mt-1 lines leading-relaxed">
            Utilizar o budget ineficiente do RH e Diretoria para modernizar e subsidiar os benefícios alimentares e infraestrutura de descanso da base em Atendimento/Operações.
          </p>
          <div className="mt-3 text-[10px] text-blue-800 font-semibold flex items-center gap-1">
            <Flame className="w-3.5 h-3.5" />
            <span>Elimina o esgotamento interno e o turn-over.</span>
          </div>
        </div>

        {/* Recommendation #3 */}
        <div className={`p-5 rounded-xl border transition-all ${
          improveLogistics ? "bg-blue-50/40 border-blue-300" : "bg-slate-50/50 border-slate-100"
        }`}>
          <div className="flex items-start justify-between mb-3">
            <div className="p-2 bg-blue-100 text-blue-900 rounded-lg">
              <ShieldAlert className="w-4 h-4" />
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input 
                type="checkbox" 
                checked={improveLogistics} 
                onChange={(e) => setImproveLogistics(e.target.checked)}
                className="sr-only peer"
              />
              <div className="w-9 h-5 bg-slate-300 peer-focus:outline-hidden rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-blue-600"></div>
            </label>
          </div>
          <h5 className="text-xs font-bold text-slate-800 uppercase tracking-wide">3. Auditoria de Logística e Estoque</h5>
          <p className="text-[11px] text-slate-500 mt-1 lines leading-relaxed">
            Implementar um controle rígido na doca de expedição para evitar envio de produtos avariados e atrasos críticos de transportadora parceira.
          </p>
          <div className="mt-3 text-[10px] text-blue-800 font-semibold flex items-center gap-1">
            <Coins className="w-3.5 h-3.5" />
            <span>Salva faturamento do global de vendas da meta.</span>
          </div>
        </div>

      </div>

      {/* Simulator Metrics Impact Area */}
      <div className="bg-slate-50 rounded-xl p-6 border border-slate-100 flex flex-col md:flex-row md:items-center justify-between gap-6" id="simulator-summary-impact">
        <div>
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">Projeção Futura do Scenario Planner</span>
          <div className="flex flex-wrap gap-x-8 gap-y-3 mt-3">
            <div>
              <span className="block text-[10px] text-slate-400">Novo CSAT Simulável:</span>
              <span id="projected-csat" className={`text-xl font-bold font-mono ${simulatedCsat > defaultCsat ? "text-blue-600" : "text-slate-800"}`}>
                {simulatedCsat.toFixed(2)} / 5.00
              </span>
            </div>
            <div>
              <span className="block text-[10px] text-slate-400">Faturamento Realizado:</span>
              <span className={`text-xl font-bold font-mono ${simulatedSales > defaultSales ? "text-blue-600" : "text-slate-800"}`}>
                R$ {simulatedSales.toLocaleString("pt-BR", { minimumFractionDigits: 2 })}
              </span>
            </div>
            <div>
              <span className="block text-[10px] text-slate-400">Receita sob Risco:</span>
              <span className={`text-xl font-bold font-mono ${simulatedRisk < defaultRisk ? "text-blue-600" : "text-slate-800"}`}>
                R$ {simulatedRisk.toLocaleString("pt-BR")}
              </span>
            </div>
            <div>
              <span className="block text-[10px] text-slate-400">Horas Extras Acumuladas:</span>
              <span className={`text-xl font-bold font-mono ${simulatedBurnout < defaultBurnout ? "text-blue-600" : "text-slate-800"}`}>
                {simulatedBurnout}h / mês
              </span>
            </div>
          </div>
        </div>

        <div className="flex gap-2 shrink-0 self-end md:self-center">
          <button 
            id="btn-apply-tactics"
            onClick={applyScenario} 
            className="bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold px-4 py-2.5 rounded-lg shadow-sm transition-all flex items-center gap-1.5"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Aplicar Táticas no Dashboard</span>
          </button>
          <button 
            id="btn-restore-defaults"
            onClick={handleReset} 
            className="border border-slate-200 hover:bg-slate-100 text-slate-600 text-xs font-medium px-4 py-2.5 rounded-lg transition-all"
          >
            Resetar
          </button>
        </div>
      </div>
    </div>
  );
}
