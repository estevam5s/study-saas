"use client";

import { motion } from "framer-motion";
import {
  Calendar,
  CalendarDays,
  CalendarRange,
  Layers,
  BookOpen,
  Target,
  Trophy,
  Repeat,
  RefreshCw,
  Zap,
  Brain,
  Sparkles,
  Network,
  MessageSquare,
  FileText,
  ListChecks,
  Timer,
  History,
  BarChart3,
  TrendingUp,
  FileBarChart,
  ClipboardCheck,
  Award,
  Medal,
  Bell,
  Smartphone,
  WifiOff,
  Cloud,
  RefreshCcw,
  Share2,
  Download,
  Upload,
  Lock,
  ShieldCheck,
  KeyRound,
} from "lucide-react";
import { useScrollReveal } from "@/hooks/use-anime";

const features = [
  // Planejamento
  { icon: Calendar, category: "Planejamento", title: "Cronograma Inteligente", desc: "A IA monta e reorganiza seu cronograma com base em metas, prazos e desempenho." },
  { icon: CalendarDays, category: "Planejamento", title: "Agenda de Estudos", desc: "Visualize e planeje sua rotina diária com blocos de tempo otimizados." },
  { icon: Calendar, category: "Planejamento", title: "Planejamento Diário", desc: "Distribua conteúdos e revisões automaticamente para cada dia da semana." },
  { icon: CalendarRange, category: "Planejamento", title: "Planejamento Semanal e Mensal", desc: "Tenha visão macro e micro dos seus estudos em escalas de 7 e 30 dias." },

  // Organização
  { icon: Layers, category: "Organização", title: "Disciplinas e Matérias", desc: "Estruture tudo hierarquicamente: disciplinas, matérias, assuntos e módulos." },
  { icon: BookOpen, category: "Organização", title: "Cursos e Objetivos", desc: "Agrupe estudos por curso, concurso, vestibular, prova ou certificação." },
  { icon: Target, category: "Organização", title: "Organização por Objetivos", desc: "Concursos, vestibulares, ENEM, certificações e pós-graduação em um só lugar." },

  // Revisão
  { icon: Repeat, category: "Revisão", title: "Revisão Espaçada", desc: "Algoritmo SM-2 que agenda revisões no momento ótimo de memória." },
  { icon: RefreshCw, category: "Revisão", title: "Revisão Inteligente", desc: "Prioriza conteúdos que você mais esquece para maximizar retenção." },
  { icon: Zap, category: "Revisão", title: "Flashcards", desc: "Crie, estude e marque o nível de lembrança com cartões flip animados." },

  // IA
  { icon: Sparkles, category: "Inteligência Artificial", title: "Flashcards com IA", desc: "Gere decks completos a partir de PDFs, anotações ou textos em segundos." },
  { icon: FileText, category: "Inteligência Artificial", title: "Resumos com IA", desc: "Conteúdos longos viram resumos estruturados com pontos-chave." },
  { icon: Network, category: "Inteligência Artificial", title: "Mapas Mentais com IA", desc: "Geração visual de mapas mentais conectando conceitos automaticamente." },
  { icon: MessageSquare, category: "Inteligência Artificial", title: "Tira-dúvidas com IA", desc: "Converse com a IA para esclarecer qualquer conteúdo, 24h por dia." },
  { icon: Brain, category: "Inteligência Artificial", title: "Explicação de Conteúdos", desc: "Peça explicações em diferentes níveis de profundidade e didática." },
  { icon: ListChecks, category: "Inteligência Artificial", title: "Geração de Questões", desc: "Crie listas personalizadas por dificuldade, assunto e estilo de prova." },
  { icon: Target, category: "Inteligência Artificial", title: "Planos de Estudo com IA", desc: "Monte planos completos informando objetivo, prazo e tempo disponível." },
  { icon: RefreshCcw, category: "Inteligência Artificial", title: "Reorganização de Cronograma", desc: "A IA recalibra seu cronograma quando você atrasa ou adianta estudos." },

  // Metas e Produtividade
  { icon: Target, category: "Metas", title: "Metas de Estudo", desc: "Defina metas diárias, semanais, mensais e anuais por matéria ou objetivo." },
  { icon: Timer, category: "Produtividade", title: "Pomodoro e Temporizador", desc: "Foco com ciclos de Pomodoro configuráveis e sessões integradas ao histórico." },
  { icon: History, category: "Produtividade", title: "Histórico Completo", desc: "Cada minuto estudado é registrado e disponível em relatórios detalhados." },

  // Métricas
  { icon: BarChart3, category: "Métricas", title: "Estatísticas e Analytics", desc: "Veja tempo de estudo, assuntos mais estudados, taxa de revisão e foco." },
  { icon: TrendingUp, category: "Métricas", title: "Dashboard Inteligente", desc: "Painel central com indicadores, gráficos e previsão de evolução." },
  { icon: FileBarChart, category: "Métricas", title: "Relatórios e Desempenho", desc: "Exporte relatórios por período, matéria ou objetivo para acompanhar sua jornada." },

  // Provas
  { icon: ClipboardCheck, category: "Provas", title: "Simulados", desc: "Monte simulados personalizados com correção automática e estatísticas." },
  { icon: ListChecks, category: "Provas", title: "Banco de Questões", desc: "Milhares de questões organizadas por banca, assunto, ano e dificuldade." },
  { icon: Check, category: "Provas", title: "Correção Automática", desc: "Gabaritos comentados e análise de erros para cada questão respondida." },

  // Gamificação
  { icon: Trophy, category: "Gamificação", title: "Ranking e Conquistas", desc: "Compete com outros estudantes e desbloqueia conquistas por sequência." },
  { icon: Award, category: "Gamificação", title: "Sistema de Níveis", desc: "Evolua de nível estudando e completando metas para manter a motivação." },
  { icon: Medal, category: "Gamificação", title: "Medalhas", desc: "Reconhecimentos visuais por marcos, sequências e domínios de conteúdo." },

  // Sistema
  { icon: Bell, category: "Sistema", title: "Notificações e Calendário", desc: "Lembretes inteligentes de revisão, metas e simulados integrados ao calendário." },
  { icon: Smartphone, category: "Sistema", title: "PWA e Multi-dispositivos", desc: "Instale como app, sincronize entre celular, tablet e notebook em tempo real." },
  { icon: WifiOff, category: "Sistema", title: "Modo Offline", desc: "Estude sem internet. Tudo é sincronizado assim que a conexão volta." },
  { icon: Cloud, category: "Sistema", title: "Backup e Sincronização", desc: "Backup automático e contínuo. Nunca perca seu progresso." },
  { icon: Share2, category: "Sistema", title: "Compartilhamento", desc: "Compartilhe cronogramas, flashcards e simulados com grupos de estudo." },
  { icon: Download, category: "Sistema", title: "Exportação e Importação", desc: "Exporte e importe materiais em PDF, CSV e formatos abertos." },

  // Segurança
  { icon: Lock, category: "Segurança", title: "Criptografia", desc: "Seus dados são criptografados em trânsito e em repouso, sempre." },
  { icon: ShieldCheck, category: "Segurança", title: "Privacidade", desc: "Seus dados nunca são vendidos. Controle total sobre o que é compartilhado." },
  { icon: KeyRound, category: "Segurança", title: "Segurança de Conta", desc: "Autenticação robusta, auditoria de sessões e recuperação segura." },
];

