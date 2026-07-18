"use client";

import { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import anime from "animejs";
import {
  LayoutDashboard,
  Calendar,
  CalendarDays,
  CalendarRange,
  Layers,
  BookOpen,
  Target,
  Zap,
  Brain,
  Repeat,
  FileText,
  Network,
  ListChecks,
  ClipboardCheck,
  FileBarChart,
  BarChart3,
  TrendingUp,
  History,
  Timer,
  Trophy,
  Award,
  Medal,
  Bell,
  Smartphone,
  Cloud,
  Share2,
  Download,
  Lock,
  ShieldCheck,
  Settings,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  BookMarked,
  Search,
  Crown,
  Sparkles,
  PanelLeftClose,
  PanelLeft,
  X,
  Flame,
} from "lucide-react";

type NavItem = {
  label: string;
  href: string;
  icon: any;
  badge?: string;
  badgeColor?: string;
};

type NavSection = {
  title: string;
  items: NavItem[];
};

const sections: NavSection[] = [
  {
    title: "Visão Geral",
    items: [
      { label: "Dashboard", href: "/app", icon: LayoutDashboard },
      { label: "Cronograma", href: "/app/cronograma", icon: Calendar },
      { label: "Agenda", href: "/app/agenda", icon: CalendarDays },
      { label: "Calendário", href: "/app/calendario", icon: CalendarRange },
    ],
  },
  {
    title: "Organização",
    items: [
      { label: "Disciplinas", href: "/app/disciplinas", icon: Layers },
      { label: "Matérias", href: "/app/materias", icon: BookOpen },
      { label: "Cursos", href: "/app/cursos", icon: BookMarked },
      { label: "Objetivos", href: "/app/objetivos", icon: Target },
    ],
  },
  {
    title: "Revisão & IA",
    items: [
      { label: "Flashcards", href: "/app/flashcards", icon: Zap, badge: "IA", badgeColor: "#e8a55a" },
      { label: "Revisão Espaçada", href: "/app/revisao", icon: Repeat, badge: "63", badgeColor: "#cc785c" },
      { label: "TutorIA", href: "/app/tutor-ia", icon: Brain, badge: "IA", badgeColor: "#e8a55a" },
      { label: "Resumos", href: "/app/resumos", icon: FileText, badge: "IA", badgeColor: "#e8a55a" },
      { label: "Mapas Mentais", href: "/app/mapas", icon: Network, badge: "IA", badgeColor: "#e8a55a" },
      { label: "Gerar Questões", href: "/app/gerar-questoes", icon: ListChecks, badge: "IA", badgeColor: "#e8a55a" },
    ],
  },
  {
    title: "Provas & Questões",
    items: [
      { label: "Simulados", href: "/app/simulados", icon: ClipboardCheck },
      { label: "Banco de Questões", href: "/app/banco-questoes", icon: ListChecks },
      { label: "Resultados", href: "/app/resultados", icon: FileBarChart },
    ],
  },
  {
    title: "Métricas",
    items: [
      { label: "Estatísticas", href: "/app/estatisticas", icon: BarChart3 },
      { label: "Evolução", href: "/app/evolucao", icon: TrendingUp },
      { label: "Relatórios", href: "/app/relatorios", icon: FileBarChart },
      { label: "Histórico", href: "/app/historico", icon: History },
    ],
  },
  {
    title: "Produtividade",
    items: [
      { label: "Pomodoro", href: "/app/pomodoro", icon: Timer },
      { label: "Metas", href: "/app/metas", icon: Target },
      { label: "Gamificação", href: "/app/gamificacao", icon: Trophy },
      { label: "Conquistas", href: "/app/conquistas", icon: Award },
      { label: "Medalhas", href: "/app/medalhas", icon: Medal },
    ],
  },
  {
    title: "Sistema",
    items: [
      { label: "Notificações", href: "/app/notificacoes", icon: Bell, badge: "3", badgeColor: "#cc785c" },
      { label: "Dispositivos", href: "/app/dispositivos", icon: Smartphone },
      { label: "Offline & Sync", href: "/app/sync", icon: Cloud },
      { label: "Compartilhar", href: "/app/compartilhar", icon: Share2 },
      { label: "Importar / Exportar", href: "/app/importar", icon: Download },
    ],
  },
  {
    title: "Conta",
    items: [
      { label: "Segurança", href: "/app/seguranca", icon: Lock },
      { label: "Privacidade", href: "/app/privacidade", icon: ShieldCheck },
      { label: "Configurações", href: "/app/configuracoes", icon: Settings },
    ],
  },
];

export default function Sidebar({
  mobileOpen,
  setMobileOpen,
}: {
  mobileOpen: boolean;
  setMobileOpen: (v: boolean) => void;
}) {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);
  const [expanded, setExpanded] = useState<Record<string, boolean>>({
    "Visão Geral": true,
    "Revisão & IA": true,
    "Métricas": true,
  });
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    if (!query.trim()) return sections;
    const q = query.toLowerCase();
    return sections
      .map((s) => ({
        ...s,
        items: s.items.filter((it) => it.label.toLowerCase().includes(q)),
      }))
      .filter((s) => s.items.length > 0);
  }, [query]);

  useEffect(() => {
    const targets = document.querySelectorAll("[data-sidebar-item]");
    if (targets.length === 0) return;
    anime({
      targets: Array.from(targets),
      translateX: [-16, 0],
      opacity: [0, 1],
      duration: 400,
      delay: anime.stagger(25, { start: 60 }),
      easing: "easeOutExpo",
    });
  }, [collapsed, query]);

  const toggleSection = (title: string) =>
    setExpanded((prev) => ({ ...prev, [title]: !prev[title] }));

  const isExactActive = (href: string) => {
    if (href === "/app") return pathname === "/app";
    return pathname === href || pathname.startsWith(href + "/");
  };

  return (
    <>
      {/* Mobile overlay */}
      {mobileOpen && (
        <div
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 lg:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      <aside
        className={`${
          collapsed ? "lg:w-[68px]" : "lg:w-72"
        } w-72 fixed lg:sticky top-0 left-0 h-screen z-50 lg:z-30 bg-[#141413] flex flex-col transition-all duration-300 ease-out border-r border-white/5 ${
          mobileOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        }`}
      >
        {/* Brand header */}
        <div className="h-16 flex items-center justify-between px-4 border-b border-white/5 shrink-0">
          <Link href="/app" className="flex items-center gap-2.5 overflow-hidden">
            <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-[#cc785c] to-[#a9583e] flex items-center justify-center shrink-0 shadow-lg shadow-[#cc785c]/20">
              <BookOpen className="w-4.5 h-4.5 text-white" strokeWidth={2} />
            </div>
            {!collapsed && (
              <span className="font-display text-lg text-[#faf9f5] tracking-tight whitespace-nowrap">
                StudyFlow
              </span>
            )}
          </Link>
          <button
            onClick={() => setMobileOpen(false)}
            className="lg:hidden text-white/60 hover:text-white p-1.5 rounded-md hover:bg-white/5"
            aria-label="Fechar menu"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Search */}
        {!collapsed && (
          <div className="p-3 border-b border-white/5">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-white/40" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Buscar no painel..."
                className="w-full h-9 pl-8 pr-3 bg-white/5 border border-white/5 rounded-lg text-xs text-[#faf9f5] placeholder:text-white/35 outline-none focus:border-[#cc785c]/40 focus:bg-white/[0.07] transition-all"
              />
              <kbd className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[9px] text-white/30 bg-white/5 px-1.5 py-0.5 rounded">⌘K</kbd>
            </div>
          </div>
        )}

        {/* Nav */}
        <nav className="flex-1 overflow-y-auto px-3 py-3 sidebar-scroll">
          {filtered.map((section) => {
            const isExpanded = query.trim() ? true : expanded[section.title] ?? false;
            return (
              <div key={section.title} className="mb-4" data-sidebar-item>
                <button
                  onClick={() => toggleSection(section.title)}
                  className={`w-full flex items-center justify-between px-2 py-1.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-white/35 hover:text-white/60 transition-colors ${
                    collapsed ? "lg:justify-center lg:py-2" : ""
                  }`}
                >
                  <span className={collapsed ? "lg:hidden" : ""}>{section.title}</span>
                  {!collapsed && (
                    <ChevronDown
                      className={`w-3 h-3 transition-transform duration-200 ${isExpanded ? "rotate-180" : ""}`}
                    />
                  )}
                </button>

                {(isExpanded || collapsed) && (
                  <div className="mt-1 space-y-0.5">
                    {section.items.map((item) => {
                      const Icon = item.icon;
                      const active = isExactActive(item.href);
                      return (
                        <Link
                          key={item.href}
                          href={item.href}
                          onClick={() => setMobileOpen(false)}
                          className={`group relative flex items-center gap-3 px-2.5 py-2 rounded-lg text-[13px] transition-all ${
                            active
                              ? "bg-[#cc785c]/15 text-[#faf9f5]"
                              : "text-white/50 hover:text-white hover:bg-white/[0.06]"
                          } ${collapsed ? "lg:justify-center lg:px-0" : ""}`}
                          title={collapsed ? item.label : undefined}
                        >
                          {active && !collapsed && (
                            <span className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-5 bg-[#cc785c] rounded-full" />
                          )}
                          <Icon
                            className={`w-4 h-4 shrink-0 transition-transform ${active ? "text-[#cc785c]" : ""} group-hover:scale-110`}
                            strokeWidth={1.75}
                          />
                          {!collapsed && <span className="truncate flex-1">{item.label}</span>}
                          {!collapsed && item.badge && (
                            <span
                              className="text-[9px] px-1.5 py-0.5 rounded-full font-semibold shrink-0"
                              style={{
                                backgroundColor: `${item.badgeColor}25`,
                                color: item.badgeColor,
                              }}
                            >
                              {item.badge}
                            </span>
                          )}
                        </Link>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        {/* Streak card (only when expanded) */}
        {!collapsed && (
          <div className="px-3 pb-3">
            <div className="rounded-xl bg-gradient-to-br from-[#cc785c]/20 to-[#e8a55a]/10 border border-[#cc785c]/20 p-3">
              <div className="flex items-center gap-2 mb-2">
                <Flame className="w-4 h-4 text-[#e8a55a]" />
                <span className="text-xs font-semibold text-[#faf9f5]">Sequência</span>
              </div>
              <div className="flex items-end justify-between">
                <span className="font-display text-2xl text-[#faf9f5]">47</span>
                <span className="text-[10px] text-white/50">dias seguidos</span>
              </div>
              <div className="flex gap-1 mt-2">
                {Array.from({ length: 7 }).map((_, i) => (
                  <div
                    key={i}
                    className={`flex-1 h-1.5 rounded-full ${i < 6 ? "bg-[#e8a55a]" : "bg-white/10"}`}
                  />
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Plan / Upgrade card */}
        {!collapsed && (
          <div className="px-3 pb-3">
            <Link
              href="/precos"
              className="block rounded-xl bg-white/[0.04] border border-white/5 p-3 hover:border-[#cc785c]/30 hover:bg-white/[0.07] transition-all group"
            >
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#e8a55a] to-[#cc785c] flex items-center justify-center shrink-0">
                  <Crown className="w-4 h-4 text-white" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-semibold text-[#faf9f5]">Plano Pro</p>
                  <p className="text-[10px] text-white/40">Renova em 23 dias</p>
                </div>
                <Sparkles className="w-3.5 h-3.5 text-[#e8a55a] group-hover:scale-110 transition-transform" />
              </div>
            </Link>
          </div>
        )}

        {/* Collapse toggle (desktop) */}
        <div className="hidden lg:flex border-t border-white/5 p-2 shrink-0">
          <button
            onClick={() => setCollapsed(!collapsed)}
            className="w-full flex items-center justify-center gap-2 py-2 text-xs text-white/50 hover:text-white hover:bg-white/5 rounded-lg transition-colors"
            aria-label={collapsed ? "Expandir sidebar" : "Recolher sidebar"}
          >
            {collapsed ? (
              <PanelLeft className="w-4 h-4" />
            ) : (
              <>
                <PanelLeftClose className="w-4 h-4" />
                <span>Recolher painel</span>
              </>
            )}
          </button>
        </div>
      </aside>
    </>
  );
}
