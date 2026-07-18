"use client";

import { Award } from "lucide-react";
import GenericRoute from "@/components/app/GenericRoute";

export default function ConquistasPage() {
  return <GenericRoute title="Conquistas" subtitle="Marcos desbloqueados pela sua jornada" icon={Award} accent="#e8a55a" />;
}
