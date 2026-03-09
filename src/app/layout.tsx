import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { AuthProvider } from "@/context/AuthContext";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "CapaContest - Concurso de Design de Capa de Livro",
  description: "Participe do nosso concurso de design de capa de livro. Envie suas propostas criativas e concorra a prêmios incríveis.",
  keywords: "design, capa de livro, concurso, design gráfico, ilustração, editorial",
  openGraph: {
    title: "CapaContest - Concurso de Design de Capa",
    description: "Participe do nosso concurso e mostre seu talento criativo.",
    type: "website",
    locale: "pt_BR",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body className={`${inter.variable} antialiased`}>
        <AuthProvider>
          <Navbar />
          <main>{children}</main>
          <Footer />
        </AuthProvider>
      </body>
    </html>
  );
}