function Check({ className }: { className?: string }) {
  return <ClipboardCheck className={className} />;
}

function CategorySection({
  category,
  items,
}: {
  category: string;
  items: typeof features;
}) {
  const ref = useScrollReveal<HTMLDivElement>({ translateY: 40, stagger: 60 });
  return (
    <div ref={ref} data-reveal-group>
      <motion.h3
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="font-display text-2xl text-[#141413] mb-6 flex items-center gap-3"
      >
        <span className="w-8 h-px bg-[#cc785c]" />
        {category}
      </motion.h3>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {items.map((f, i) => {
          const Icon = f.icon;
          return (
            <div
              key={`${category}-${i}`}
              data-reveal-item
              className="group bg-white rounded-xl p-5 border border-[#e6dfd8] feature-card-hover"
            >
              <div className="w-10 h-10 rounded-lg bg-[#f5f0e8] flex items-center justify-center mb-3 group-hover:bg-[#cc785c]/10 transition-colors">
                <Icon
                  className="w-5 h-5 text-[#cc785c] group-hover:scale-110 transition-transform"
                  strokeWidth={1.5}
                />
              </div>
              <h4 className="font-display text-lg text-[#141413] mb-1.5">{f.title}</h4>
              <p className="text-xs text-[#6c6a64] leading-relaxed">{f.desc}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}

const categories = Array.from(new Set(features.map((f) => f.category)));

export default function Features() {
  const headRef = useScrollReveal<HTMLDivElement>({ translateY: 30, blur: true });
  return (
    <section id="recursos" className="section-padding bg-[#faf9f5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          ref={headRef}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#cc785c]">
            Recursos
          </span>
          <h2 className="font-display text-4xl lg:text-5xl text-[#141413] mt-3 tracking-tight">
            Tudo que você precisa para <span className="italic gradient-text">estudar melhor</span>
          </h2>
          <p className="text-[#6c6a64] mt-4 text-lg leading-relaxed">
            Mais de 35 recursos integrados em uma única plataforma inteligente. Nada de
            apps separados, nada de processos manuais.
          </p>
        </div>

        <div className="space-y-14">
          {categories.map((category) => (
            <CategorySection
              key={category}
              category={category}
              items={features.filter((f) => f.category === category)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
