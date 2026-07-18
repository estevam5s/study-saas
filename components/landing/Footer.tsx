"use client";

import Link from "next/link";
import { useTheme } from "next-themes";
import {
  BookOpen,
  Sun,
  Moon,
  ArrowUp,
  Mail,
  Twitter,
  Instagram,
  Linkedin,
  Youtube,
  Facebook,
  Heart,
  MessageCircle,
} from "lucide-react";

const navigation = {
  categories: [
    {
      sections: [
        {
          id: "produto",
          name: "Produto",
          items: [
            { name: "Recursos", href: "#recursos" },
            { name: "Inteligência Artificial", href: "#ia" },
            { name: "Preços", href: "#precos" },
            { name: "Demonstração", href: "#demo" },
          ],
        },
        {
          id: "solucoes",
          name: "Soluções",
          items: [
            { name: "Concursos", href: "#" },
            { name: "ENEM & Vestibular", href: "#" },
            { name: "Universitários", href: "#" },
            { name: "Certificações", href: "#" },
          ],
        },
        {
          id: "empresa",
          name: "Empresa",
          items: [
            { name: "Sobre nós", href: "#" },
            { name: "Blog", href: "#" },
            { name: "Carreiras", href: "#" },
            { name: "Contato", href: "#" },
          ],
        },
        {
          id: "recursos",
          name: "Recursos",
          items: [
            { name: "Central de ajuda", href: "#" },
            { name: "Comunidade", href: "#" },
            { name: "API & Docs", href: "#" },
            { name: "Status", href: "#" },
          ],
        },
        {
          id: "legal",
          name: "Legal",
          items: [
            { name: "Termos de uso", href: "#" },
            { name: "Privacidade", href: "#" },
            { name: "Cookies", href: "#" },
            { name: "LGPD", href: "#" },
          ],
        },
        {
          id: "social",
          name: "Social",
          items: [
            { name: "Instagram", href: "#" },
            { name: "X / Twitter", href: "#" },
            { name: "LinkedIn", href: "#" },
            { name: "YouTube", href: "#" },
          ],
        },
      ],
    },
  ],
};

const Underline =
  "hover:-translate-y-1 border border-dotted rounded-xl p-2.5 transition-transform ";

function handleScrollTop() {
  window.scroll({ top: 0, behavior: "smooth" });
}

function ThemeToggle() {
  const { setTheme } = useTheme();
  return (
    <div className="flex items-center justify-center">
      <div className="flex items-center rounded-full border border-dotted border-[#cc785c]/30 p-1">
        <button
          onClick={() => setTheme("light")}
          className="mr-2 rounded-full p-2 bg-[#cc785c] text-white hover:bg-[#a9583e] transition-colors"
          aria-label="Tema claro"
        >
          <Sun className="h-4 w-4" strokeWidth={1.5} />
        </button>
        <button
          type="button"
          onClick={handleScrollTop}
          className="px-2 text-[#6c6a64] hover:text-[#141413] transition-colors"
          aria-label="Voltar ao topo"
        >
          <ArrowUp className="h-3 w-3" />
        </button>
        <button
          onClick={() => setTheme("dark")}
          className="ml-2 rounded-full p-2 text-[#6c6a64] hover:text-[#141413] hover:bg-[#efe9de] transition-colors"
          aria-label="Tema escuro"
        >
          <Moon className="h-4 w-4" strokeWidth={1.5} />
        </button>
      </div>
    </div>
  );
}

export default function Footer() {
  return (
    <footer className="bg-[#faf9f5] border-t border-dotted border-[#cc785c]/30 px-2">
      {/* Brand + description */}
      <div className="relative mx-auto grid max-w-7xl items-center justify-center gap-6 p-10 pb-0 md:flex">
        <Link href="/" className="flex items-center justify-center">
          <div className="w-9 h-9 rounded-lg bg-[#cc785c] flex items-center justify-center">
            <BookOpen className="w-4 h-4 text-white" />
          </div>
        </Link>
        <p className="bg-transparent text-center text-xs leading-relaxed text-[#6c6a64] md:text-left max-w-2xl">
          Bem-vindo à StudyFlow, onde organização encontra inteligência. Somos obcecados por
          transformar a rotina caótica de estudos em um sistema claro, mensurável e eficiente.
          Acreditamos no poder do método para contar histórias de aprovação e construir
          conexões duradouras com o conhecimento. A StudyFlow é uma plataforma feita por
          estudantes, para estudantes — qualidade acima de quantidade.
        </p>
      </div>

      {/* Navigation */}
      <div className="mx-auto max-w-7xl px-6 py-10">
        <div className="border-b border-dotted border-[#cc785c]/20" />
        <div className="py-10">
          {navigation.categories.map((category) => (
            <div
              key="nav"
              className="grid grid-cols-2 flex-row justify-between gap-6 gap-y-8 leading-6 md:flex md:flex-wrap"
            >
              {category.sections.map((section) => (
                <div key={section.id} className="min-w-[120px]">
                  <h4 className="text-[10px] font-semibold uppercase tracking-[0.15em] text-[#cc785c] mb-3">
                    {section.name}
                  </h4>
                  <ul role="list" className="flex flex-col space-y-2">
                    {section.items.map((item) => (
                      <li key={item.name} className="flow-root">
                        <Link
                          href={item.href}
                          className="text-sm text-[#6c6a64] hover:text-[#141413] transition-colors md:text-xs"
                        >
                          {item.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          ))}
        </div>
        <div className="border-b border-dotted border-[#cc785c]/20" />
      </div>

      {/* Social + theme toggle */}
      <div className="flex flex-wrap justify-center gap-y-6">
        <div className="flex flex-wrap items-center justify-center gap-6 gap-y-4 px-6">
          {[
            { Icon: Mail, href: "mailto:contato@studyflow.com.br" },
            { Icon: Twitter, href: "#" },
            { Icon: Instagram, href: "#" },
            { Icon: Linkedin, href: "#" },
            { Icon: Youtube, href: "#" },
            { Icon: Facebook, href: "#" },
            { Icon: MessageCircle, href: "#" },
          ].map(({ Icon, href }, i) => (
            <Link
              key={i}
              aria-label="Rede social"
              href={href}
              target="_blank"
              rel="noreferrer"
              className={Underline + "text-[#6c6a64] hover:text-[#cc785c]"}
            >
              <Icon className="h-4 w-4" strokeWidth={1.5} />
            </Link>
          ))}
        </div>
        <ThemeToggle />
      </div>

      {/* Copyright */}
      <div className="mx-auto mb-10 mt-10 flex flex-col justify-between text-center text-xs text-[#6c6a64] md:max-w-7xl">
        <div className="flex flex-row items-center justify-center gap-1">
          <span>©</span>
          <span>{new Date().getFullYear()}</span>
          <span>Feito com</span>
          <Heart className="text-[#cc785c] mx-1 h-3.5 w-3.5 animate-pulse" />
          <span>por</span>
          <span className="cursor-pointer text-[#141413] hover:text-[#cc785c] transition-colors font-semibold">
            <Link aria-label="Logo" href="/">
              StudyFlow
            </Link>
          </span>
          <span>—</span>
          <span className="cursor-pointer text-[#6c6a64] hover:text-[#cc785c] transition-colors">
            <Link aria-label="Logo" href="/">
              Tecnologia Ltda
            </Link>
          </span>
        </div>
      </div>
    </footer>
  );
}
