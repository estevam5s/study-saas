"use client";

import { Download } from "lucide-react";
import GenericRoute from "@/components/app/GenericRoute";

export default function ImportarPage() {
  return <GenericRoute title="Importar / Exportar" subtitle="PDF, CSV e formatos abertos" icon={Download} accent="#cc785c" />;
}
