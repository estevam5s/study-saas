"use client";

import { useEffect, useRef } from "react";
import anime from "animejs";
import PageHeader from "@/components/app/PageHeader";
import { ReactNode } from "react";

export default function GenericRoute({
  title,
  subtitle,
  icon: Icon,
  accent = "#cc785c",
  children,
  comingSoon = false,
}: {
  title: string;
  subtitle: string;
  icon: any;
  accent?: string;
  children?: ReactNode;
  comingSoon?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ref.current) return;
    const targets = ref.current.querySelectorAll("[data-page-enter]");
    anime({
      targets: Array.from(targets),
      translateY: [24, 0],
      opacity: [0, 1],
      duration: 700,
      delay: anime.stagger(80, { start: 100 }),
      easing: "cubicBezier(0.22,1,0.36,1)",
    });

    const progress = ref.current.querySelectorAll("[data-progress]");
    progress.forEach((p) => {
      const el = p as HTMLElement;
      const target = el.dataset.progress || "0";
      anime({
        targets: el,
        width: ["0%", `${target}%`],
        duration: 1200,
        delay: 400,
        easing: "easeOutCubic",
      });
    });
  }, []);

  if (comingSoon) {
    return (
      <div ref={ref}>
        <PageHeader title={title} subtitle={subtitle} />
        <div data-page-enter className="max-w-2xl mx-auto text-center py-20">
          <div
            className="w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-6"
            style={{ backgroundColor: `${accent}15` }}
          >
            <Icon className="w-10 h-10" style={{ color: accent }} strokeWidth={1.5} />
          </div>
          <h2 className="font-display text-3xl text-[#141413] tracking-tight">
            Em construção
          </h2>
          <p className="text-[#6c6a64] mt-3 max-w-md mx-auto leading-relaxed">
            Esta seção está sendo finalizada com recursos avançados e animações exclusivas.
            Em breve disponível no seu painel.
          </p>
          <div className="inline-flex items-center gap-2 mt-6 px-4 py-2 bg-[#f5f0e8] rounded-full text-xs text-[#6c6a64]">
            <span className="w-2 h-2 rounded-full bg-[#e8a55a] animate-pulse" />
            Em desenvolvimento
          </div>
        </div>
      </div>
    );
  }

  return (
    <div ref={ref}>
      <PageHeader title={title} subtitle={subtitle} />
      {children || (
        <div className="grid lg:grid-cols-3 gap-4">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} data-page-enter className="bg-white rounded-xl p-6 border border-[#e6dfd8]">
              <div
                className="w-10 h-10 rounded-lg flex items-center justify-center mb-3"
                style={{ backgroundColor: `${accent}15` }}
              >
                <Icon className="w-5 h-5" style={{ color: accent }} strokeWidth={1.5} />
              </div>
              <h3 className="font-display text-lg text-[#141413]">Bloco {i + 1}</h3>
              <p className="text-xs text-[#6c6a64] mt-1.5 leading-relaxed">
                Conteúdo detalhado desta seção com métricas, ações e integrações relacionadas a {title.toLowerCase()}.
              </p>
              <div className="mt-4">
                <div className="flex justify-between text-[10px] text-[#8e8b82] mb-1.5">
                  <span>Progresso</span>
                  <span>{[45, 62, 78, 38, 88, 55][i]}%</span>
                </div>
                <div className="h-1.5 bg-[#f5f0e8] rounded-full overflow-hidden">
                  <div
                    data-progress={[45, 62, 78, 38, 88, 55][i]}
                    className="h-full rounded-full"
                    style={{ width: "0%", backgroundColor: accent }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
