"use client";

import { FormEvent, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useGlobalContext } from "@/store/context";
import { login } from "@/services";
import { LocalStorageKeys } from "@/models/enums";
import Error from "@/components/error";

export default function LoginPage() {
  const router = useRouter();

  const { storeConfig } = useGlobalContext();

  const [tokens, setTokens] = useState({
    accessToken: "",
    refreshToken: "",
  });

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);

  const storeNameWords = storeConfig?.storeName?.split(' ');
  const storeAbbreviationName = storeNameWords ? storeNameWords.map((word: string) => word[0]).join('') : 'WL';

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);

    if (!email || !email.includes("@")) {
      setError("Por favor, insira um e-mail válido.");
      return;
    }

    if (!password) {
      setError("A senha deve ter pelo menos 6 caracteres.");
      return;
    }

    await login({ email, password })
      .then((data) => {
        const { accessToken, refreshToken } = data;

        setTokens({ accessToken, refreshToken });

        router.push("/dashboard");
      })
      .catch((error) => {
        setError(error.message);
        return;
      });
  }

  useEffect(() => {
    localStorage.setItem(LocalStorageKeys.ACCESS_TOKEN, tokens.accessToken);
    localStorage.setItem(LocalStorageKeys.REFRESH_TOKEN, tokens.refreshToken);
  }, [tokens]);

  return (
    <div className="flex min-h-screen bg-(--background)">
      <div className="mx-auto flex w-full max-w-xl flex-col justify-center px-6 py-16">
        <div className="mb-10 flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-(--color-primary) text-white shadow-lg">
            <span className="text-lg font-semibold">{storeAbbreviationName}</span>
          </div>
          <div>
            <h1 className="text-2xl font-semibold text-(--foreground)">
              Acesse sua conta
            </h1>
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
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

          <div className="space-y-2">
            <label className="text-sm font-medium text-(--foreground)">
              Senha
            </label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-lg border border-[color-mix(in_oklab,var(--foreground)_10%,transparent_90%)] bg-white px-3 py-2 text-(--foreground) shadow-sm outline-none transition focus:border-(--color-primary) focus:ring-2 focus:ring-[color-mix(in_oklab,var(--color-primary)_30%,transparent_70%)]"
              placeholder="••••••••"
            />
          </div>

          <div className="flex items-center justify-between text-sm">
            <Link
              href="/recover"
              className="font-medium text-(--color-primary) transition hover:text-[color-mix(in_oklab,var(--color-primary)_85%,black_15%)]"
            >
              Esqueci minha senha
            </Link>
          </div>

          <button
            type="submit"
            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-(--color-primary) px-4 py-3 text-sm font-semibold text-white shadow-md transition hover:bg-[color-mix(in_oklab,var(--color-primary)_85%,black_15%)]"
          >
            Entrar
          </button>

          {error ? (
            <Error>{error}</Error>
          ) : null}
        </form>
      </div>
    </div>
  );
}
