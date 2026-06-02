import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { MessageSquare, Send, Sparkles, AlertTriangle, ArrowRight, User, Database } from "lucide-react";

interface Message {
  role: "user" | "analyst";
  content: string;
}

interface AIChatBotProps {
  selectedCorrelation: string;
}

export default function AIChatBot({ selectedCorrelation }: AIChatBotProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "analyst",
      content: "Olá! Sou seu Assistente de Auditoria Sênior IA. Estudei todos os cruzamentos entre faturamento, fardos de horas extras, avaliações alimentares e tempos de resolução. Como posso apoiar suas decisões de governança corporativa hoje?",
    }
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Suggested pre-packaged high-level auditorial queries
  const promptSuggestions = [
    { label: "Análise de Revenue-at-Risk", query: "Quais contas estão sob maior risco financeiro de evasão e por quê?" },
    { label: "Mapeamento do Burnout", query: "Como a carga salarial se relaciona com a sobrecarga de horas extras nos departamentos?" },
    { label: "Diagnóstico Telefônico", query: "Qual o impacto real do gargalo telefônico no índice CSAT da empresa?" }
  ];

  // Auto-scroll on new message arrival
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isLoading]);

  const handleSendMessage = async (textToSend?: string) => {
    const rawText = textToSend || input;
    if (!rawText.trim() || isLoading) return;

    const userMessage: Message = { role: "user", content: rawText };
    setMessages(prev => [...prev, userMessage]);
    setInput("");
    setIsLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: [...messages, userMessage],
          selectedCorrelation
        })
      });

      const data = await response.json();

      if (data.error) {
        setMessages(prev => [...prev, {
          role: "analyst",
          content: `⚠️ Erro de API: ${data.error}`
        }]);
      } else {
        setMessages(prev => [...prev, {
          role: "analyst",
          content: data.text || "Não consegui formular um parecer com as métricas atuais."
        }]);
      }
    } catch (err: any) {
      setMessages(prev => [...prev, {
        role: "analyst",
        content: "⚠️ Erro crítico de comunicação com o servidor de inteligência analítica."
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-xl border border-slate-100 p-6 flex flex-col h-[520px] lg:h-full shadow-xs" id="ai-auditor-assistant">
      <div className="flex items-center justify-between border-b border-slate-100 pb-4 mb-4">
        <div className="flex items-center gap-2">
          <div className="p-2 bg-blue-600 text-white rounded-lg">
            <Sparkles className="w-4.5 h-4.5" />
          </div>
          <div>
            <h4 className="text-sm font-bold text-slate-800">Analista de Dados IA Sênior</h4>
            <span className="text-[10px] text-blue-600 font-semibold uppercase flex items-center gap-1 mt-0.5">
              <Database className="w-3 h-3 text-blue-500" />
              <span>Conexão ativa com Datasets</span>
            </span>
          </div>
        </div>
        {selectedCorrelation && selectedCorrelation !== "none" && (
          <span className="text-[9px] bg-blue-50 text-blue-900 border border-blue-100 rounded-md font-bold px-2 py-0.5">
            Filtro: {selectedCorrelation}
          </span>
        )}
      </div>

      {/* Suggested Quick prompts */}
      {messages.length === 1 && (
        <div className="mb-4">
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-2">Consultas Rápidas Sugeridas:</span>
          <div className="space-y-2">
            {promptSuggestions.map((s, idx) => (
              <button
                key={idx}
                id={`btn-suggest-${idx}`}
                onClick={() => handleSendMessage(s.query)}
                className="w-full text-left bg-slate-50 hover:bg-blue-50 hover:text-blue-900 text-[11px] text-slate-600 font-semibold p-2.5 rounded-lg border border-slate-100 transition-all flex items-center justify-between group"
              >
                <span>{s.label}</span>
                <ArrowRight className="w-3 h-3 text-slate-400 group-hover:text-blue-500 transform group-hover:translate-x-1 transition-all" />
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Message dialogues container */}
      <div 
        ref={scrollRef}
        className="flex-1 overflow-y-auto space-y-4 mb-4 p-2.5 rounded-lg bg-slate-50/50 border border-slate-100/50"
      >
        {messages.map((m, idx) => (
          <div key={idx} className={`flex items-start gap-2.5 ${m.role === "user" ? "flex-row-reverse" : "flex-row"}`}>
            <div className={`p-1.5 rounded-lg shrink-0 ${
              m.role === "user" ? "bg-blue-600 text-white" : "bg-slate-200 text-slate-700"
            }`}>
              {m.role === "user" ? <User className="w-3.5 h-3.5" /> : <Sparkles className="w-3.5 h-3.5" />}
            </div>

            <div className={`p-3 rounded-xl text-xs leading-relaxed max-w-[85%] ${
              m.role === "user" 
                ? "bg-blue-600 text-white font-medium rounded-tr-none" 
                : "bg-white border border-slate-200 text-slate-700 rounded-tl-none whitespace-pre-wrap"
            }`}>
              {m.content}
            </div>
          </div>
        ))}

        {isLoading && (
          <div className="flex items-center gap-2 text-slate-400 text-xs pl-2">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
              className="p-1.5 bg-slate-100 rounded"
            >
              <Sparkles className="w-3.5 h-3.5 text-blue-500" />
            </motion.div>
            <span>Analista sênior compilando correlações...</span>
          </div>
        )}
      </div>

      {/* Input area */}
      <div className="flex gap-2 relative mt-auto">
        <input
          id="chat-input-field"
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSendMessage()}
          placeholder="Pergunte ao Auditor Sênior (ex: Churn em TI)..."
          className="flex-1 bg-slate-50 hover:bg-slate-100/30 border border-slate-200 rounded-lg py-2.5 pl-3 pr-10 text-xs focus:outline-hidden focus:ring-1 focus:ring-blue-500 focus:bg-white text-slate-700 font-medium transition-all"
        />
        <button
          id="chat-send-button"
          onClick={() => handleSendMessage()}
          disabled={!input.trim() || isLoading}
          className="absolute right-1.5 top-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded-md p-1.5 disabled:opacity-40 transition-all cursor-pointer"
        >
          <Send className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}
