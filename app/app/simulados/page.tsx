"use client";

import { useState, useEffect } from "react";
import anime from "animejs";
import {
  ClipboardCheck,
  Plus,
  Clock,
  BarChart3,
  Play,
  Check,
  X,
  ChevronLeft,
  Award,
  TrendingUp,
  FileBarChart,
  RotateCcw,
} from "lucide-react";
import PageHeader from "@/components/app/PageHeader";

const history = [
  { name: "TJ-SP 2026 — Completo", date: "18/07", score: 82, total: 60, color: "#5db872" },
  { name: "Receita Federal — Tributário", date: "15/07", score: 74, total: 50, color: "#e8a55a" },
  { name: "ENEM — Ciências da Natureza", date: "12/07", score: 88, total: 45, color: "#5db872" },
  { name: "Polícia Federal — Direito", date: "08/07", score: 68, total: 70, color: "#c64545" },
  { name: "OAB — Primeira Fase", date: "02/07", score: 76, total: 80, color: "#e8a55a" },
];

const quizQuestions = [
  { q: "Sobre o princípio da legalidade, é correto afirmar:", options: ["Ninguém será obrigado a fazer ou deixar de fazer algo senão em virtude de lei.", "O Estado pode agir discricionariamente sem base legal.", "Aplica-se apenas a particulares.", "Permite a criação de crimes por analogia."], correct: 0 },
  { q: "A crase ocorre na fusão de:", options: ["Dois substantivos", "Preposição 'a' + artigo/pronome", "Dois adjetivos", "Verbo + advérbio"], correct: 1 },
  { q: "Na equação x² - 5x + 6 = 0, as raízes são:", options: ["x = 1 e x = 6", "x = 2 e x = 3", "x = -2 e x = -3", "x = 0 e x = 5"], correct: 1 },
];

