'use client';

import Link from 'next/link';
import { BookIcon } from './Icons';

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-2">
            <Link href="/" className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-indigo-600 rounded-lg flex items-center justify-center">
                <BookIcon className="w-6 h-6 text-white" />
              </div>
              <div>
                <span className="text-xl font-bold">Capa</span>
                <span className="text-xl font-light text-amber-400">Contest</span>
              </div>
            </Link>
            <p className="text-slate-400 text-sm max-w-sm">
              Plataforma de concurso para designers gráficos criarem capas de livros incríveis.
              Conectando autores e artistas.
            </p>
          </div>

          {/* Links */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-amber-400 mb-4">
              Plataforma
            </h3>
            <ul className="space-y-3">
              <li>
                <Link href="/concurso" className="text-slate-400 hover:text-white transition-colors text-sm">
                  Concurso Atual
                </Link>
              </li>
              <li>
                <Link href="/galeria" className="text-slate-400 hover:text-white transition-colors text-sm">
                  Galeria
                </Link>
              </li>
              <li>
                <Link href="/inscricao" className="text-slate-400 hover:text-white transition-colors text-sm">
                  Participar
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-amber-400 mb-4">
              Legal
            </h3>
            <ul className="space-y-3">
              <li>
                <Link href="/termos" className="text-slate-400 hover:text-white transition-colors text-sm">
                  Termos de Uso
                </Link>
              </li>
              <li>
                <Link href="/privacidade" className="text-slate-400 hover:text-white transition-colors text-sm">
                  Privacidade
                </Link>
              </li>
              <li>
                <Link href="/regras" className="text-slate-400 hover:text-white transition-colors text-sm">
                  Regulamento
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-slate-800">
          <p className="text-slate-500 text-sm text-center">
            © {new Date().getFullYear()} CapaContest. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
