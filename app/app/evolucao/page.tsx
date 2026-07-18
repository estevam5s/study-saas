"use client";

import { TrendingUp } from "lucide-react";
import GenericRoute from "@/components/app/GenericRoute";

export default function EvolucaoPage() {
  return <GenericRoute title="Evolução" subtitle="Acompanhe seu crescimento semana a semana" icon={TrendingUp} accent="#5db8a6" />;
}
