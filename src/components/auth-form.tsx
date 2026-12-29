"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";
import { getSupabaseClient } from "@/lib/supabase/client";

type AuthFormProps = {
  mode: "login" | "signup";
};

export function AuthForm({ mode }: AuthFormProps) {
  const router = useRouter();
  const isSignup = mode === "signup";
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErrorMessage("");
    setSuccessMessage("");
    setIsSubmitting(true);

    try {
      const supabase = getSupabaseClient();

      if (isSignup) {
        const { data, error } = await supabase.auth.signUp({
          email,
          password,
          options: { data: { full_name: fullName.trim() } },
        });

        if (error) throw error;

        if (data.session) {
          router.push("/");
          router.refresh();
        } else {
          setSuccessMessage(
            "Compte créé. Consultez votre boîte e-mail pour confirmer votre adresse.",
          );
        }
      } else {
        const { error } = await supabase.auth.signInWithPassword({
          email,
          password,
        });

        if (error) throw error;

        router.push("/");
        router.refresh();
      }
    } catch (error) {
      setErrorMessage(
        error instanceof Error
          ? error.message
          : "Une erreur est survenue. Réessayez dans un instant.",
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <main className="grid min-h-[calc(100svh-76px)] place-items-center bg-slate-50 px-5 py-12 sm:px-8">
      <section className="w-full max-w-md rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-9">
        <p className="text-sm font-bold uppercase tracking-[0.16em] text-emerald-700">
          Jeunes Développeurs Africains
        </p>
        <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-950">
          {isSignup ? "Rejoindre JDA" : "Bon retour parmi nous"}
        </h1>
        <p className="mt-2 text-sm leading-6 text-slate-600">
          {isSignup
            ? "Créez votre compte pour rejoindre la communauté JDA."
            : "Connectez-vous à votre espace JDA."}
        </p>

        <form className="mt-7 space-y-5" onSubmit={handleSubmit}>
          {isSignup && (
            <div>
              <label
                className="mb-2 block text-sm font-semibold text-slate-700"
                htmlFor="full-name"
              >
                Nom complet
              </label>
              <input
                autoComplete="name"
                className="w-full rounded-xl border border-slate-300 px-4 py-3 text-slate-950 outline-none transition placeholder:text-slate-400 focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100"
                id="full-name"
                onChange={(event) => setFullName(event.target.value)}
                placeholder="Votre nom"
                required
                value={fullName}
              />
            </div>
          )}

          <div>
            <label
              className="mb-2 block text-sm font-semibold text-slate-700"
              htmlFor="email"
            >
              Adresse e-mail
            </label>
            <input
              autoComplete="email"
              className="w-full rounded-xl border border-slate-300 px-4 py-3 text-slate-950 outline-none transition placeholder:text-slate-400 focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100"
              id="email"
              onChange={(event) => setEmail(event.target.value)}
              placeholder="vous@exemple.com"
              required
              type="email"
              value={email}
            />
          </div>

          <div>
            <label
              className="mb-2 block text-sm font-semibold text-slate-700"
              htmlFor="password"
            >
              Mot de passe
            </label>
            <input
              autoComplete={isSignup ? "new-password" : "current-password"}
              className="w-full rounded-xl border border-slate-300 px-4 py-3 text-slate-950 outline-none transition placeholder:text-slate-400 focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100"
              id="password"
              minLength={8}
              onChange={(event) => setPassword(event.target.value)}
              placeholder="8 caractères minimum"
              required
              type="password"
              value={password}
            />
          </div>

          {errorMessage && (
            <p
              aria-live="polite"
              className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700"
              role="alert"
            >
              {errorMessage}
            </p>
          )}
          {successMessage && (
            <p
              aria-live="polite"
              className="rounded-xl bg-emerald-50 px-4 py-3 text-sm text-emerald-800"
              role="status"
            >
              {successMessage}
            </p>
          )}

          <button
            className="w-full rounded-xl bg-emerald-600 px-5 py-3 font-bold text-white transition hover:bg-emerald-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60"
            disabled={isSubmitting}
            type="submit"
          >
            {isSubmitting
              ? "Patientez…"
              : isSignup
                ? "Créer mon compte"
                : "Se connecter"}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-slate-600">
          {isSignup ? "Vous avez déjà un compte ?" : "Nouveau sur JDA ?"}{" "}
          <Link
            className="font-bold text-emerald-700 underline-offset-2 hover:underline"
            href={isSignup ? "/connexion" : "/inscription"}
          >
            {isSignup ? "Se connecter" : "Créer un compte"}
          </Link>
        </p>
        <Link
          className="mt-5 block text-center text-sm font-semibold text-slate-500 hover:text-slate-800"
          href="/"
        >
          Retour à l’accueil
        </Link>
      </section>
    </main>
  );
}
