"use client";

import { ListChecks } from "lucide-react";
import GenericRoute from "@/components/app/GenericRoute";

export default function GerarQuestoesPage() {
  return <GenericRoute title="Gerar Questões com IA" subtitle="Listas personalizadas por dificuldade, banca e assunto" icon={ListChecks} accent="#e8a55a" />;
}
