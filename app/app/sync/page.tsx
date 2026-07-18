"use client";

import { Cloud } from "lucide-react";
import GenericRoute from "@/components/app/GenericRoute";

export default function SyncPage() {
  return <GenericRoute title="Offline & Sincronização" subtitle="Modo offline com sync automática em tempo real" icon={Cloud} accent="#5db8a6" />;
}
