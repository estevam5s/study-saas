"use client";

import { FileBarChart } from "lucide-react";
import GenericRoute from "@/components/app/GenericRoute";

export default function RelatoriosPage() {
  return <GenericRoute title="Relatórios" subtitle="Exporte relatórios por período, matéria ou objetivo" icon={FileBarChart} accent="#cc785c" />;
}
