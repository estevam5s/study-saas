"use client";

import { Medal } from "lucide-react";
import GenericRoute from "@/components/app/GenericRoute";

export default function MedalhasPage() {
  return <GenericRoute title="Medalhas" subtitle="Reconhecimentos por domínio de conteúdo e sequência" icon={Medal} accent="#e8a55a" />;
}
