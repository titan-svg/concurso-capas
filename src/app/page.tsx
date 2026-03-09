'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import {
  BookIcon,
  PaletteIcon,
  TrophyIcon,
  UsersIcon,
  ArrowRightIcon,
  ClockIcon,
  StarIcon,
} from '@/components/Icons';
import { submissions as allSubmissions, currentContest } from '@/lib/data';

const steps = [
  {
    icon: UsersIcon,
    title: 'Inscreva-se',
    description: 'Crie sua conta de designer e preencha seu perfil com portfolio.',
  },
  {
    icon: BookIcon,
    title: 'Conheça o Brief',
    description: 'Leia as diretrizes do concurso e entenda o projeto do livro.',
  },
  {
    icon: PaletteIcon,
    title: 'Crie & Envie',
    description: 'Desenvolva sua proposta de capa e envie até 3 designs.',
  },
  {
    icon: TrophyIcon,
    title: 'Ganhe',
    description: 'Concorra ao prêmio e tenha sua arte em uma publicação real.',
  },
];

function CountdownTimer({ deadline }: { deadline: string }) {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date().getTime();
      const target = new Date(deadline).getTime();
      const diff = target - now;

      if (diff > 0) {
        setTimeLeft({
          days: Math.floor(diff / (1000 * 60 * 60 * 24)),
          hours: Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
          minutes: Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((diff % (1000 * 60)) / 1000),
        });
      }
    }, 1000);

    return () => clearInterval(timer);
  }, [deadline]);

  return (
    <div className="flex gap-4">
      {Object.entries(timeLeft).map(([key, value]) => (
        <div key={key} className="text-center">
          <div className="text-3xl sm:text-4xl font-bold text-white">{value}</div>
          <div className="text-xs text-white/60 uppercase tracking-wider">
            {key === 'days' ? 'Dias' : key === 'hours' ? 'Horas' : key === 'minutes' ? 'Min' : 'Seg'}
          </div>
        </div>
      ))}
    </div>
  );
}

