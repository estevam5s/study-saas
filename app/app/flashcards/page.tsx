"use client";

import { useState, useEffect, useRef } from "react";
import anime from "animejs";
import {
  Zap,
  Plus,
  Brain,
  RotateCw,
  Sparkles,
  Layers,
  Check,
  X,
  ChevronLeft,
  ChevronRight,
  Volume2,
} from "lucide-react";
import PageShell from "@/components/app/PageShell";

const decks = [
  { name: "Direito Constitucional", cards: 248, due: 12, color: "#cc785c", progress: 78 },
  { name: "Português", cards: 186, due: 8, color: "#5db8a6", progress: 64 },
  { name: "Matemática", cards: 312, due: 15, color: "#e8a55a", progress: 52 },
  { name: "História", cards: 142, due: 6, color: "#cc785c", progress: 88 },
  { name: "Geografia", cards: 98, due: 0, color: "#5db8a6", progress: 100 },
  { name: "Direito Penal", cards: 176, due: 22, color: "#e8a55a", progress: 45 },
];

const studyCards = [
  { front: "O que é o Princípio da Legalidade?", back: "É o princípio segundo o qual toda atuação do Estado deve estar fundamentada em lei. Ninguém será obrigado a fazer ou deixar de fazer algo senão em virtude de lei.", deck: "Direito Const." },
  { front: "Defina 'Crase'.", back: "Fenômeno fonético em que duas vogais idênticas se fundem em uma só, marcado pelo acento grave (`). Ocorre principalmente na fusão da preposição 'a' com artigos/pronomes.", deck: "Português" },
  { front: "Fórmula de Bhaskara?", back: "x = (-b ± √(b² - 4ac)) / 2a, onde a, b e c são coeficientes da equação do 2º grau ax² + bx + c = 0.", deck: "Matemática" },
];

