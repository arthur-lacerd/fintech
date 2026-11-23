"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useAuth } from "../../context/AuthContext/AuthContext";
import { Meta } from "../../types/meta";

type Ajuste = { id: number; tipo: "depositar" | "retirar" };

export default function MetasPage() {
  const { usuario } = useAuth();
  const [metas, setMetas] = useState<Meta[]>([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState("");

  // controle do "+" e do "−": qual card está aberto e o valor digitado
  const [ajuste, setAjuste] = useState<Ajuste | null>(null);
  const [valorAjuste, setValorAjuste] = useState("");
  const [erroAjuste, setErroAjuste] = useState("");

  async function carregar() {
    try {
      const response = await fetch(`/api/metas?idUsuario=${usuario?.id}`);
      if (response.ok) {
        setMetas(await response.json());
      } else {
        setErro("Não foi possível carregar as metas.");
      }
    } catch {
      setErro("Servidor indisponível.");
    } finally {
      setCarregando(false);
    }
  }

  useEffect(() => {
    if (usuario) carregar();
  }, [usuario]);

  async function excluir(id: number) {
    if (!confirm("Deseja realmente excluir esta meta?")) return;
    try {
      const response = await fetch(`/api/metas/${id}`, { method: "DELETE" });
      // 204 vem sem corpo: não chamar response.json()
      if (response.ok) {
        carregar();
      } else {
        alert("Não foi possível excluir a meta.");
      }
    } catch {
      alert("Servidor indisponível.");
    }
  }

  function abrirAjuste(id: number, tipo: Ajuste["tipo"]) {
    setAjuste({ id, tipo });
    setValorAjuste("");
    setErroAjuste("");
  }

  function fecharAjuste() {
    setAjuste(null);
    setValorAjuste("");
    setErroAjuste("");
  }

  async function confirmarAjuste(m: Meta) {
    const valor = Number(valorAjuste);
    if (!valor || valor <= 0) {
      setErroAjuste("Informe um valor maior que zero.");
      return;
    }

    const novoValor =
      ajuste?.tipo === "depositar"
        ? m.valorInvestido + valor
        : m.valorInvestido - valor;

    if (novoValor < 0) {
      setErroAjuste("Você não pode retirar mais do que o valor investido.");
      return;
    }

    try {
      const response = await fetch(`/api/metas/${m.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          idUsuario: m.idUsuario,
          nome: m.nome,
          descricao: m.descricao ?? null,
          valorMeta: m.valorMeta,
          // arredonda para 2 casas (evita 0.1 + 0.2 = 0.30000000000000004)
          valorInvestido: Math.round(novoValor * 100) / 100,
        }),
      });

      if (response.ok) {
        fecharAjuste();
        carregar();
      } else {
        setErroAjuste("Não foi possível atualizar a meta.");
      }
    } catch {
      setErroAjuste("Servidor indisponível.");
    }
  }

  const formatarValor = (v: number) =>
    v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

  const porcentagem = (m: Meta) =>
    m.valorMeta > 0
      ? Math.min(100, Math.round((m.valorInvestido / m.valorMeta) * 100))
      : 0;

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between gap-4">
        <h2 className="text-2xl font-bold text-gray-700">Metas</h2>
        <Link
          href="/metas/nova"
          className="whitespace-nowrap rounded-2xl border border-gray-500 bg-gray-300 px-4 py-2 text-sm font-semibold hover:bg-gray-400"
        >
          + Nova meta
        </Link>
      </div>

      {carregando && <p className="text-gray-500">Carregando...</p>}
      {erro && <p className="font-bold text-red-600">{erro}</p>}
      {!carregando && !erro && (
        <section className="rounded-2xl bg-gray-200 p-6">
          {metas.length === 0 && <p className="text-gray-500">Nenhuma meta.</p>}
          <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {metas.map((m) => (
              <li key={m.id} className="flex flex-col gap-2 rounded-2xl bg-gray-300 p-4">
                <div className="flex items-start justify-between gap-2">
                  <p className="text-lg font-bold text-gray-700">{m.nome}</p>
                  <div className="flex gap-1">
                    <button
                      onClick={() => abrirAjuste(m.id, "retirar")}
                      title="Retirar valor"
                      className="h-8 w-8 rounded-full border border-gray-500 bg-gray-200 font-bold text-red-700 hover:bg-gray-100"
                    >
                      −
                    </button>
                    <button
                      onClick={() => abrirAjuste(m.id, "depositar")}
                      title="Depositar valor"
                      className="h-8 w-8 rounded-full border border-gray-500 bg-gray-200 font-bold text-green-700 hover:bg-gray-100"
                    >
                      +
                    </button>
                  </div>
                </div>

                {m.descricao && <p className="text-sm text-gray-500">{m.descricao}</p>}
                <p className="text-sm text-gray-700">
                  {formatarValor(m.valorInvestido)} / {formatarValor(m.valorMeta)}
                </p>
                <div className="h-3 w-full rounded-full bg-gray-100">
                  <div
                    className="h-3 rounded-full bg-blue-500"
                    style={{ width: `${porcentagem(m)}%` }}
                  />
                </div>
                <p className="text-sm font-semibold text-gray-700">
                  {porcentagem(m)}% da meta concluída
                </p>

                {ajuste?.id === m.id && (
                  <div className="flex flex-col gap-2 rounded-2xl bg-gray-200 p-3">
                    <p className="text-sm font-semibold text-gray-700">
                      {ajuste.tipo === "depositar" ? "Quanto deseja depositar?" : "Quanto deseja retirar?"}
                    </p>
                    <input
                      type="number"
                      step="0.01"
                      min="0.01"
                      autoFocus
                      value={valorAjuste}
                      onChange={(e) => setValorAjuste(e.target.value)}
                      placeholder="R$ 0,00"
                      className="rounded-2xl border border-gray-500 bg-gray-300 px-3 py-1"
                    />
                    {erroAjuste && <p className="text-sm font-bold text-red-600">{erroAjuste}</p>}
                    <div className="flex gap-2">
                      <button
                        onClick={() => confirmarAjuste(m)}
                        className="rounded-2xl border border-gray-500 bg-gray-300 px-3 py-1 text-sm font-semibold hover:bg-gray-400"
                      >
                        Confirmar
                      </button>
                      <button
                        onClick={fecharAjuste}
                        className="rounded-2xl border border-gray-500 bg-gray-200 px-3 py-1 text-sm font-semibold hover:bg-gray-100"
                      >
                        Cancelar
                      </button>
                    </div>
                  </div>
                )}

                <div className="mt-2 flex gap-2">
                  <Link
                    href={`/metas/${m.id}/editar`}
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
      )}
    </div>
  );
}