export default function Home() {
  const topSubmissions = allSubmissions.slice(0, 4);

  return (
    <>
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center bg-gradient-to-br from-indigo-900 via-indigo-800 to-slate-900 overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }} />
        </div>

        {/* Floating Elements */}
        <motion.div
          className="absolute top-1/4 right-1/4 w-64 h-64 bg-amber-500/10 rounded-full blur-3xl"
          animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
          transition={{ duration: 8, repeat: Infinity }}
        />
        <motion.div
          className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-indigo-600/20 rounded-full blur-3xl"
          animate={{ scale: [1.2, 1, 1.2], opacity: [0.2, 0.4, 0.2] }}
          transition={{ duration: 10, repeat: Infinity }}
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            {/* Content */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
                className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full text-white/90 text-sm mb-6"
              >
                <span className="w-2 h-2 bg-amber-500 rounded-full animate-pulse" />
                Concurso Aberto - Inscrições até {new Date(currentContest.deadline).toLocaleDateString('pt-BR')}
              </motion.div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
                Crie a
                <span className="text-amber-400"> Capa</span>
                <br />
                do Próximo
                <span className="text-amber-400"> Bestseller</span>
              </h1>

              <p className="text-lg text-white/70 mb-8 max-w-lg">
                Participe do nosso concurso de design e tenha a chance de ver sua arte
                na capa de um livro publicado. Prêmio de R$ {currentContest.prize.toLocaleString('pt-BR')}.
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  href="/inscricao"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-amber-500 text-slate-900 font-semibold rounded-lg hover:bg-amber-400 transition-all"
                >
                  Participar Agora
                  <ArrowRightIcon className="w-4 h-4" />
                </Link>
                <Link
                  href="/concurso"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 border-2 border-white/30 text-white font-semibold rounded-lg hover:bg-white/10 transition-all"
                >
                  Ver Regulamento
                </Link>
              </div>
            </motion.div>

            {/* Countdown Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="relative"
            >
              <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8 border border-white/10">
                <div className="flex items-center gap-3 mb-6">
                  <ClockIcon className="w-6 h-6 text-amber-400" />
                  <span className="text-white font-medium">Tempo Restante</span>
                </div>
                <CountdownTimer deadline={currentContest.deadline} />
                <div className="mt-8 pt-6 border-t border-white/10">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <div className="text-2xl font-bold text-amber-400">{allSubmissions.length}</div>
                      <div className="text-sm text-white/60">Propostas Enviadas</div>
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-amber-400">R$ {currentContest.prize.toLocaleString('pt-BR')}</div>
                      <div className="text-sm text-white/60">Prêmio</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Book Preview */}
              <div className="absolute -bottom-8 -right-8 w-32 h-40 bg-gradient-to-br from-amber-500/30 to-amber-600/30 rounded-lg blur-xl" />
            </motion.div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center pt-2">
            <div className="w-1 h-3 bg-white/50 rounded-full" />
          </div>
        </motion.div>
      </section>

      {/* How It Works */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-indigo-600 font-semibold text-sm uppercase tracking-wider">
              Como Funciona
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 mt-3 mb-4">
              Participe em 4 Passos
            </h2>
            <p className="text-slate-600 max-w-2xl mx-auto text-lg">
              Desde a inscrição até a premiação, nosso processo é simples e transparente.
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, index) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="relative text-center"
              >
                <div className="w-16 h-16 bg-indigo-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <step.icon className="w-8 h-8 text-indigo-600" />
                </div>
                <div className="absolute top-8 left-1/2 w-full h-0.5 bg-indigo-100 -z-10 hidden lg:block"
                     style={{ display: index === 3 ? 'none' : undefined }} />
                <span className="inline-block w-8 h-8 bg-indigo-600 text-white text-sm font-bold rounded-full leading-8 mb-4">
                  {index + 1}
                </span>
                <h3 className="text-xl font-bold text-slate-900 mb-2">{step.title}</h3>
                <p className="text-slate-600">{step.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Current Contest Preview */}
      <section className="py-20 lg:py-28 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="text-indigo-600 font-semibold text-sm uppercase tracking-wider">
                Concurso Atual
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mt-3 mb-4">
                {currentContest.bookTitle}
              </h2>
              <p className="text-slate-500 mb-2">por {currentContest.bookAuthor}</p>
              <span className="inline-block px-3 py-1 bg-indigo-100 text-indigo-700 text-sm font-medium rounded-full mb-6">
                {currentContest.bookGenre}
              </span>
              <p className="text-slate-600 mb-8 leading-relaxed">
                {currentContest.bookSynopsis}
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  href="/concurso"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-indigo-600 text-white font-semibold rounded-lg hover:bg-indigo-700 transition-all"
                >
                  Ver Detalhes Completos
                  <ArrowRightIcon className="w-4 h-4" />
                </Link>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="bg-white rounded-2xl p-6 shadow-lg">
                <h3 className="font-semibold text-slate-900 mb-4">Requisitos da Capa</h3>
                <ul className="space-y-3">
                  {currentContest.coverRequirements.map((req, index) => (
                    <li key={index} className="flex items-start gap-3 text-slate-600 text-sm">
                      <span className="w-5 h-5 bg-amber-100 text-amber-600 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 text-xs font-bold">
                        {index + 1}
                      </span>
                      {req}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-indigo-500/20 rounded-2xl blur-xl -z-10" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Featured Submissions */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <span className="text-indigo-600 font-semibold text-sm uppercase tracking-wider">
              Galeria
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mt-3 mb-4">
              Propostas em Destaque
            </h2>
            <p className="text-slate-600 max-w-2xl mx-auto">
              Confira algumas das propostas criativas enviadas pelos designers participantes.
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {topSubmissions.map((submission, index) => (
              <motion.div
                key={submission.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group"
              >
                <div className="relative overflow-hidden rounded-xl mb-4">
                  <img
                    src={submission.imageUrl}
                    alt={submission.title}
                    className="w-full aspect-[2/3] object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  {submission.status === 'finalist' && (
                    <div className="absolute top-3 left-3 px-2 py-1 bg-amber-500 text-white text-xs font-semibold rounded-full flex items-center gap-1">
                      <StarIcon className="w-3 h-3" filled />
                      Finalista
                    </div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                    <div>
                      <p className="text-white font-semibold">{submission.title}</p>
                      <p className="text-white/70 text-sm">por {submission.designerName}</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <Link
              href="/galeria"
              className="inline-flex items-center gap-2 text-indigo-600 font-semibold hover:text-indigo-700 transition-colors"
            >
              Ver Todas as Propostas
              <ArrowRightIcon className="w-4 h-4" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 lg:py-28 bg-indigo-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6">
              Pronto para Mostrar seu Talento?
            </h2>
            <p className="text-white/70 text-lg max-w-2xl mx-auto mb-8">
              Inscreva-se agora e faça parte do concurso. Sua arte pode ser a capa
              do próximo grande sucesso literário.
            </p>
            <Link
              href="/inscricao"
              className="inline-flex items-center gap-2 px-8 py-4 bg-amber-500 text-slate-900 font-semibold rounded-lg hover:bg-amber-400 transition-all"
            >
              Inscrever-se Gratuitamente
              <ArrowRightIcon className="w-5 h-5" />
            </Link>
          </motion.div>
        </div>
      </section>
    </>
  );
}