export default function FlashcardsPage() {
  const [studyMode, setStudyMode] = useState(false);
  const [cardIdx, setCardIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [known, setKnown] = useState(0);
  const [unknown, setUnknown] = useState(0);
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (studyMode && cardRef.current) {
      anime({
        targets: cardRef.current,
        opacity: [0, 1],
        translateY: [20, 0],
        scale: [0.95, 1],
        duration: 500,
        easing: "easeOutBack",
      });
    }
  }, [studyMode, cardIdx]);

  const answer = (correct: boolean) => {
    if (correct) setKnown((k) => k + 1);
    else setUnknown((u) => u + 1);

    if (cardIdx < studyCards.length - 1) {
      setTimeout(() => {
        setFlipped(false);
        setCardIdx((i) => i + 1);
      }, 200);
    } else {
      setTimeout(() => {
        setFlipped(false);
        setStudyMode(false);
        setCardIdx(0);
      }, 400);
    }
  };

  if (studyMode) {
    const card = studyCards[cardIdx];
    return (
      <div className="max-w-3xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <button
            onClick={() => setStudyMode(false)}
            className="flex items-center gap-1.5 text-sm text-[#6c6a64] hover:text-[#141413]"
          >
            <ChevronLeft className="w-4 h-4" /> Sair
          </button>
          <div className="flex items-center gap-4 text-xs">
            <span className="text-[#5db872] font-medium">✓ {known}</span>
            <span className="text-[#c64545] font-medium">✗ {unknown}</span>
            <span className="text-[#8e8b82]">{cardIdx + 1} / {studyCards.length}</span>
          </div>
        </div>

        <div className="w-full h-2 bg-[#f5f0e8] rounded-full overflow-hidden mb-6">
          <div
            className="h-full bg-gradient-to-r from-[#cc785c] to-[#e8a55a] transition-all duration-500"
            style={{ width: `${((cardIdx + 1) / studyCards.length) * 100}%` }}
          />
        </div>

        <div ref={cardRef} className="[perspective:1200px]">
          <div
            onClick={() => setFlipped(!flipped)}
            className="relative w-full min-h-[340px] cursor-pointer transition-transform duration-500 [transform-style:preserve-3d]"
            style={{ transform: flipped ? "rotateY(180deg)" : "rotateY(0deg)" }}
          >
            {/* Front */}
            <div className="absolute inset-0 bg-white rounded-2xl border border-[#e6dfd8] p-8 flex flex-col items-center justify-center [backface-visibility:hidden]">
              <span className="text-[10px] uppercase tracking-wide text-[#cc785c] font-semibold mb-4">
                Pergunta · {card.deck}
              </span>
              <p className="font-display text-2xl text-[#141413] text-center leading-snug">
                {card.front}
              </p>
              <span className="absolute bottom-4 text-xs text-[#8e8b82]">Clique para virar</span>
            </div>
            {/* Back */}
            <div className="absolute inset-0 bg-gradient-to-br from-[#141413] to-[#1f1e1b] text-white rounded-2xl p-8 flex flex-col items-center justify-center [backface-visibility:hidden]" style={{ transform: "rotateY(180deg)" }}>
              <span className="text-[10px] uppercase tracking-wide text-[#e8a55a] font-semibold mb-4">
                Resposta
              </span>
              <p className="text-base text-white/90 text-center leading-relaxed">{card.back}</p>
              <Volume2 className="absolute top-4 right-4 w-4 h-4 text-white/40 hover:text-white cursor-pointer" />
            </div>
          </div>
        </div>

        {/* Controls */}
        <div className="flex items-center justify-center gap-4 mt-8">
          <button
            onClick={() => answer(false)}
            className="w-14 h-14 rounded-full bg-white border-2 border-[#c64545]/30 text-[#c64545] flex items-center justify-center hover:bg-[#c64545] hover:text-white hover:border-[#c64545] transition-all hover:scale-110"
          >
            <X className="w-6 h-6" />
          </button>
          <button
            onClick={() => answer(true)}
            className="w-14 h-14 rounded-full bg-white border-2 border-[#5db872]/30 text-[#5db872] flex items-center justify-center hover:bg-[#5db872] hover:text-white hover:border-[#5db872] transition-all hover:scale-110"
          >
            <Check className="w-6 h-6" />
          </button>
        </div>
      </div>
    );
  }

  return (
    <PageShell
      title="Flashcards"
      subtitle="6 decks · 1.162 cartões · 63 para revisar hoje"
      action={
        <div className="flex gap-2">
          <button className="h-10 px-4 bg-white border border-[#e6dfd8] text-sm text-[#6c6a64] rounded-lg flex items-center gap-2 hover:bg-[#f5f0e8]">
            <Brain className="w-4 h-4 text-[#cc785c]" /> Gerar com IA
          </button>
          <button className="h-10 px-4 bg-[#cc785c] text-white text-sm font-medium rounded-lg flex items-center gap-2 hover:bg-[#a9583e]">
            <Plus className="w-4 h-4" /> Novo deck
          </button>
        </div>
      }
    >
      <div data-page-enter className="rounded-2xl p-6 mb-6 bg-gradient-to-br from-[#cc785c] to-[#a9583e] text-white relative overflow-hidden">
        <div className="absolute -right-8 -top-8 w-40 h-40 bg-white/10 rounded-full blur-2xl" />
        <div className="relative flex items-center justify-between flex-wrap gap-4">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-white/15 flex items-center justify-center">
              <Sparkles className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-display text-xl">Geração automática com IA</h3>
              <p className="text-sm text-white/80 mt-0.5">Envie um PDF ou texto e gere um deck completo em segundos.</p>
            </div>
          </div>
          <button className="h-10 px-5 bg-white text-[#cc785c] text-sm font-medium rounded-lg hover:bg-white/90 transition-colors">
            Criar deck com IA
          </button>
        </div>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {decks.map((d, i) => (
          <div
            key={i}
            data-page-enter
            className="bg-white rounded-xl p-5 border border-[#e6dfd8] feature-card-hover group cursor-pointer"
            onClick={() => {
              setStudyMode(true);
              setCardIdx(0);
              setKnown(0);
              setUnknown(0);
            }}
          >
            <div className="flex items-center justify-between mb-4">
              <div className="w-10 h-10 rounded-lg flex items-center justify-center transition-transform group-hover:scale-110" style={{ backgroundColor: `${d.color}15` }}>
                <Layers className="w-5 h-5" style={{ color: d.color }} />
              </div>
              {d.due > 0 ? (
                <span className="text-[10px] font-medium text-[#cc785c] bg-[#cc785c]/10 px-2 py-0.5 rounded-full">
                  {d.due} para revisar
                </span>
              ) : (
                <span className="text-[10px] font-medium text-[#5db872] bg-[#5db872]/10 px-2 py-0.5 rounded-full">
                  Em dia
                </span>
              )}
            </div>
            <h3 className="font-display text-lg text-[#141413]">{d.name}</h3>
            <p className="text-xs text-[#6c6a64] mt-1">{d.cards} cartões</p>
            <div className="mt-4">
              <div className="flex justify-between text-[10px] text-[#8e8b82] mb-1.5">
                <span>Progresso</span>
                <span>{d.progress}%</span>
              </div>
              <div className="h-1.5 bg-[#f5f0e8] rounded-full overflow-hidden">
                <div className="h-full rounded-full transition-all" style={{ width: `${d.progress}%`, backgroundColor: d.color }} />
              </div>
            </div>
            <div className="flex gap-2 mt-4">
              <button className="flex-1 h-8 text-xs font-medium text-white rounded-md transition-transform group-hover:scale-[1.02]" style={{ backgroundColor: d.color }}>
                Estudar
              </button>
              <button className="w-8 h-8 rounded-md border border-[#e6dfd8] text-[#6c6a64] flex items-center justify-center hover:bg-[#f5f0e8]">
                <RotateCw className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </PageShell>
  );
}
