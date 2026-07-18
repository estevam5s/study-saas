"use client";

import { Lock } from "lucide-react";
import GenericRoute from "@/components/app/GenericRoute";

export default function SegurancaPage() {
  return <GenericRoute title="Segurança" subtitle="Autenticação, auditoria de sessões e criptografia" icon={Lock} accent="#c64545" />;
}
