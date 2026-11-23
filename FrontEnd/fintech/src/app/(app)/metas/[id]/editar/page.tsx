"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import MetaForm from "@/app/components/MetaForm";
import { Meta } from "../../../../types/meta";

export default function EditarMetaPage() {
  const { id } = useParams<{ id: string }>();
  const [meta, setMeta] = useState<Meta | null>(null);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState("");

  useEffect(() => {
    async function carregar() {
      try {
        const response = await fetch(`/api/metas/${id}`);
        if (response.ok) {
          setMeta(await response.json());
        } else {
          setErro(response.status === 404 ? "Meta não encontrada." : "Erro ao carregar a meta.");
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
      <h2 className="text-2xl font-bold text-gray-700">Editar meta</h2>
      {carregando && <p className="text-gray-500">Carregando...</p>}
      {erro && <p className="font-bold text-red-600">{erro}</p>}
      {meta && <MetaForm meta={meta} />}
    </div>
  );
}