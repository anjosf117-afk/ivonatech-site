import "./globals.css";
import type { Metadata } from "next";
import Header from "../Components/Layout/Header";

export const metadata: Metadata = {
  title: "IvonaTech",
  description: "Tecnologia com propósito. Criando presenças digitais inteligentes.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR">
      <body className="text-zinc-900 antialiased relative">
        {/* Glow roxo */}
        <div
          style={{
            position: "fixed",
            top: -220,
            right: -220,
            width: 520,
            height: 520,
            background:
              "radial-gradient(circle, rgba(124,58,237,0.18) 0%, transparent 70%)",
            filter: "blur(120px)",
            zIndex: -1,
            pointerEvents: "none",
          }}
        />
        <Header />

        {/* Espaço para o header fixo (ajuste se quiser mais/menos) */}
        <div className="h-[92px] md:h-[104px]" />

        {children}
      </body>
    </html>
  );
}