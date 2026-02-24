"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import Error from "@/components/error";
import { requestTokenToResetPassword, resetPassword } from "@/services/admin";
import { useRouter } from "next/navigation";

export default function RecoverPage() {
  const router = useRouter();

  const [step, setStep] = useState<1 | 2>(1);
  const [email, setEmail] = useState("");
  const [verificationCode, setVerificationCode] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  async function handleRequestReset(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setSuccess(null);

    if (!email || !email.includes("@")) {
      setError("Por favor, insira um e-mail válido.");
      return;
    }

    try {
      await requestTokenToResetPassword({ email });

      setSuccess("Código enviado para seu e-mail. Verifique sua caixa de entrada.");
      setStep(2);      
    } catch (error) {
      setError(error.response?.data?.message || "Ocorreu um erro ao enviar o código. Tente novamente.");
    }
  }

  async function handleResetPassword(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setSuccess(null);

    if (!verificationCode) {
      setError("Por favor, insira um código de 6 dígitos.");
      return;
    }

    if (newPassword !== confirmPassword) {
      setError("As senhas não coincidem.");
      return;
    }

    try {
      await resetPassword({ verificationCode, newPassword, email });

      setSuccess("Senha alterada com sucesso! Redirecionando...");
  
      router.push('/login');
    } catch (error: any) {
      setError(error?.response?.data?.message || "Ocorreu um erro ao redefinir a senha. Tente novamente.");
    }
  }

  return (
    <div className="flex min-h-screen bg-(--background)">
      <div className="mx-auto flex w-full max-w-xl flex-col justify-center px-6 py-16">
        <div className="mb-10 flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-(--color-primary) text-white shadow-lg">
            <span className="text-lg font-semibold">WL</span>
          </div>
          <div>
            <h1 className="text-2xl font-semibold text-(--foreground)">
              {step === 1 ? "Recuperar senha" : "Redefinir senha"}
            </h1>
            <p className="mt-1 text-sm text-[color-mix(in_oklab,var(--foreground)_65%,transparent_35%)]">
              {step === 1
                ? "Digite seu e-mail para receber o código de verificação"
                : "Digite o código recebido e sua nova senha"}
            </p>
          </div>
        </div>

        {step === 1 ? (
          <form
            onSubmit={handleRequestReset}
            className="space-y-4 rounded-2xl bg-white p-8 shadow-lg ring-1 ring-[color-mix(in_oklab,var(--color-primary)_15%,transparent_85%)]"
          >
            <div className="space-y-2">
              <label className="text-sm font-medium text-(--foreground)">
                E-mail
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-lg border border-[color-mix(in_oklab,var(--foreground)_10%,transparent_90%)] bg-white px-3 py-2 text-(--foreground) shadow-sm outline-none transition focus:border-(--color-primary) focus:ring-2 focus:ring-[color-mix(in_oklab,var(--color-primary)_30%,transparent_70%)]"
                placeholder="voce@empresa.com"
              />
            </div>

            <button
              type="submit"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-(--color-primary) px-4 py-3 text-sm font-semibold text-white shadow-md transition hover:bg-[color-mix(in_oklab,var(--color-primary)_85%,black_15%)]"
            >
              Enviar código
            </button>

            {error ? (
              <Error>{error}</Error>
            ) : null}

            {success ? (
              <p className="rounded-lg bg-[color-mix(in_oklab,var(--color-primary)_15%,transparent_85%)] px-3 py-2 text-sm text-[color-mix(in_oklab,var(--color-primary)_85%,black_15%)]">
                {success}
              </p>
            ) : null}

            <div className="pt-4 text-center">
              <Link
                href="/login"
                className="text-sm font-medium text-(--color-primary) transition hover:text-[color-mix(in_oklab,var(--color-primary)_85%,black_15%)]"
              >
                ← Voltar para login
              </Link>
            </div>
          </form>
        ) : (
          <form
            onSubmit={handleResetPassword}
            className="space-y-4 rounded-2xl bg-white p-8 shadow-lg ring-1 ring-[color-mix(in_oklab,var(--color-primary)_15%,transparent_85%)]"
          >
            <div className="space-y-2">
              <label className="text-sm font-medium text-(--foreground)">
                Código de verificação
              </label>
              <input
                type="text"
                required
                value={verificationCode}
                onChange={(e) => setVerificationCode(e.target.value.trim())}
                className="w-full rounded-lg border border-[color-mix(in_oklab,var(--foreground)_10%,transparent_90%)] bg-white px-3 py-2 text-center text-lg font-mono tracking-widest text-(--foreground) shadow-sm outline-none transition focus:border-(--color-primary) focus:ring-2 focus:ring-[color-mix(in_oklab,var(--color-primary)_30%,transparent_70%)]"
                placeholder="000000"
                maxLength={6}
              />
              <p className="text-xs text-[color-mix(in_oklab,var(--foreground)_65%,transparent_35%)]">
                Digite o código de 6 dígitos enviado para {email}
              </p>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-(--foreground)">
                Nova senha
              </label>
              <input
                type="password"
                required
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                className="w-full rounded-lg border border-[color-mix(in_oklab,var(--foreground)_10%,transparent_90%)] bg-white px-3 py-2 text-(--foreground) shadow-sm outline-none transition focus:border-(--color-primary) focus:ring-2 focus:ring-[color-mix(in_oklab,var(--color-primary)_30%,transparent_70%)]"
                placeholder="••••••••"
                minLength={6}
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-(--foreground)">
                Confirmar nova senha
              </label>
              <input
                type="password"
                required
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="w-full rounded-lg border border-[color-mix(in_oklab,var(--foreground)_10%,transparent_90%)] bg-white px-3 py-2 text-(--foreground) shadow-sm outline-none transition focus:border-(--color-primary) focus:ring-2 focus:ring-[color-mix(in_oklab,var(--color-primary)_30%,transparent_70%)]"
                placeholder="••••••••"
                minLength={6}
              />
            </div>

            <button
              type="submit"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-(--color-primary) px-4 py-3 text-sm font-semibold text-white shadow-md transition hover:bg-[color-mix(in_oklab,var(--color-primary)_85%,black_15%)]"
            >
              Redefinir senha
            </button>

            {error ? (
              <Error>{error}</Error>
            ) : null}

            {success ? (
              <p className="rounded-lg bg-[color-mix(in_oklab,var(--color-primary)_15%,transparent_85%)] px-3 py-2 text-sm text-[color-mix(in_oklab,var(--color-primary)_85%,black_15%)]">
                {success}
              </p>
            ) : null}

            <div className="flex items-center justify-between pt-4 text-sm">
              <button
                type="button"
                onClick={() => {
                  setStep(1);
                  setVerificationCode("");
                  setNewPassword("");
                  setConfirmPassword("");
                  setError(null);
                  setSuccess(null);
                }}
                className="font-medium text-(--color-primary) transition hover:text-[color-mix(in_oklab,var(--color-primary)_85%,black_15%)]"
              >
                ← Voltar
              </button>
              <Link
                href="/login"
                className="font-medium text-(--color-primary) transition hover:text-[color-mix(in_oklab,var(--color-primary)_85%,black_15%)]"
              >
                Voltar para login
              </Link>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
