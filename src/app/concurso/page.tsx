'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  BookIcon,
  CalendarIcon,
  TrophyIcon,
  DocumentIcon,
  CheckCircleIcon,
  ArrowRightIcon,
} from '@/components/Icons';
import { currentContest } from '@/lib/data';

export default function ConcursoPage() {
  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-20 lg:pt-40 lg:pb-28 bg-gradient-to-br from-indigo-900 via-indigo-800 to-slate-900 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }} />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl"
          >
            <span className="text-amber-400 font-semibold text-sm uppercase tracking-wider">
              Concurso Atual
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mt-3 mb-6">
              {currentContest.bookTitle}
            </h1>
            <p className="text-xl text-white/70">
              por {currentContest.bookAuthor} | {currentContest.bookGenre}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contest Details */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-12">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-12">
              {/* Synopsis */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                <div className="flex items-center gap-3 mb-4">
                  <BookIcon className="w-6 h-6 text-indigo-600" />
                  <h2 className="text-2xl font-bold text-slate-900">Sobre o Livro</h2>
                </div>
                <p className="text-slate-600 leading-relaxed text-lg">
                  {currentContest.bookSynopsis}
                </p>
              </motion.div>

              {/* Requirements */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                <div className="flex items-center gap-3 mb-4">
                  <DocumentIcon className="w-6 h-6 text-indigo-600" />
                  <h2 className="text-2xl font-bold text-slate-900">Requisitos da Capa</h2>
                </div>
                <ul className="space-y-4">
                  {currentContest.coverRequirements.map((req, index) => (
                    <li key={index} className="flex items-start gap-4 bg-slate-50 p-4 rounded-xl">
                      <span className="w-8 h-8 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center flex-shrink-0 font-bold text-sm">
                        {index + 1}
                      </span>
                      <span className="text-slate-700">{req}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>

              {/* Rules */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                <div className="flex items-center gap-3 mb-4">
                  <CheckCircleIcon className="w-6 h-6 text-indigo-600" />
                  <h2 className="text-2xl font-bold text-slate-900">Regulamento</h2>
                </div>
                <ul className="space-y-3">
                  {currentContest.rules.map((rule, index) => (
                    <li key={index} className="flex items-start gap-3 text-slate-600">
                      <span className="w-5 h-5 bg-amber-100 text-amber-600 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                        <CheckCircleIcon className="w-3 h-3" />
                      </span>
                      {rule}
                    </li>
                  ))}
                </ul>
              </motion.div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Prize Card */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="bg-gradient-to-br from-amber-500 to-amber-600 rounded-2xl p-6 text-slate-900"
              >
                <TrophyIcon className="w-12 h-12 mb-4" />
                <h3 className="text-lg font-semibold mb-2">Prêmio</h3>
                <div className="text-4xl font-bold mb-4">
                  R$ {currentContest.prize.toLocaleString('pt-BR')}
                </div>
                <p className="text-slate-800/80 text-sm">
                  + Sua arte na capa do livro publicado
                </p>
              </motion.div>

              {/* Deadline Card */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="bg-slate-900 rounded-2xl p-6 text-white"
              >
                <CalendarIcon className="w-8 h-8 text-amber-400 mb-4" />
                <h3 className="text-lg font-semibold mb-2">Prazo Final</h3>
                <div className="text-2xl font-bold mb-2">
                  {new Date(currentContest.deadline).toLocaleDateString('pt-BR', {
                    day: 'numeric',
                    month: 'long',
                    year: 'numeric',
                  })}
                </div>
                <p className="text-white/60 text-sm">às 23:59 (horário de Brasília)</p>
              </motion.div>

              {/* CTA */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="bg-indigo-50 rounded-2xl p-6"
              >
                <h3 className="text-lg font-semibold text-slate-900 mb-4">
                  Pronto para participar?
                </h3>
                <p className="text-slate-600 text-sm mb-4">
                  Inscreva-se agora e envie sua proposta de capa.
                </p>
                <Link
                  href="/inscricao"
                  className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 bg-indigo-600 text-white font-semibold rounded-lg hover:bg-indigo-700 transition-all"
                >
                  Participar
                  <ArrowRightIcon className="w-4 h-4" />
                </Link>
              </motion.div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
