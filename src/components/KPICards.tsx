import { motion } from "motion/react";
import { TrendingDown, Users, AlertTriangle, MessageSquare, DollarSign } from "lucide-react";

interface KPICardsProps {
  faturamentoReal: number;
  faturamentoMeta: number;
  faturamentoRisco: number;
  csatMedio: number;
  horasExtrasTotais: number;
}

export default function KPICards({
  faturamentoReal,
  faturamentoMeta,
  faturamentoRisco,
  csatMedio,
  horasExtrasTotais,
}: KPICardsProps) {
  const percentMeta = (faturamentoReal / faturamentoMeta) * 100;

  const cardsData = [
    {
      id: "kpi-sales",
      title: "Desempenho de Vendas",
      value: `R$ ${faturamentoReal.toLocaleString("pt-BR", { minimumFractionDigits: 2 })}`,
      subtitle: `Meta: R$ ${faturamentoMeta.toLocaleString("pt-BR")}`,
      percentage: `${percentMeta.toFixed(1)}% atingido`,
      status: "critical",
      icon: TrendingDown,
      color: "text-red-600 bg-red-50",
    },
    {
      id: "kpi-risk",
      title: "Receita sob Risco (CSAT ≤ 3)",
      value: `R$ ${faturamentoRisco.toLocaleString("pt-BR", { minimumFractionDigits: 2 })}`,
      subtitle: "Faturamento de detratores/neutros",
      percentage: `${((faturamentoRisco / faturamentoReal) * 100).toFixed(1)}% do faturamento realizado`,
      status: "warning",
      icon: DollarSign,
      color: "text-amber-600 bg-amber-50",
    },
    {
      id: "kpi-csat",
      title: "Média de Satisfação (CSAT)",
      value: `${csatMedio.toFixed(2)} / 5.00`,
      subtitle: "Meta aceitável corporativa: 4.50",
      percentage: csatMedio >= 4.0 ? "Nível Saudável" : "Abaixo da Meta",
      status: csatMedio >= 4.0 ? "success" : "alert",
      icon: MessageSquare,
      color: "text-blue-600 bg-blue-50",
    },
    {
      id: "kpi-burnout",
      title: "Sobrecarga de Trabalho",
      value: `${horasExtrasTotais} Horas Extras`,
      subtitle: "Volume global de sobrecarga mensal",
      percentage: "Alto Risco de Atrição (Burnout)",
      status: "critical",
      icon: Users,
      color: "text-blue-700 bg-blue-100",
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mb-6">
      {cardsData.map((card, idx) => {
        const IconComponent = card.icon;
        return (
          <motion.div
            key={card.id}
            id={card.id}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: idx * 0.1 }}
            className="bg-white rounded-xl p-6 border border-slate-100 shadow-xs hover:shadow-md transition-all duration-300 flex flex-col justify-between"
          >
            <div className="flex justify-between items-start">
              <div>
                <span className="text-xs uppercase font-semibold text-slate-400 tracking-wider">
                  {card.title}
                </span>
                <h3 className="text-2xl font-bold font-mono text-slate-800 mt-1">
                  {card.value}
                </h3>
              </div>
              <div className={`p-2.5 rounded-lg ${card.color}`}>
                <IconComponent className="w-5 h-5" />
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-slate-50 flex items-center justify-between">
              <span className="text-xs text-slate-500 font-medium">
                {card.subtitle}
              </span>
              <span
                className={`text-xs font-semibold px-2 py-0.5 rounded-full ${
                  card.status === "critical"
                    ? "bg-red-50 text-red-600"
                    : card.status === "warning"
                    ? "bg-amber-50 text-amber-600"
                    : "bg-blue-50 text-blue-600"
                }`}
              >
                {card.percentage}
              </span>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}
