"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import CategoriaForm from "@/app/components/CategoriaForm";
import { Categoria } from "@/app/types/categorias";

export default function EditarCategoriaPage() {
  const { id } = useParams<{ id: string }>();
  const [categoria, setCategoria] = useState<Categoria | null>(null);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState("");

  useEffect(() => {
    async function carregar() {
      try {
        const response = await fetch(`/api/categorias/${id}`);
        if (response.ok) {
          setCategoria(await response.json());
        } else {
          setErro(response.status === 404 ? "Categoria não encontrada." : "Erro ao carregar a categoria.");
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
      <h2 className="text-2xl font-bold text-gray-700">Editar categoria</h2>
      {carregando && <p className="text-gray-500">Carregando...</p>}
      {erro && <p className="font-bold text-red-600">{erro}</p>}
      {categoria && <CategoriaForm categoria={categoria} />}
    </div>
  );
}