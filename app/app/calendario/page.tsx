"use client";

import { CalendarRange } from "lucide-react";
import GenericRoute from "@/components/app/GenericRoute";

export default function CalendarioPage() {
  return <GenericRoute title="Calendário" subtitle="Visão mensal de estudos, revisões e simulados" icon={CalendarRange} accent="#5db8a6" />;
}
