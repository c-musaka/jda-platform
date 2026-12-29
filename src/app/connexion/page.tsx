import type { Metadata } from "next";
import { AuthForm } from "@/components/auth-form";

export const metadata: Metadata = {
  title: "Connexion — JDA",
  description: "Connectez-vous à votre espace Jeunes Développeurs Africains.",
};

export default function ConnexionPage() {
  return <AuthForm mode="login" />;
}
