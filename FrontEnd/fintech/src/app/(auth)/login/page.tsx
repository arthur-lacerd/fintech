"use client";
import { useAuth } from "@/app/context/AuthContext/AuthContext";
import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function LoginPage() {
  const { login } = useAuth();


  const router = useRouter();
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [erro, setErro] = useState("");
  const [carregando, setCarregando] = useState(false);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErro("");
    setCarregando(true);

    try {
      const response = await fetch("/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, senha }),
      });

      if (response.status === 401) {
        setErro("E-mail ou senha inválidos.");
        return;
      }
      if (!response.ok) {
        setErro("Não foi possível entrar. Tente novamente.");
        return;
      }

      const usuario = await response.json();
      login(usuario);
      router.push("/");


          } catch {
      setErro("Servidor indisponível.");
    } finally {
      setCarregando(false);
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-100">
      <form
        onSubmit={handleSubmit}
        className="flex w-full max-w-sm flex-col gap-4 rounded-2xl bg-gray-200 p-8"
      >
        <h1 className="text-center text-4xl font-bold tracking-wide text-gray-400">
          FINTECH
        </h1>
        <p className="text-center text-gray-500">Entre na sua conta</p>

        <input
          type="email"
          placeholder="E-mail"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          className="rounded-2xl border border-gray-500 bg-gray-300 px-4 py-2 outline-none"
        />
        <input
          type="password"
          placeholder="Senha"
          value={senha}
          onChange={(e) => setSenha(e.target.value)}
          required
          className="rounded-2xl border border-gray-500 bg-gray-300 px-4 py-2 outline-none"
        />

        {erro && <p className="text-center text-sm font-bold text-red-600">{erro}</p>}

        <button
          type="submit"
          disabled={carregando}
          className="rounded-2xl border border-gray-500 bg-gray-300 px-6 py-2 font-bold text-gray-700 hover:bg-gray-400 disabled:opacity-50"
        >
          {carregando ? "Entrando..." : "Entrar"}
        </button>
        
        <Link href="/cadastro" className="text-center text-sm text-gray-500 hover:text-gray-700">
          Criar conta
        </Link>
      </form>
    </div>
  );
}