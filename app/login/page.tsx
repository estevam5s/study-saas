"use client";

import { useState, FormEvent, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/lib/auth";
import { BookOpen, Mail, Lock, ArrowRight, AlertCircle, Loader2, Eye, EyeOff } from "lucide-react";
import { loadTurnstile, ensureHuman, TURNSTILE_SITE_KEY } from "@/lib/turnstile-client";

export default function LoginPage() {
  const router = useRouter();
  const { login } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);


  useEffect(() => { loadTurnstile(); }, []);
  const handleSubmit = async (e: FormEvent) => {
    if (typeof (e as any)?.preventDefault === "function") (e as any).preventDefault();
    const __h = await ensureHuman(); if (!__h.ok) { try { (setError as any)(__h.reason || "Verificação anti-robô falhou."); } catch {} return; }

    e.preventDefault();
    setError("");
    setLoading(true);
    setTimeout(() => {
      const ok = login(email, password);
      if (ok) {
        router.push("/app");
      } else {
        setError("E-mail ou senha incorretos. Tente novamente.");
        setLoading(false);
      }
    }, 700);
  };

  const fillMock = () => {
    setEmail("usuario@usuario.com");
    setPassword("usuario123");
    setError("");
  };

  return (
    <div className="min-h-screen flex">
      {/* Left brand panel */}
      <div className="hidden lg:flex lg:w-1/2 bg-[#181715] relative overflow-hidden flex-col justify-between p-12">
        <div className="absolute inset-0 dark-mesh-gradient" />
        <div className="absolute -right-20 top-20 w-96 h-96 bg-[#cc785c]/20 blur-[120px] rounded-full" />
        <div className="absolute -left-20 bottom-20 w-96 h-96 bg-[#5db8a6]/10 blur-[120px] rounded-full" />

        <div className="relative z-10 flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-lg bg-[#cc785c] flex items-center justify-center">
            <BookOpen className="w-5 h-5 text-white" />
          </div>
          <span className="font-display text-xl text-[#faf9f5] tracking-tight">StudyFlow</span>
        </div>

        <div className="relative z-10 max-w-md">
          <h1 className="font-display text-4xl text-[#faf9f5] leading-tight tracking-tight">
            Bem-vinda de volta à sua <span className="gradient-text-dark italic">jornada de aprovação</span>
          </h1>
          <p className="text-[#a09d96] mt-4 text-lg leading-relaxed">
            Cronogramas, flashcards com IA, revisão espaçada e métricas. Tudo onde você parou.
          </p>

          <div className="grid grid-cols-3 gap-3 mt-10">
            {[
              { label: "Sequência", value: "47" },
              { label: "Metas", value: "82%" },
              { label: "Nível", value: "28" },
            ].map((s, i) => (
              <div key={i} className="glass-dark rounded-xl p-4">
                <p className="text-[10px] text-[#a09d96] uppercase tracking-wide">{s.label}</p>
                <p className="font-display text-2xl text-[#faf9f5] mt-1">{s.value}</p>
              </div>
            ))}
          </div>
        </div>

        <p className="relative z-10 text-xs text-[#a09d96]">
          © 2026 StudyFlow Tecnologia Ltda.
        </p>
      </div>

      {/* Right form panel */}
      <div className="flex-1 flex items-center justify-center p-6 bg-[#faf9f5] mesh-gradient">
        <div className="w-full max-w-md">
          {/* Mobile logo */}
          <div className="lg:hidden flex items-center gap-2.5 mb-8 justify-center">
            <div className="w-9 h-9 rounded-lg bg-[#cc785c] flex items-center justify-center">
              <BookOpen className="w-5 h-5 text-white" />
            </div>
            <span className="font-display text-xl text-[#141413] tracking-tight">StudyFlow</span>
          </div>

          <div className="bg-white rounded-2xl border border-[#e6dfd8] shadow-sm p-8">
            <h2 className="font-display text-3xl text-[#141413] tracking-tight">Entrar</h2>
            <p className="text-sm text-[#6c6a64] mt-1.5">
              Acesse seu painel de estudos inteligente.
            </p>

            <form onSubmit={handleSubmit} className="space-y-5 mt-6">
              <div>
                <label className="block text-xs font-medium text-[#141413] mb-1.5">
                  E-mail
                </label>
                <div className="relative">
                  <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#8e8b82]" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="voce@email.com"
                    className="w-full h-11 pl-10 pr-4 bg-[#faf9f5] border border-[#e6dfd8] rounded-lg text-sm text-[#141413] placeholder:text-[#8e8b82] outline-none focus:border-[#cc785c] focus:ring-2 focus:ring-[#cc785c]/15 transition-all"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-[#141413] mb-1.5">
                  Senha
                </label>
                <div className="relative">
                  <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#8e8b82]" />
                  <input
                    type={showPass ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full h-11 pl-10 pr-10 bg-[#faf9f5] border border-[#e6dfd8] rounded-lg text-sm text-[#141413] placeholder:text-[#8e8b82] outline-none focus:border-[#cc785c] focus:ring-2 focus:ring-[#cc785c]/15 transition-all"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPass(!showPass)}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#8e8b82] hover:text-[#141413]"
                    aria-label="Mostrar senha"
                  >
                    {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between text-xs">
                <label className="flex items-center gap-2 text-[#6c6a64] cursor-pointer">
                  <input type="checkbox" className="w-3.5 h-3.5 rounded border-[#e6dfd8] accent-[#cc785c]" />
                  Lembrar de mim
                </label>
                <a href="#" className="text-[#cc785c] font-medium hover:underline">
                  Esqueceu a senha?
                </a>
              </div>

              {error && (
                <div className="flex items-center gap-2 p-3 bg-[#c64545]/10 border border-[#c64545]/20 rounded-lg text-xs text-[#c64545]">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  {error}
                </div>
              )}

              {TURNSTILE_SITE_KEY && (
                <div className="cf-turnstile" data-sitekey={TURNSTILE_SITE_KEY} data-theme="auto" data-language="pt-br" data-size="flexible" />
              )}
              <button
                type="submit"
                disabled={loading}
                className="w-full h-11 bg-[#cc785c] text-white text-sm font-medium rounded-lg hover:bg-[#a9583e] transition-all disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2 shadow-md hover:shadow-lg"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Entrando...
                  </>
                ) : (
                  <>
                    Entrar
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>

            {/* Mock credentials helper */}
            <div className="mt-5 p-3 bg-[#f5f0e8] border border-dotted border-[#cc785c]/30 rounded-lg">
              <p className="text-[10px] uppercase tracking-wide text-[#cc785c] font-semibold mb-1">
                Acesso de demonstração
              </p>
              <p className="text-xs text-[#6c6a64]">
                <strong className="text-[#141413]">usuario@usuario.com</strong> · senha{" "}
                <strong className="text-[#141413]">usuario123</strong>
              </p>
              <button
                onClick={fillMock}
                className="mt-2 text-xs text-[#cc785c] font-medium hover:underline"
              >
                Preencher automaticamente →
              </button>
            </div>
          </div>

          <p className="text-center text-sm text-[#6c6a64] mt-6">
            Não tem conta?{" "}
            <a href="#" className="text-[#cc785c] font-medium hover:underline">
              Criar gratuitamente
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
