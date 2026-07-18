"use client";

import { CalendarDays } from "lucide-react";
import GenericRoute from "@/components/app/GenericRoute";

export default function AgendaPage() {
  return <GenericRoute title="Agenda" subtitle="Sua rotina de estudos planejada por blocos" icon={CalendarDays} accent="#5db8a6" />;
}
