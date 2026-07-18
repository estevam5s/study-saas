"use client";

import { Brain, Send, Sparkles, Paperclip, FileText, Network, ListChecks } from "lucide-react";
import { useState } from "react";
import PageShell from "@/components/app/PageShell";

const suggestions = [
  { icon: FileText, label: "Resumir este capítulo de Direito Constitucional" },
  { icon: Network, label: "Criar um mapa mental sobre a Revolução Francesa" },
  { icon: ListChecks, label: "Gerar 10 questões de Matemática sobre equações" },
  { icon: Brain, label: "Explicar o princípio da separação dos poderes" },
];

const conversation = [
  { role: "user", text: "Explique o que é revisão espaçada e por que ela funciona." },
  {
    role: "ia",
    text: "A revisão espaçada é uma técnica de aprendizagem baseada na curva do esquecimento. Em vez de revisar o conteúdo toda hora, você revisa em intervalos crescentes (1, 3, 7, 16, 35 dias). Isso força o cérebro a recuperar a informação no momento exato em que ela começa a falhar, reforçando a memória de longo prazo. Estudos mostram aumento de até 5x na retenção comparado a revisões aleatórias.",
  },
  { role: "user", text: "Crie 5 flashcards sobre isso." },
  {
    role: "ia",
    text: "Pronto! Gerei 5 flashcards:\n\n1. O que é revisão espaçada?\n2. Quem descreveu a curva do esquecimento?\n3. Quais os intervalos típicos do SM-2?\n4. Por que espaçar é melhor que massificar?\n5. Qual o ganho médio de retenção?\n\nJá agendei as revisões no seu cronograma.",
  },
];

export default function TutorIAPage() {
  const [messages, setMessages] = useState(conversation);
  const [input, setInput] = useState("");

  const send = (text: string) => {
    if (!text.trim()) return;
    setMessages([...messages, { role: "user", text }, { role: "ia", text: "Estou processando sua solicitação..." }]);
    setInput("");
  };

  return (
    <PageShell title="TutorIA" subtitle="Sua inteligência artificial de estudos · online 24h">
      <div className="grid lg:grid-cols-12 gap-6">
        {/* Chat */}
        <div data-page-enter className="lg:col-span-8 bg-white rounded-xl border border-[#e6dfd8] flex flex-col" style={{ minHeight: "600px" }}>
          <div className="flex items-center gap-3 p-4 border-b border-[#ebe6df]">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#cc785c] to-[#e8a55a] flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <div>
              <p className="font-display text-lg text-[#141413]">TutorIA</p>
              <p className="text-xs text-[#5db872]">● Online</p>
            </div>
          </div>

          <div className="flex-1 p-4 space-y-4 overflow-y-auto">
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
                <div
                  className={`max-w-[80%] px-4 py-2.5 rounded-2xl text-sm leading-relaxed whitespace-pre-line ${
                    m.role === "user"
                      ? "bg-[#cc785c] text-white rounded-tr-md"
                      : "bg-[#f5f0e8] text-[#141413] rounded-tl-md"
                  }`}
                >
                  {m.text}
                </div>
              </div>
            ))}
          </div>

          <div className="p-4 border-t border-[#ebe6df]">
            <div className="flex items-center gap-2 bg-[#faf9f5] border border-[#e6dfd8] rounded-lg p-2">
              <button className="text-[#8e8b82] hover:text-[#cc785c] p-1"><Paperclip className="w-4 h-4" /></button>
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && send(input)}
                placeholder="Pergunte algo à TutorIA..."
                className="flex-1 bg-transparent text-sm outline-none text-[#141413] placeholder:text-[#8e8b82]"
              />
              <button onClick={() => send(input)} className="w-8 h-8 rounded-md bg-[#cc785c] text-white flex items-center justify-center hover:bg-[#a9583e]">
                <Send className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Suggestions */}
        <div data-page-enter className="lg:col-span-4 space-y-4">
          <div className="bg-white rounded-xl border border-[#e6dfd8] p-5">
            <h3 className="font-display text-lg text-[#141413] mb-4">Sugestões</h3>
            <div className="space-y-2">
              {suggestions.map((s, i) => {
                const Icon = s.icon;
                return (
                  <button
                    key={i}
                    onClick={() => send(s.label)}
                    className="w-full text-left p-3 rounded-lg border border-[#ebe6df] hover:border-[#cc785c]/30 hover:bg-[#f5f0e8] transition-all flex items-start gap-3"
                  >
                    <Icon className="w-4 h-4 text-[#cc785c] mt-0.5 shrink-0" />
                    <span className="text-xs text-[#3d3d3a] leading-relaxed">{s.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="bg-white rounded-xl border border-[#e6dfd8] p-5">
            <h3 className="font-display text-lg text-[#141413] mb-3">Atalhos da IA</h3>
            <div className="space-y-2 text-xs text-[#6c6a64]">
              <p>📎 Anexar PDF para gerar flashcards</p>
              <p>📝 "Resuma + crie mapa mental"</p>
              <p>🎯 "Monte um plano para 30 dias"</p>
              <p>❓ "Explique como se eu tivesse 12 anos"</p>
            </div>
          </div>
        </div>
      </div>
    </PageShell>
  );
}
