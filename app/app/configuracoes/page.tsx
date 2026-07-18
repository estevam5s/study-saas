"use client";

import { Settings } from "lucide-react";
import GenericRoute from "@/components/app/GenericRoute";

export default function ConfiguracoesPage() {
  return <GenericRoute title="Configurações" subtitle="Preferências, conta, notificações e aparência" icon={Settings} accent="#6c6a64" />;
}
