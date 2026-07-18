"use client";

import { BookMarked } from "lucide-react";
import GenericRoute from "@/components/app/GenericRoute";

export default function CursosPage() {
  return <GenericRoute title="Cursos" subtitle="Agrupe estudos por curso, concurso ou certificação" icon={BookMarked} accent="#cc785c" />;
}
