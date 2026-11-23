"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function CadastroPage() {
  const router = useRouter();
  const [form, setForm] = useState({ nome: "", cpf: "", email: "", senha: "" });
  const [erro, setErro] = useState("");
  const [carregando, setCarregando] = useState(false);

  function atualizar(campo: string, valor: string) {
    setForm({ ...form, [campo]: valor });
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErro("");
    setCarregando(true);

    try {
      const response = await fetch("/api/usuarios", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (response.status === 400) {
        setErro("Dados inválidos. Confira os campos e tente de novo.");
        return;
      }
      if (!response.ok) {
        setErro("Não foi possível criar a conta.");
        return;
      }

      router.push("/login");
    } catch {
      setErro("Servidor indisponível.");
    } finally {
      setCarregando(false);
    }
  }

  const estiloCampo =
    "rounded-2xl border border-gray-500 bg-gray-300 px-4 py-2 outline-none";

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-100">
      <form
        onSubmit={handleSubmit}
        className="flex w-full max-w-sm flex-col gap-4 rounded-2xl bg-gray-200 p-8"
      >
        <h1 className="text-center text-4xl font-bold tracking-wide text-gray-400">
          FINTECH
        </h1>
        <p className="text-center text-gray-500">Crie sua conta</p>

        <input className={estiloCampo} placeholder="Nome" value={form.nome}
          onChange={(e) => atualizar("nome", e.target.value)} required />
        <input className={estiloCampo} placeholder="CPF (somente números)" value={form.cpf} minLength={11}
          maxLength={11} onChange={(e) => atualizar("cpf", e.target.value)} required />
        <input className={estiloCampo} type="email" placeholder="E-mail" value={form.email}
          onChange={(e) => atualizar("email", e.target.value)} required />
        <input className={estiloCampo} type="password" placeholder="Senha (mínimo 6 caracteres)" minLength={6}
          value={form.senha} onChange={(e) => atualizar("senha", e.target.value)} required />

        {erro && <p className="text-center text-sm font-bold text-red-600">{erro}</p>}

        <button
          type="submit"
          disabled={carregando}
          className="rounded-2xl border border-gray-500 bg-gray-300 px-6 py-2 font-bold text-gray-700 hover:bg-gray-400 disabled:opacity-50"
        >
          {carregando ? "Criando..." : "Criar conta"}
        </button>

        <Link href="/login" className="text-center text-sm text-gray-500 hover:text-gray-700">
          Já tenho conta
        </Link>
      </form>
    </div>
  );
}