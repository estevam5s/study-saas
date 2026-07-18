"use client";

import { Target } from "lucide-react";
import GenericRoute from "@/components/app/GenericRoute";

export default function MetasPage() {
  return <GenericRoute title="Metas" subtitle="Diárias, semanais, mensais e anuais por objetivo" icon={Target} accent="#cc785c" />;
}
