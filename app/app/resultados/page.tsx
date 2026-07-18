"use client";

import { FileBarChart } from "lucide-react";
import GenericRoute from "@/components/app/GenericRoute";

export default function ResultadosPage() {
  return <GenericRoute title="Resultados" subtitle="Desempenho detalhado por simulado e matéria" icon={FileBarChart} accent="#5db8a6" />;
}
