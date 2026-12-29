import type { Metadata } from "next";
import { AuthForm } from "@/components/auth-form";

export const metadata: Metadata = {
  title: "Rejoindre JDA",
  description: "Créez votre compte et rejoignez la communauté JDA.",
};

export default function InscriptionPage() {
  return <AuthForm mode="signup" />;
}
