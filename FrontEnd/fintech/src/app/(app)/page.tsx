"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useAuth } from "@/app/context/AuthContext/AuthContext";
import { Movimentacao } from "@/app/types/movimentacao";

export default function HomePage() {
  const { usuario } = useAuth();
  const [movimentacoes, setMovimentacoes] = useState<Movimentacao[]>([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState("");

  async function carregar() {
    try {
      const response = await fetch(`/api/movimentacoes?idUsuario=${usuario?.id}`);
      if (response.ok) {
        setMovimentacoes(await response.json());
      } else {
        setErro("Não foi possível carregar os dados.");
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

  const receitas = movimentacoes.filter((m) => m.tipoMovimentacao === "RECEITA");
  const despesas = movimentacoes.filter((m) => m.tipoMovimentacao === "DESPESA");

  const totalReceitas = receitas.reduce((total, m) => total + m.valor, 0);
  const totalDespesas = despesas.reduce((total, m) => total + m.valor, 0);
  const saldo = totalReceitas - totalDespesas;

  // maior item de cada lado (null se a lista estiver vazia)
  const principalReceita = receitas.reduce<Movimentacao | null>(
    (maior, m) => (maior === null || m.valor > maior.valor ? m : maior),
    null
  );
  const principalDespesa = despesas.reduce<Movimentacao | null>(
    (maior, m) => (maior === null || m.valor > maior.valor ? m : maior),
    null
  );

  // pizza: fatia verde = receitas, fatia vermelha = despesas
  const total = totalReceitas + totalDespesas;
  const pctReceitas = total > 0 ? (totalReceitas / total) * 100 : 0;
  const fundoPizza =
    total > 0
      ? `conic-gradient(#16a34a 0% ${pctReceitas}%, #dc2626 ${pctReceitas}% 100%)`
      : "#d1d5db";

  const formatarValor = (v: number) =>
    v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

  return (
    <div className="flex flex-col gap-6">
      <h2 className="text-2xl font-bold text-gray-700">
        Olá, bem-vindo de volta, {usuario?.nome}
      </h2>

      {carregando && <p className="text-gray-500">Carregando...</p>}
      {erro && <p className="font-bold text-red-600">{erro}</p>}

      {!carregando && !erro && (
        <section className="flex max-w-3xl flex-col gap-6 rounded-2xl bg-gray-200 p-6">
          <div>
            <p className="text-gray-600">Saldo atual</p>
            <p
              className={`inline-block rounded-2xl bg-gray-300 px-4 py-2 text-3xl font-bold ${
                saldo < 0 ? "text-red-700" : "text-gray-700"
              }`}
            >
              {formatarValor(saldo)}
            </p>
          </div>

          <div className="flex flex-col items-center gap-6 md:flex-row">
            <div
              className="h-56 w-56 shrink-0 rounded-full"
              style={{ background: fundoPizza }}
              aria-label="Gráfico de receitas e despesas"
            />

            <ul className="flex flex-col gap-3">
              <li className="flex items-center gap-2">
                <span className="h-4 w-4 rounded bg-green-600" />
                <span className="text-gray-700">
                  Receitas: <strong>{formatarValor(totalReceitas)}</strong>
                </span>
              </li>
              <li className="flex items-center gap-2">
                <span className="h-4 w-4 rounded bg-red-600" />
                <span className="text-gray-700">
                  Despesas: <strong>{formatarValor(totalDespesas)}</strong>
                </span>
              </li>
              <li className="text-sm text-gray-600">
                Principal receita:{" "}
                {principalReceita
                  ? `${principalReceita.nome} (${formatarValor(principalReceita.valor)})`
                  : "nenhuma"}
              </li>
              <li className="text-sm text-gray-600">
                Principal despesa:{" "}
                {principalDespesa
                  ? `${principalDespesa.nome} (${formatarValor(principalDespesa.valor)})`
                  : "nenhuma"}
              </li>
            </ul>
          </div>

          <Link
            href="/movimentacoes"
            className="w-fit rounded-2xl border border-gray-500 bg-gray-300 px-4 py-2 text-sm font-semibold hover:bg-gray-400"
          >
            Visualização detalhada
          </Link>
        </section>
      )}
    </div>
  );
}