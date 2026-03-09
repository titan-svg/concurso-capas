'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { BookIcon, MenuIcon, XMarkIcon, UserIcon } from './Icons';
import { useAuth } from '@/context/AuthContext';

const navigation = [
  { name: 'Início', href: '/' },
  { name: 'Concurso', href: '/concurso' },
  { name: 'Galeria', href: '/galeria' },
];

export default function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { user, logout } = useAuth();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/95 backdrop-blur-md shadow-sm'
          : 'bg-transparent'
      }`}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 sm:gap-3">
            <div className={`w-9 h-9 sm:w-10 sm:h-10 rounded-lg flex items-center justify-center ${
              isScrolled ? 'bg-indigo-600' : 'bg-white/10 backdrop-blur-sm'
            }`}>
              <BookIcon className={`w-5 h-5 sm:w-6 sm:h-6 ${isScrolled ? 'text-white' : 'text-white'}`} />
            </div>
            <div>
              <span className={`text-lg sm:text-xl font-bold tracking-tight ${
                isScrolled ? 'text-slate-900' : 'text-white'
              }`}>
                Capa
              </span>
              <span className={`text-lg sm:text-xl font-light ${
                isScrolled ? 'text-indigo-600' : 'text-amber-400'
              }`}>
                Contest
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-1">
            {navigation.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`relative px-4 py-2 text-sm font-medium transition-colors ${
                    isScrolled
                      ? isActive
                        ? 'text-indigo-600'
                        : 'text-slate-600 hover:text-slate-900'
                      : isActive
                        ? 'text-white'
                        : 'text-white/80 hover:text-white'
                  }`}
                >
                  {item.name}
                  {isActive && (
                    <motion.div
                      layoutId="navbar-indicator"
                      className={`absolute bottom-0 left-4 right-4 h-0.5 ${
                        isScrolled ? 'bg-indigo-600' : 'bg-amber-400'
                      }`}
                    />
                  )}
                </Link>
              );
            })}
          </div>

          {/* Auth Buttons */}
          <div className="hidden lg:flex items-center gap-3">
            {user ? (
              <>
                <Link
                  href="/painel"
                  className={`inline-flex items-center gap-2 px-4 py-2 text-sm font-medium transition-colors ${
                    isScrolled
                      ? 'text-slate-600 hover:text-slate-900'
                      : 'text-white/80 hover:text-white'
                  }`}
                >
                  <UserIcon className="w-4 h-4" />
                  {user.name.split(' ')[0]}
                </Link>
                <button
                  onClick={logout}
                  className={`px-4 py-2 text-sm font-medium rounded-lg transition-all ${
                    isScrolled
                      ? 'text-slate-600 hover:bg-slate-100'
                      : 'text-white/80 hover:bg-white/10'
                  }`}
                >
                  Sair
                </button>
              </>
            ) : (
              <>
                <Link
                  href="/login"
                  className={`px-4 py-2 text-sm font-medium transition-colors ${
                    isScrolled
                      ? 'text-slate-600 hover:text-slate-900'
                      : 'text-white/80 hover:text-white'
                  }`}
                >
                  Entrar
                </Link>
                <Link
                  href="/inscricao"
                  className={`inline-flex items-center px-5 py-2.5 rounded-lg text-sm font-semibold transition-all ${
                    isScrolled
                      ? 'bg-indigo-600 text-white hover:bg-indigo-700'
                      : 'bg-amber-500 text-slate-900 hover:bg-amber-400'
                  }`}
                >
                  Participar
                </Link>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className={`lg:hidden p-2 rounded-lg transition-colors ${
              isScrolled
                ? 'text-slate-900 hover:bg-slate-100'
                : 'text-white hover:bg-white/10'
            }`}
          >
            {isOpen ? <XMarkIcon className="w-6 h-6" /> : <MenuIcon className="w-6 h-6" />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-white border-t border-slate-100"
          >
            <div className="px-4 py-4 space-y-1">
              {navigation.map((item) => {
                const isActive = pathname === item.href;
                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    onClick={() => setIsOpen(false)}
                    className={`block px-4 py-3 rounded-lg text-base font-medium transition-colors ${
                      isActive
                        ? 'bg-indigo-50 text-indigo-600'
                        : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                    }`}
                  >
                    {item.name}
                  </Link>
                );
              })}
              <div className="pt-3 border-t border-slate-100 space-y-2">
                {user ? (
                  <>
                    <Link
                      href="/painel"
                      onClick={() => setIsOpen(false)}
                      className="block px-4 py-3 rounded-lg text-base font-medium text-slate-600 hover:bg-slate-50"
                    >
                      Meu Painel
                    </Link>
                    <button
                      onClick={() => { logout(); setIsOpen(false); }}
                      className="block w-full text-left px-4 py-3 rounded-lg text-base font-medium text-slate-600 hover:bg-slate-50"
                    >
                      Sair
                    </button>
                  </>
                ) : (
                  <>
                    <Link
                      href="/login"
                      onClick={() => setIsOpen(false)}
                      className="block px-4 py-3 rounded-lg text-base font-medium text-slate-600 hover:bg-slate-50"
                    >
                      Entrar
                    </Link>
                    <Link
                      href="/inscricao"
                      onClick={() => setIsOpen(false)}
                      className="block w-full px-4 py-3 bg-indigo-600 text-white rounded-lg text-center font-semibold"
                    >
                      Participar do Concurso
                    </Link>
                  </>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
