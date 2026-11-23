"use client";

import { createContext, useContext, useEffect, useState, ReactNode } from "react";

export type Usuario = {
  id: number; 
  nome: string;
  email: string;
  cpf: string;
};

type AuthContextType = {
  usuario: Usuario | null;
  carregando: boolean;
  login: (usuario: Usuario) => void;
  logout: () => void;
};

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [usuario, setUsuario] = useState<Usuario | null>(null);
  const [carregando, setCarregando] = useState(true);

  useEffect(() => {
    const salvo = localStorage.getItem("usuario");
    if (salvo) setUsuario(JSON.parse(salvo));
    setCarregando(false);
  }, []);

  function login(u: Usuario) {
    setUsuario(u);
    localStorage.setItem("usuario", JSON.stringify(u));
  }

  function logout() {
    setUsuario(null);
    localStorage.removeItem("usuario");
  }

  return (
    <AuthContext.Provider value={{ usuario, carregando, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth deve ser usado dentro de AuthProvider");
  return ctx;
}