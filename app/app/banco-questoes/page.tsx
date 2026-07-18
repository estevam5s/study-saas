"use client";

import { ListChecks } from "lucide-react";
import GenericRoute from "@/components/app/GenericRoute";

export default function BancoQuestoesPage() {
  return <GenericRoute title="Banco de Questões" subtitle="12.4 mil questões por banca, ano, assunto e dificuldade" icon={ListChecks} accent="#5db8a6" />;
}
