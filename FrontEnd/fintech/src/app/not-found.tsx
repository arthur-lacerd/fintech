import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-gray-100">
      <h1 className="text-8xl font-bold text-gray-400">404</h1>
      <h2 className="text-2xl font-bold text-gray-700">Página não encontrada</h2>
      <p className="text-gray-500">O endereço que você tentou acessar não existe.</p>
      <Link
        href="/"
        className="rounded-2xl border border-gray-500 bg-gray-300 px-6 py-2 font-bold text-gray-700 hover:bg-gray-400"
      >
        Voltar para o início
      </Link>
    </div>
  );
}