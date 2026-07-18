"use client";

import { Smartphone } from "lucide-react";
import GenericRoute from "@/components/app/GenericRoute";

export default function DispositivosPage() {
  return <GenericRoute title="Dispositivos" subtitle="Sincronize entre celular, tablet e notebook" icon={Smartphone} accent="#5db8a6" />;
}
