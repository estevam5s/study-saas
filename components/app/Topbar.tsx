"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/lib/auth";
import { Menu, Bell, Search, ChevronDown, LogOut, Settings, User } from "lucide-react";

export default function Topbar({ onMenuClick }: { onMenuClick: () => void }) {
  const { user, logout } = useAuth();
  const router = useRouter();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    router.push("/login");
  };

  return (
    <header className="sticky top-0 z-30 h-16 bg-[#faf9f5]/90 backdrop-blur-md border-b border-[#e6dfd8] flex items-center justify-between px-4 lg:px-6">
      <div className="flex items-center gap-3">
        <button
          onClick={onMenuClick}
          className="lg:hidden p-2 rounded-lg text-[#6c6a64] hover:bg-[#efe9de]"
          aria-label="Abrir menu"
        >
          <Menu className="w-5 h-5" />
        </button>
        <div className="relative hidden sm:block">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#8e8b82]" />
          <input
            placeholder="Buscar disciplinas, flashcards, simulados..."
            className="w-64 lg:w-80 h-9 pl-9 pr-4 bg-white border border-[#e6dfd8] rounded-lg text-sm text-[#141413] placeholder:text-[#8e8b82] outline-none focus:border-[#cc785c]/50 focus:ring-2 focus:ring-[#cc785c]/10 transition-all"
          />
        </div>
      </div>

      <div className="flex items-center gap-3">
        <button className="relative p-2 rounded-lg text-[#6c6a64] hover:bg-[#efe9de]" aria-label="Notificações">
          <Bell className="w-5 h-5" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-[#cc785c]" />
        </button>

        <div className="relative">
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="flex items-center gap-2 p-1.5 rounded-lg hover:bg-[#efe9de] transition-colors"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={user?.avatar}
              alt={user?.name}
              className="w-8 h-8 rounded-full object-cover"
            />
            <div className="hidden sm:block text-left">
              <p className="text-xs font-semibold text-[#141413] leading-tight">{user?.name}</p>
              <p className="text-[10px] text-[#6c6a64]">Plano {user?.plan}</p>
            </div>
            <ChevronDown className="w-3.5 h-3.5 text-[#6c6a64]" />
          </button>

          {menuOpen && (
            <div className="absolute right-0 top-full mt-2 w-56 bg-white rounded-xl border border-[#e6dfd8] shadow-lg py-2 z-50">
              <div className="px-3 py-2 border-b border-[#ebe6df]">
                <p className="text-sm font-semibold text-[#141413]">{user?.name}</p>
                <p className="text-xs text-[#6c6a64]">{user?.email}</p>
              </div>
              <button className="w-full flex items-center gap-2 px-3 py-2 text-sm text-[#3d3d3a] hover:bg-[#f5f0e8]">
                <User className="w-4 h-4" /> Meu perfil
              </button>
              <button className="w-full flex items-center gap-2 px-3 py-2 text-sm text-[#3d3d3a] hover:bg-[#f5f0e8]">
                <Settings className="w-4 h-4" /> Configurações
              </button>
              <div className="border-t border-[#ebe6df] mt-1 pt-1">
                <button
                  onClick={handleLogout}
                  className="w-full flex items-center gap-2 px-3 py-2 text-sm text-[#c64545] hover:bg-[#c64545]/8"
                >
                  <LogOut className="w-4 h-4" /> Sair
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
