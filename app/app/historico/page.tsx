"use client";

import { History } from "lucide-react";
import GenericRoute from "@/components/app/GenericRoute";

export default function HistoricoPage() {
  return <GenericRoute title="Histórico" subtitle="Cada minuto estudado registrado em detalhe" icon={History} accent="#6c6a64" />;
}
