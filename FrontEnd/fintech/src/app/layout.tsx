import type { Metadata } from "next";
import { Quicksand } from "next/font/google";
import "./globals.css";
import { AuthProvider } from "./context/AuthContext/AuthContext";

const quicksand = Quicksand({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Fintech",
  description: "Controle financeiro pessoal",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-br" className="h-full">

      <body className={`${quicksand.className} h-full flex flex-col`}>
                   <AuthProvider>{children}</AuthProvider> 
      </body>

    </html>
  );
}

