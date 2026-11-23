"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import MovimentacaoForm from "@/app/components/MovimentacaoForm";
import { Movimentacao } from "@/app/types/movimentacao";

export default function EditarMovimentacaoPage() {
  const { id } = useParams<{ id: string }>();
  const [movimentacao, setMovimentacao] = useState<Movimentacao | null>(null);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState("");

  useEffect(() => {
    async function carregar() {
      try {
        const response = await fetch(`/api/movimentacoes/${id}`);
        if (response.ok) {
          setMovimentacao(await response.json());
        } else {
          setErro(response.status === 404 ? "Movimentação não encontrada." : "Erro ao carregar a movimentação.");
        }
      } catch {
        setErro("Servidor indisponível.");
      } finally {
        setCarregando(false);
      }
    }
    carregar();
  }, [id]);
    

  return (
    <div className="flex flex-col gap-6">
      <h2 className="text-2xl font-bold text-gray-700">Editar movimentação</h2>
      {carregando && <p className="text-gray-500">Carregando...</p>}
      {erro && <p className="font-bold text-red-600">{erro}</p>}
      {movimentacao && <MovimentacaoForm movimentacao={movimentacao} />}
    </div>
  );
}