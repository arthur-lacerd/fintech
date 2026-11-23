"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "../context/AuthContext/AuthContext";
import { Meta } from "../types/meta";

const campo =
  "rounded-2xl border border-gray-500 bg-gray-300 px-4 py-2 font-normal";

export default function MetaForm({ meta }: { meta?: Meta }) {
  const { usuario } = useAuth();
  const router = useRouter();
  const [nome, setNome] = useState(meta?.nome ?? "");
  const [descricao, setDescricao] = useState(meta?.descricao ?? "");
  const [valorMeta, setValorMeta] = useState(String(meta?.valorMeta ?? ""));
  const [valorInvestido, setValorInvestido] = useState(
    String(meta?.valorInvestido ?? "0")
  );
  const [erro, setErro] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErro("");

    const corpo = {
      idUsuario: usuario?.id,
      nome,
      descricao: descricao || null,
      valorMeta: Number(valorMeta),
      valorInvestido: Number(valorInvestido),
    };
    const url = meta ? `/api/metas/${meta.id}` : "/api/metas";
    const metodo = meta ? "PUT" : "POST";

    try {
      const response = await fetch(url, {
        method: metodo,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(corpo),
      });

      if (!response.ok) {
        setErro(
          response.status === 400
            ? "Dados inválidos. Confira os campos."
            : "Não foi possível salvar a meta."
        );
        return;
      }

      router.push("/metas");
    } catch {
      setErro("Servidor indisponível.");
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex max-w-md flex-col gap-4 rounded-2xl bg-gray-200 p-6"
    >
      <label className="flex flex-col gap-1 font-semibold text-gray-700">
        Nome
        <input value={nome} onChange={(e) => setNome(e.target.value)} required className={campo} />
      </label>

      <label className="flex flex-col gap-1 font-semibold text-gray-700">
        Descrição (opcional)
        <input value={descricao} onChange={(e) => setDescricao(e.target.value)} className={campo} />
      </label>

      <label className="flex flex-col gap-1 font-semibold text-gray-700">
        Valor da meta (R$)
        <input
          type="number"
          step="0.01"
          min="0.01"
          value={valorMeta}
          onChange={(e) => setValorMeta(e.target.value)}
          required
          className={campo}
        />
      </label>

      <label className="flex flex-col gap-1 font-semibold text-gray-700">
        Valor já investido (R$)
        <input
          type="number"
          step="0.01"
          min="0"
          value={valorInvestido}
          onChange={(e) => setValorInvestido(e.target.value)}
          className={campo}
        />
      </label>

      {erro && <p className="font-bold text-red-600">{erro}</p>}

      <button className="rounded-2xl border border-gray-500 bg-gray-300 px-4 py-2 font-semibold hover:bg-gray-400">
        Salvar
      </button>
    </form>
  );
}