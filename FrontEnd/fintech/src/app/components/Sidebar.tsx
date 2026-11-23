"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";


const links = [
  { href: "/", label: "Página Inicial" },
  { href: "/movimentacoes", label: "Movimentações" },
  { href: "/metas", label: "Metas" },
  { href: "/categorias", label: "Categorias" },
];

export default function Sidebar(){
    const pathname = usePathname();

    return(
    <nav className="flex w-60 flex-col gap-4 bg-gray-300 p-6">
      {links.map((link) => (
        <Link
          key={link.href}
          href={link.href}
          className={`text-lg font-bold ${
            pathname === link.href ? "text-gray-900" : "text-gray-500 hover:text-gray-700"
          }`}
        >
          {link.label}
        </Link>
      ))}
    </nav>)
    }