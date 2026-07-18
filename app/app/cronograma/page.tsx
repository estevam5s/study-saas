"use client";

import { Calendar, Plus, Clock, ChevronLeft, ChevronRight, Filter } from "lucide-react";
import PageShell from "@/components/app/PageShell";

const weekDays = ["Seg", "Ter", "Qua", "Qui", "Sex", "Sáb", "Dom"];
const schedule = [
  { day: 0, blocks: [{ subj: "Direito Const.", color: "#cc785c", start: "08:00", dur: 90 }, { subj: "Português", color: "#5db8a6", start: "14:00", dur: 60 }] },
  { day: 1, blocks: [{ subj: "Matemática", color: "#e8a55a", start: "09:00", dur: 120 }] },
  { day: 2, blocks: [{ subj: "Revisão", color: "#cc785c", start: "07:00", dur: 45 }, { subj: "História", color: "#5db8a6", start: "15:00", dur: 60 }] },
  { day: 3, blocks: [{ subj: "Simulado", color: "#e8a55a", start: "08:00", dur: 180 }] },
  { day: 4, blocks: [{ subj: "Geografia", color: "#cc785c", start: "10:00", dur: 60 }, { subj: "Flashcards", color: "#5db8a6", start: "16:00", dur: 30 }] },
  { day: 5, blocks: [{ subj: "Repouso", color: "#8e8b82", start: "—", dur: 0 }] },
  { day: 6, blocks: [{ subj: "Planejamento", color: "#cc785c", start: "19:00", dur: 30 }] },
];

export default function CronogramaPage() {
  return (
    <PageShell
      title="Cronograma"
      subtitle="Semana de 20 a 26 de julho de 2026"
      action={
        <div className="flex gap-2">
          <button className="h-10 px-3 bg-white border border-[#e6dfd8] text-sm text-[#6c6a64] rounded-lg flex items-center gap-1.5 hover:bg-[#f5f0e8]">
            <Filter className="w-4 h-4" /> Filtrar
          </button>
          <button className="h-10 px-4 bg-[#cc785c] text-white text-sm font-medium rounded-lg flex items-center gap-2 hover:bg-[#a9583e]">
            <Plus className="w-4 h-4" /> Novo bloco
          </button>
        </div>
      }
    >
      <div className="bg-white rounded-xl border border-[#e6dfd8] p-6" data-page-enter>
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-2">
            <button className="w-8 h-8 rounded-lg border border-[#e6dfd8] flex items-center justify-center hover:bg-[#f5f0e8]">
              <ChevronLeft className="w-4 h-4 text-[#6c6a64]" />
            </button>
            <button className="w-8 h-8 rounded-lg border border-[#e6dfd8] flex items-center justify-center hover:bg-[#f5f0e8]">
              <ChevronRight className="w-4 h-4 text-[#6c6a64]" />
            </button>
            <span className="text-sm font-medium text-[#141413] ml-2">Julho 2026</span>
          </div>
          <div className="flex gap-1">
            {["Hoje", "Semana", "Mês"].map((t, i) => (
              <span key={i} className={`text-xs px-3 py-1.5 rounded-md ${i === 1 ? "bg-[#cc785c] text-white" : "bg-[#f5f0e8] text-[#6c6a64]"}`}>{t}</span>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-7 gap-2">
          {weekDays.map((day, i) => (
            <div key={i} className="text-center pb-2 border-b border-[#ebe6df]">
              <span className="text-xs text-[#8e8b82]">{day}</span>
              <div className="font-display text-lg text-[#141413] mt-0.5">{20 + i}</div>
            </div>
          ))}
          {schedule.map((d, i) => (
            <div key={i} className={`min-h-[200px] rounded-lg p-2 space-y-2 ${i === 2 ? "bg-[#cc785c]/5 ring-1 ring-[#cc785c]/20" : "bg-[#faf9f5]"}`}>
              {d.blocks.map((b, j) => (
                <div key={j} className="rounded-md p-2 text-white text-[10px] leading-tight" style={{ backgroundColor: b.color }}>
                  <p className="font-semibold">{b.subj}</p>
                  <p className="opacity-80 mt-0.5">{b.start} · {b.dur}min</p>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-4 mt-6">
        <div className="bg-white rounded-xl border border-[#e6dfd8] p-6" data-page-enter>
          <Clock className="w-5 h-5 text-[#cc785c] mb-3" />
          <h3 className="font-display text-lg text-[#141413]">Carga semanal</h3>
          <p className="font-display text-3xl text-[#141413] mt-2">32h</p>
          <p className="text-xs text-[#6c6a64] mt-1">Distribuídas em 7 dias</p>
        </div>
        <div className="bg-white rounded-xl border border-[#e6dfd8] p-6" data-page-enter>
          <Calendar className="w-5 h-5 text-[#5db8a6] mb-3" />
          <h3 className="font-display text-lg text-[#141413]">Próximo simulado</h3>
          <p className="font-display text-3xl text-[#141413] mt-2">Qui</p>
          <p className="text-xs text-[#6c6a64] mt-1">TJ-SP · 60 questões</p>
        </div>
        <div className="bg-white rounded-xl border border-[#e6dfd8] p-6" data-page-enter>
          <Calendar className="w-5 h-5 text-[#e8a55a] mb-3" />
          <h3 className="font-display text-lg text-[#141413]">Revisões agendadas</h3>
          <p className="font-display text-3xl text-[#141413] mt-2">14</p>
          <p className="text-xs text-[#6c6a64] mt-1">Para esta semana</p>
        </div>
      </div>
    </PageShell>
  );
}
