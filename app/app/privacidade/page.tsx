"use client";

import { ShieldCheck } from "lucide-react";
import GenericRoute from "@/components/app/GenericRoute";

export default function PrivacidadePage() {
  return <GenericRoute title="Privacidade" subtitle="Controle total sobre seus dados · LGPD" icon={ShieldCheck} accent="#5db8a6" />;
}
