"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "../context/AuthContext/AuthContext";
import { Categoria } from "../types/categorias";

export default function CategoriaForm({ categoria }: { categoria?: Categoria }) {
  const { usuario } = useAuth();
  const router = useRouter();
  const [nome, setNome] = useState(categoria?.nome ?? "");
  const [essencial, setEssencial] = useState(categoria?.essencial ?? false);
  const [erro, setErro] = useState("");

  async function handleSubmit(e: React.FormEvent) {
  e.preventDefault();
  setErro("");

  const corpo = { idUsuario: usuario?.id, nome, essencial };
  const url = categoria ? `/api/categorias/${categoria.id}` : "/api/categorias";
  const metodo = categoria ? "PUT" : "POST";

  try {
    const response = await fetch(url, {
      method: metodo,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(corpo),
    });

    if (!response.ok) {
      setErro(
        response.status === 400
          ? "Dados inválidos. Confira o nome."
          : "Não foi possível salvar a categoria."
      );
      return;
    }

    router.push("/categorias");
  } catch {
    setErro("Servidor indisponível.");
  }
}

  return (
    <form onSubmit={handleSubmit} className="flex max-w-md flex-col gap-4 rounded-2xl bg-gray-200 p-6">
      <label className="flex flex-col gap-1 font-semibold text-gray-700">
        Nome
        <input
          value={nome}
          onChange={(e) => setNome(e.target.value)}
          required
          className="rounded-2xl border border-gray-500 bg-gray-300 px-4 py-2 font-normal"
        />
      </label>

      <label className="flex items-center gap-2 font-semibold text-gray-700">
        <input
          type="checkbox"
          checked={essencial}
          onChange={(e) => setEssencial(e.target.checked)}
        />
        Essencial
      </label>

      {erro && <p className="font-bold text-red-600">{erro}</p>}

      <button className="rounded-2xl border border-gray-500 bg-gray-300 px-4 py-2 font-semibold hover:bg-gray-400">
        Salvar
      </button>
    </form>
  );
}