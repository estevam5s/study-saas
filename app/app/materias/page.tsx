"use client";

import { BookOpen } from "lucide-react";
import GenericRoute from "@/components/app/GenericRoute";

export default function MateriasPage() {
  return <GenericRoute title="Matérias" subtitle="Organize seus conteúdos por matéria e assunto" icon={BookOpen} accent="#cc785c" />;
}
