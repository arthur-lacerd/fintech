"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useAuth } from "../../context/AuthContext/AuthContext";
import { Categoria } from "@/app/types/categorias";
import { Movimentacao } from "../../types/movimentacao";

export default function CategoriasPage() {
  const { usuario } = useAuth();
  const [categorias, setCategorias] = useState<Categoria[]>([]);
  const [movimentacoes, setMovimentacoes] = useState<Movimentacao[]>([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState("");

  async function carregar() {
    try {
      const resCat = await fetch(`/api/categorias?idUsuario=${usuario?.id}`);
      const resMov = await fetch(`/api/movimentacoes?idUsuario=${usuario?.id}`);
      if (resCat.ok && resMov.ok) {
        setCategorias(await resCat.json());
        setMovimentacoes(await resMov.json());
      } else {
        setErro("Não foi possível carregar as categorias.");
      }
    } catch {
      setErro("Servidor indisponível.");
    } finally {
      setCarregando(false);
    }
  }
  async function excluir(id: number) {
  if (!confirm("Deseja realmente excluir esta categoria?")) return;
  try {
    const response = await fetch(`/api/categorias/${id}`, { method: "DELETE" });
    if (response.ok) {
      carregar();
    } else {
      alert("Não foi possível excluir a categoria.");
    }
  } catch {
    alert("Servidor indisponível.");
  }
}

  useEffect(() => {
    if (usuario) carregar();
  }, [usuario]);

  const formatarValor = (v: number) =>
    v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

  function somaDaCategoria(idCategoria: number): number {
     return movimentacoes
    .filter((m) => m.idCategoria === idCategoria)
    .reduce((total, m) => total + m.valor, 0);
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between gap-4">
        <h2 className="text-2xl font-bold text-gray-700">Categorias</h2>
        <Link
          href="/categorias/nova"
          className="whitespace-nowrap rounded-2xl border border-gray-500 bg-gray-300 px-4 py-2 text-sm font-semibold hover:bg-gray-400"
        >
          + Nova categoria
        </Link>
      </div>

      {carregando && <p className="text-gray-500">Carregando...</p>}
      {erro && <p className="font-bold text-red-600">{erro}</p>}
      {!carregando && !erro && (
        <section className="rounded-2xl bg-gray-200 p-6">
          {categorias.length === 0 && <p className="text-gray-500">Nenhuma categoria.</p>}
          <ul className="flex flex-col gap-3">
            {categorias.map((c) => (
                <li key={c.id} className="flex items-center justify-between gap-3 rounded-2xl bg-gray-300 px-4 py-2">
                <div>
                    <p className="font-bold text-gray-700">{c.nome}</p>
                    <p className="text-sm text-gray-500">{c.essencial ? "Essencial" : "Não essencial"}</p>
                </div>
                <div className="flex items-center gap-3">
                    <p className="font-bold text-gray-700">{formatarValor(somaDaCategoria(c.id))}</p>
                    <Link
                    href={`/categorias/${c.id}/editar`}
                    className="rounded-2xl border border-gray-500 bg-gray-200 px-3 py-1 text-sm font-semibold hover:bg-gray-100"
                    >
                    Editar
                    </Link>
                    <button
                    onClick={() => excluir(c.id)}
                    className="rounded-2xl border border-red-700 bg-gray-200 px-3 py-1 text-sm font-semibold text-red-700 hover:bg-gray-100"
                    >
                    Excluir
                    </button>
                </div>
                </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}