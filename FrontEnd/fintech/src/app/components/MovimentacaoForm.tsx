"use client";

import { FormEvent, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "../context/AuthContext/AuthContext";
import { Movimentacao } from "../types/movimentacao";

type Categoria = { id: number; nome: string };

type Props = {
  movimentacao?: Movimentacao; // se vier, é edição; se não vier, é criação
};

export default function MovimentacaoForm({ movimentacao }: Props) {
  const { usuario } = useAuth();
  const router = useRouter();

  const [carregandoCategorias, setCarregandoCategorias] = useState(true);
  const [categorias, setCategorias] = useState<Categoria[]>([]);
  const [form, setForm] = useState({
    nome: movimentacao?.nome ?? "",
    valor: movimentacao ? String(movimentacao.valor) : "",
    tipoMovimentacao: movimentacao?.tipoMovimentacao ?? "DESPESA",
    tipoRecorrencia: movimentacao?.tipoRecorrencia ?? "VARIAVEL",
    dataMovimentacao: movimentacao?.dataMovimentacao ?? "",
    idCategoria: movimentacao ? String(movimentacao.idCategoria) : "",
  });
  const [erro, setErro] = useState("");
  const [salvando, setSalvando] = useState(false);

  function atualizar(campo: string, valor: string) {
    setForm({ ...form, [campo]: valor });
  }

  useEffect(() => {
    async function carregarCategorias() {
      try {
        const response = await fetch(`/api/categorias?idUsuario=${usuario?.id}`);
        if (response.ok) {
          const data = await response.json();
          setCategorias(data);
        } else {
          setErro("Não foi possível carregar as categorias.");
        }
      } catch {
        setErro("Servidor indisponível.");
      } finally {
        setCarregandoCategorias(false);
      }
    }
    if (usuario) carregarCategorias();
  }, [usuario]);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErro("");
    setSalvando(true);

    const corpo = {
      idUsuario: usuario?.id,
      idCategoria: Number(form.idCategoria),
      nome: form.nome,
      valor: Number(form.valor),
      tipoMovimentacao: form.tipoMovimentacao,
      tipoRecorrencia: form.tipoRecorrencia,
      dataMovimentacao: form.dataMovimentacao,
    };

    try {
      const editando = Boolean(movimentacao);
      const metodo = editando ? "PUT" : "POST";
      const url = editando
        ? `/api/movimentacoes/${movimentacao?.id}`
        : "/api/movimentacoes";

      const response = await fetch(url, {
        method: metodo,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(corpo),
      });

      if (response.ok) {
        router.push("/movimentacoes");
      } else if (response.status === 400) {
        setErro("Dados inválidos. Confira os campos e tente de novo.");
      } else if (response.status === 404) {
        setErro("Usuário, categoria ou movimentação não encontrados.");
      } else {
        setErro("Não foi possível salvar a movimentação.");
      }
    } catch {
      setErro("Servidor indisponível.");
    } finally {
      setSalvando(false);
    }
  }

  const campo = "rounded-2xl border border-gray-500 bg-gray-300 px-4 py-2 outline-none";
  const semCategorias = !carregandoCategorias && categorias.length === 0;

  return (
    <form onSubmit={handleSubmit} className="flex max-w-lg flex-col gap-4 rounded-2xl bg-gray-200 p-8">
      <input className={campo} placeholder="Nome" value={form.nome}
        onChange={(e) => atualizar("nome", e.target.value)} required />

      <input className={campo} type="number" step="0.01" min="0.01" placeholder="Valor"
        value={form.valor} onChange={(e) => atualizar("valor", e.target.value)} required />

      <div className="flex gap-4">
        <select className={`${campo} flex-1`} value={form.tipoMovimentacao}
          onChange={(e) => atualizar("tipoMovimentacao", e.target.value)}>
          <option value="RECEITA">Receita</option>
          <option value="DESPESA">Despesa</option>
        </select>
        <select className={`${campo} flex-1`} value={form.tipoRecorrencia}
          onChange={(e) => atualizar("tipoRecorrencia", e.target.value)}>
          <option value="FIXA">Fixa</option>
          <option value="VARIAVEL">Variável</option>
        </select>
      </div>

      <select className={campo} value={form.idCategoria}
        onChange={(e) => atualizar("idCategoria", e.target.value)}
        disabled={carregandoCategorias || semCategorias} required>
        <option value="">
          {carregandoCategorias ? "Carregando categorias..." : "Selecione a categoria"}
        </option>
        {categorias.map((c) => (
          <option key={c.id} value={c.id}>{c.nome}</option>
        ))}
      </select>

      {semCategorias && (
        <p className="text-sm text-gray-600">
          Você ainda não tem categorias. Cadastre uma antes de criar uma movimentação.
        </p>
      )}

      <input className={campo} type="date" value={form.dataMovimentacao}
        onChange={(e) => atualizar("dataMovimentacao", e.target.value)} required />

      {erro && <p className="text-sm font-bold text-red-600">{erro}</p>}

      <button type="submit" disabled={salvando || carregandoCategorias || semCategorias}
        className="rounded-2xl border border-gray-500 bg-gray-300 px-6 py-2 font-bold text-gray-700 hover:bg-gray-400 disabled:opacity-50">
        {salvando ? "Salvando..." : movimentacao ? "Salvar alterações" : "Criar movimentação"}
      </button>
    </form>
  );
}