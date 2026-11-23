"use client";

import { useRouter } from "next/navigation";
import { useAuth } from "../context/AuthContext/AuthContext";

export default function Header() {
  const { usuario, logout } = useAuth();
  const router = useRouter();

  function sair() {
    logout();
    router.replace("/login");
  }

  return (
    <header className="flex items-center justify-between bg-gray-100 px-6 py-3">
      <div className="flex items-center gap-3">
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gray-300 text-2xl">
          👤
        </div>
        <span className="font-bold text-gray-700">{usuario?.nome}</span>
        <button
          onClick={sair}
          className="rounded-2xl border border-gray-500 bg-gray-300 px-4 py-1 text-sm font-bold text-gray-700 hover:bg-gray-400"
        >
          Sair
        </button>
      </div>
      <h1 className="text-5xl font-bold tracking-wide text-gray-400">FINTECH</h1>
    </header>
  );
}