export default function SimuladosPage() {
  const [mode, setMode] = useState<"list" | "quiz" | "result">("list");
  const [qIdx, setQIdx] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [selected, setSelected] = useState<number | null>(null);
  const [time, setTime] = useState(0);

  useEffect(() => {
    if (mode !== "quiz") return;
    const timer = setInterval(() => setTime((t) => t + 1), 1000);
    return () => clearInterval(timer);
  }, [mode]);

  const startQuiz = () => {
    setMode("quiz");
    setQIdx(0);
    setAnswers([]);
    setSelected(null);
    setTime(0);
  };

  const nextQuestion = () => {
    const newAnswers = [...answers, selected ?? -1];
    if (qIdx < quizQuestions.length - 1) {
      setQIdx((i) => i + 1);
      setSelected(null);
      setAnswers(newAnswers);
    } else {
      setAnswers([...newAnswers, selected ?? -1]);
      setMode("result");
    }
  };

  const score = answers.filter((a, i) => a === quizQuestions[i]?.correct).length;
  const mins = Math.floor(time / 60);
  const secs = time % 60;

  if (mode === "quiz") {
    const q = quizQuestions[qIdx];
    return (
      <div className="max-w-3xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <button onClick={() => setMode("list")} className="flex items-center gap-1.5 text-sm text-[#6c6a64] hover:text-[#141413]">
            <ChevronLeft className="w-4 h-4" /> Sair
          </button>
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1.5 text-sm font-mono text-[#cc785c]">
              <Clock className="w-4 h-4" /> {String(mins).padStart(2, "0")}:{String(secs).padStart(2, "0")}
            </span>
            <span className="text-xs text-[#8e8b82]">{qIdx + 1} / {quizQuestions.length}</span>
          </div>
        </div>

        <div className="w-full h-1.5 bg-[#f5f0e8] rounded-full overflow-hidden mb-6">
          <div className="h-full bg-[#cc785c] transition-all duration-500" style={{ width: `${((qIdx + 1) / quizQuestions.length) * 100}%` }} />
        </div>

        <div className="bg-white rounded-2xl border border-[#e6dfd8] p-8">
          <span className="text-[10px] uppercase tracking-wide text-[#cc785c] font-semibold">Questão {qIdx + 1}</span>
          <h2 className="font-display text-xl text-[#141413] mt-3 mb-6 leading-snug">{q.q}</h2>
          <div className="space-y-3">
            {q.options.map((opt, i) => (
              <button
                key={i}
                onClick={() => setSelected(i)}
                className={`w-full text-left p-4 rounded-xl border-2 transition-all flex items-center gap-3 ${
                  selected === i
                    ? "border-[#cc785c] bg-[#cc785c]/5"
                    : "border-[#ebe6df] hover:border-[#cc785c]/30 hover:bg-[#faf9f5]"
                }`}
              >
                <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center shrink-0 transition-colors ${
                  selected === i ? "border-[#cc785c] bg-[#cc785c]" : "border-[#d4c8b4]"
                }`}>
                  {selected === i && <Check className="w-3 h-3 text-white" strokeWidth={3} />}
                </div>
                <span className="text-sm text-[#141413]">{opt}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="flex justify-end mt-6">
          <button
            onClick={nextQuestion}
            disabled={selected === null}
            className="h-11 px-6 bg-[#cc785c] text-white text-sm font-medium rounded-lg hover:bg-[#a9583e] disabled:opacity-40 disabled:cursor-not-allowed transition-all"
          >
            {qIdx < quizQuestions.length - 1 ? "Próxima questão" : "Finalizar"}
          </button>
        </div>
      </div>
    );
  }

  if (mode === "result") {
    const pct = Math.round((score / quizQuestions.length) * 100);
    return (
      <div className="max-w-2xl mx-auto text-center">
        <div className="bg-white rounded-2xl border border-[#e6dfd8] p-10">
          <div className="w-20 h-20 rounded-2xl mx-auto flex items-center justify-center mb-6" style={{ backgroundColor: pct >= 70 ? "#5db87215" : "#e8a55a15" }}>
            <Award className="w-10 h-10" style={{ color: pct >= 70 ? "#5db872" : "#e8a55a" }} />
          </div>
          <h2 className="font-display text-3xl text-[#141413]">Simulado concluído!</h2>
          <p className="text-sm text-[#6c6a64] mt-2">Tempo: {String(mins).padStart(2, "0")}:{String(secs).padStart(2, "0")}</p>

          <div className="grid grid-cols-3 gap-4 mt-8">
            <div className="bg-[#f5f0e8] rounded-xl p-4">
              <p className="font-display text-2xl text-[#5db872]">{score}</p>
              <p className="text-xs text-[#6c6a64] mt-1">Acertos</p>
            </div>
            <div className="bg-[#f5f0e8] rounded-xl p-4">
              <p className="font-display text-2xl text-[#c64545]">{quizQuestions.length - score}</p>
              <p className="text-xs text-[#6c6a64] mt-1">Erros</p>
            </div>
            <div className="bg-[#f5f0e8] rounded-xl p-4">
              <p className="font-display text-2xl text-[#cc785c]">{pct}%</p>
              <p className="text-xs text-[#6c6a64] mt-1">Aproveitamento</p>
            </div>
          </div>

          <div className="flex gap-3 justify-center mt-8">
            <button onClick={() => setMode("list")} className="h-10 px-5 bg-white border border-[#e6dfd8] text-sm text-[#6c6a64] rounded-lg hover:bg-[#f5f0e8] flex items-center gap-2">
              <FileBarChart className="w-4 h-4" /> Ver histórico
            </button>
            <button onClick={startQuiz} className="h-10 px-5 bg-[#cc785c] text-white text-sm font-medium rounded-lg hover:bg-[#a9583e] flex items-center gap-2">
              <RotateCcw className="w-4 h-4" /> Refazer
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-8 flex-col sm:flex-row gap-4">
        <div>
          <h1 className="font-display text-3xl lg:text-4xl text-[#141413] tracking-tight">Simulados</h1>
          <p className="text-sm text-[#6c6a64] mt-1">9 simulados concluídos · Média 78.4</p>
        </div>
        <button className="h-10 px-4 bg-[#cc785c] text-white text-sm font-medium rounded-lg flex items-center gap-2 hover:bg-[#a9583e]">
          <Plus className="w-4 h-4" /> Montar simulado
        </button>
      </div>

      <div className="grid lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2 bg-white rounded-xl border border-[#e6dfd8] p-6" data-page-enter>
          <h3 className="font-display text-xl text-[#141413] mb-5">Histórico de simulados</h3>
          <div className="space-y-3">
            {history.map((s, i) => (
              <div key={i} className="flex items-center gap-4 p-3 rounded-lg border border-[#ebe6df] hover:bg-[#faf9f5] transition-colors group cursor-pointer">
                <div className="w-12 h-12 rounded-lg flex items-center justify-center" style={{ backgroundColor: `${s.color}15` }}>
                  <span className="font-display text-lg" style={{ color: s.color }}>{s.score}</span>
                </div>
                <div className="flex-1">
                  <p className="text-sm font-semibold text-[#141413]">{s.name}</p>
                  <p className="text-[10px] text-[#6c6a64]">{s.date} · {s.total} questões</p>
                </div>
                <button className="text-xs text-[#cc785c] font-medium hover:underline opacity-0 group-hover:opacity-100 transition-opacity">Revisar</button>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          <div className="bg-white rounded-xl border border-[#e6dfd8] p-6" data-page-enter>
            <BarChart3 className="w-5 h-5 text-[#cc785c] mb-3" />
            <h3 className="font-display text-lg text-[#141413]">Evolução média</h3>
            <p className="font-display text-3xl text-[#141413] mt-2">78.4</p>
            <p className="text-xs text-[#5db872] mt-1 flex items-center gap-1"><TrendingUp className="w-3 h-3" /> +12.4 últimos 30 dias</p>
          </div>
          <div className="bg-gradient-to-br from-[#141413] to-[#252320] rounded-xl p-6 text-white" data-page-enter>
            <Clock className="w-5 h-5 text-[#e8a55a] mb-3" />
            <h3 className="font-display text-lg">Próximo simulado</h3>
            <p className="text-sm text-white/70 mt-1">TJ-SP · 60 questões · 3h</p>
            <button onClick={startQuiz} className="mt-4 w-full h-9 bg-[#cc785c] text-white text-sm font-medium rounded-lg flex items-center justify-center gap-2 hover:bg-[#a9583e] transition-colors">
              <Play className="w-4 h-4" /> Iniciar agora
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
