"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useAuth } from "../../context/AuthContext/AuthContext";
import { Movimentacao } from "../../types/movimentacao";

export default function MovimentacoesPage() {
  const { usuario } = useAuth();
  const [movimentacoes, setMovimentacoes] = useState<Movimentacao[]>([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState("");

  async function carregar() {
    try {
        const response = await fetch (`/api/movimentacoes/?idUsuario=${usuario?.id}`)
        if (response.ok) {
            const dados = await response.json();
            setMovimentacoes(dados);

        } else {
            setErro("Não foi possivel carregas as movimentacoes")
        }
    } catch { 
        setErro("Servidor indisponivel.");
    
    }finally {
        setCarregando(false)
    }
}
async function excluir(id: number) {
  if (!confirm("Deseja realmente excluir esta movimentação?")) return;
  try {
    const response = await fetch(`/api/movimentacoes/${id}`, { method: "DELETE" });
    // 204 vem sem corpo: não chamar response.json()
    if (response.ok) {
      carregar();
    } else {
      alert("Não foi possível excluir a movimentação.");
    }
  } catch {
    alert("Servidor indisponível.");
  }
}

  useEffect(() => {
    if (usuario) carregar();
  }, [usuario]);

  const receitas = movimentacoes.filter((m) => m.tipoMovimentacao === "RECEITA");
  const despesas = movimentacoes.filter((m) => m.tipoMovimentacao === "DESPESA");

  const formatarValor = (v: number) =>
    v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
  const formatarData = (d: string) => new Date(d + "T00:00:00").toLocaleDateString("pt-BR");

  function Lista({ titulo, itens, cor }: { titulo: string; itens: Movimentacao[]; cor: string }) {
    return (
      <section className="flex-1 rounded-2xl bg-gray-200 p-6">
        <h3 className={`mb-4 text-xl font-bold ${cor}`}>{titulo}</h3>
        
        {itens.length === 0 && <p className="text-gray-500">Nenhum registro.</p>}
        <ul className="flex flex-col gap-3">
          {itens.map((m) => (
            <li key={m.id} className="flex items-center justify-between gap-3 rounded-2xl bg-gray-300 px-4 py-2">
  <div>
    <p className="font-bold text-gray-700">{m.nome}</p>
    <p className="text-sm text-gray-500">{formatarData(m.dataMovimentacao)}</p>
  </div>
  <div className="flex items-center gap-3">
    <p className={`font-bold ${cor}`}>{formatarValor(m.valor)}</p>
    <Link
      href={`/movimentacoes/${m.id}/editar`}
      className="rounded-2xl border border-gray-500 bg-gray-200 px-3 py-1 text-sm font-semibold hover:bg-gray-100"
    >
      Editar
    </Link>
    <button
      onClick={() => excluir(m.id)}
      className="rounded-2xl border border-red-700 bg-gray-200 px-3 py-1 text-sm font-semibold text-red-700 hover:bg-gray-100"
    >
      Excluir
    </button>
  </div>
</li>
          ))}
        </ul>
      </section>
    );
  }

  return (
    <div className="flex flex-col gap-6">
        <div className="flex items-center justify-between gap-4">
    <h2 className="text-2xl font-bold text-gray-700">Movimentações</h2>

    <Link
      href="/movimentacoes/nova"
      className="whitespace-nowrap rounded-2xl border border-gray-500 bg-gray-300 px-4 py-2 text-sm font-semibold hover:bg-gray-400"
    >
      + Nova movimentação
    </Link>
  </div>
        
      {carregando && <p className="text-gray-500">Carregando...</p>}
      {erro && <p className="font-bold text-red-600">{erro}</p>}
      {!carregando && !erro && (
        <div className="flex gap-6">
          <Lista titulo="Receitas" itens={receitas} cor="text-green-700" />
          <Lista titulo="Despesas" itens={despesas} cor="text-red-700" />
        </div>
      )}
    </div>
  );
}