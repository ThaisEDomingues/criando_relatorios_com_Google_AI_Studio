import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

// Load environment variables
dotenv.config();

// Re-export of local data arrays to build a complete server context
import { funcionarios, orcamentos, refeicoes, feedbacks, suporte } from "./src/data.js";

const app = express();
const PORT = 3000;

app.use(express.json());

// Lazy-loaded Gemini client to prevent crashing if the key is missing during initialization
let aiClient: GoogleGenAI | null = null;

function getAiClient(): GoogleGenAI {
  if (!aiClient) {
    const key = process.env.GEMINI_API_KEY;
    if (!key || key === "MY_GEMINI_API_KEY") {
      throw new Error("A chave de API GEMINI_API_KEY não foi configurada nos Segredos do AI Studio.");
    }
    aiClient = new GoogleGenAI({
      apiKey: key,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return aiClient;
}

// 1. API: Data Retrieval Route
app.get("/api/data", (req, res) => {
  res.json({
    funcionarios,
    orcamentos,
    refeicoes,
    feedbacks,
    suporte
  });
});

// 2. API: Senior AI Data Analyst Chatbot Response Route
app.post("/api/chat", async (req, res) => {
  const { messages, selectedCorrelation } = req.body;

  if (!messages || !Array.isArray(messages)) {
    return res.status(400).json({ error: "O formato de histórico de mensagens é inválido." });
  }

  try {
    const ai = getAiClient();

    // Compile an objective, data-rich context for Gemini based on the datasets
    const datasetContext = {
      descricao: "Dados agregados de auditoria corporativa cruzada de abril de 2024",
      setoresOrcamentos: orcamentos,
      funcionariosCustosHoras: funcionarios.map(f => ({
        nome: f.nome,
        setor: f.setor,
        cargo: f.cargo,
        salario: f.salarioBase,
        horasExtras: f.horasExtras,
        custoAlimentacao: f.custoAlimentacaoMensal
      })),
      suporteChamados: suporte,
      clientesFeedback: feedbacks.map(f => ({
        cliente: f.nomeCliente,
        setorServico: f.setorAtendimento,
        valorGasto: f.valorGasto,
        nota: f.notaFeedback,
        comentario: f.comentarioFeedback
      }))
    };

    const systemInstruction = `Você é um Analista de Dados Sênior e Auditor Operacional Corporativo de Elite.
Seu objetivo é ajudar os gestores a compreender as correlações críticas do relatório de auditoria e propor soluções reais.
Use vocabulário profissional do mercado de dados (como CSAT, Revenue-at-Risk, Atrito Operacional, Pearson r, Overload, CapEx, OpEx, Burnout).

Contexto da Empresa (Crucial):
- Faturamento realizado ficou em R$ 38.761,50 contra meta global de R$ 200.000,00 (apenas 19,38%). Motivos: Gargalos operacionais graves no Atendimento Telefônico e controle logístico.
- Há uma severa correlação negativa (-0.59) entre o Tempo de Atendimento de Suporte e a Satisfação do Cliente (CSAT). O Atendimento Telefônico leva até 120min, derrubando a nota para 2 ou 3.
- Existe uma sobrecarga crítica (Burnout Operacional): funcionários do Atendimento e Operações trabalham entre 18h e 30h extras no mês, e avaliaram pessimamente a infraestrutura/refeições da empresa (notas de 1.0 a 3.0), enquanto a gerência com 0 horas extras avalia com 5.0.
- Nova Correlação A: Há forte inequidade de sobrecarga (Burnout Equity). Funcionários de menor faixa salarial (Assistentes/Suporte como Bruno Nunes, Ana Clara) carregam até 30h extras, enquanto diretores e gerentes têm 0h extras. Correlação salarial inversa forte.
- Nova Correlação B: Faturamento sob Risco (Revenue at Risk). Grandes contas que gastam muito (como Mercado XYZ com R$ 8.900,00 e Escola Futuro com R$ 5.600,00) deram notas baixas (3 ou 2) devido a atrasos logísticos ou atendimento confuso. R$ 14.620,00 de receita está ativa e pendendo para detração eminente se não automizada.
- Nova Correlação C: Atrito de Canais (Friction Maps). Chat e E-mail resolvem chamados em média em 20-30 min com CSAT alto, enquanto o canal por Telefone acumula 60-120 min puxando a média geral de eficiência para baixo.

Diretrizes adicionais para as respostas:
1. Responda em Português do Brasil de forma clara, executiva, direta, simples e minimalista (sem floreios desnecessários).
2. Se o usuário estiver perguntando sobre uma correlação específica, foque nela trazendo estatísticas reais do contexto.
3. Seus comentários devem guiar ações práticas como: migrar telefone para triagem digital baseada em IA/chat, melhorar custos de alimentação com budget ocioso e auditar estoque/logística de produtos.

Dados completos adicionais em JSON: ${JSON.stringify(datasetContext)}`;

    // Compile dialogue history to match gemini-3.5-flash format
    const lastMessage = messages[messages.length - 1];
    
    // We can pass the conversation as a straightforward prompt or structured contents.
    // For simple, elegant chatbot response:
    let promptText = `Selected Correlation Context filter: ${selectedCorrelation || 'Nenhuma'}\n\n`;
    promptText += "Histórico do chat:\n";
    messages.forEach((msg: any) => {
      promptText += `${msg.role === 'user' ? 'Usuário: ' : 'Analista IA: '}${msg.content}\n`;
    });
    promptText += `\nResponda ao último comentário do usuário com autoridade e profundidade técnica: "${lastMessage.content}"`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: promptText,
      config: {
        systemInstruction,
        temperature: 0.2,
      },
    });

    res.json({ text: response.text });
  } catch (error: any) {
    console.error("Erro na API de Chat com Gemini:", error);
    res.status(500).json({ error: error.message || "Erro desconhecido ao processar sua consulta analítica." });
  }
});

// Start dev or production environment
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[FULLSTACK] Servidor ativo em http://localhost:${PORT}`);
  });
}

startServer();
