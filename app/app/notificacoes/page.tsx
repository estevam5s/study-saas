"use client";

import { Bell } from "lucide-react";
import GenericRoute from "@/components/app/GenericRoute";

export default function NotificacoesPage() {
  return <GenericRoute title="Notificações" subtitle="Lembretes de revisão, metas e simulados" icon={Bell} accent="#cc785c" />;
}
