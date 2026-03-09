'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  UserIcon,
  UploadIcon,
  ImageIcon,
  StarIcon,
  CheckCircleIcon,
  ClockIcon,
  TrophyIcon,
  PencilIcon,
} from '@/components/Icons';
import { useAuth } from '@/context/AuthContext';
import { submissions, getSubmissionsByDesigner, currentContest } from '@/lib/data';

export default function PainelPage() {
  const router = useRouter();
  const { user, isLoading } = useAuth();
  const [mySubmissions, setMySubmissions] = useState<typeof submissions>([]);

  useEffect(() => {
    if (!isLoading && !user) {
      router.push('/login');
    }
    if (user) {
      setMySubmissions(getSubmissionsByDesigner(user.id));
    }
  }, [user, isLoading, router]);

  if (isLoading || !user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  const isAdmin = user.role === 'admin';

  // Admin Dashboard
  if (isAdmin) {
    const pendingCount = submissions.filter(s => s.status === 'pending').length;
    const reviewedCount = submissions.filter(s => s.status === 'reviewed').length;
    const finalistCount = submissions.filter(s => s.status === 'finalist').length;

    return (
      <>
        <section className="pt-32 pb-8 lg:pt-40 lg:pb-12 bg-gradient-to-br from-indigo-900 via-indigo-800 to-slate-900">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex items-center gap-4"
            >
              <div className="w-16 h-16 bg-amber-500 rounded-xl flex items-center justify-center">
                <UserIcon className="w-8 h-8 text-slate-900" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-white">Painel Administrativo</h1>
                <p className="text-white/70">Gerencie as submissões do concurso</p>
              </div>
            </motion.div>
          </div>
        </section>

        <section className="py-12 bg-slate-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Stats */}
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              <div className="bg-white rounded-xl p-6 shadow-sm">
                <div className="flex items-center justify-between mb-4">
                  <ImageIcon className="w-8 h-8 text-indigo-600" />
                  <span className="text-3xl font-bold text-slate-900">{submissions.length}</span>
                </div>
                <p className="text-slate-600">Total de Submissões</p>
              </div>
              <div className="bg-white rounded-xl p-6 shadow-sm">
                <div className="flex items-center justify-between mb-4">
                  <ClockIcon className="w-8 h-8 text-amber-500" />
                  <span className="text-3xl font-bold text-slate-900">{pendingCount}</span>
                </div>
                <p className="text-slate-600">Pendentes</p>
              </div>
              <div className="bg-white rounded-xl p-6 shadow-sm">
                <div className="flex items-center justify-between mb-4">
                  <CheckCircleIcon className="w-8 h-8 text-green-500" />
                  <span className="text-3xl font-bold text-slate-900">{reviewedCount}</span>
                </div>
                <p className="text-slate-600">Avaliadas</p>
              </div>
              <div className="bg-white rounded-xl p-6 shadow-sm">
                <div className="flex items-center justify-between mb-4">
                  <StarIcon className="w-8 h-8 text-amber-500" filled />
                  <span className="text-3xl font-bold text-slate-900">{finalistCount}</span>
                </div>
                <p className="text-slate-600">Finalistas</p>
              </div>
            </div>

            {/* Submissions Table */}
            <div className="bg-white rounded-xl shadow-sm overflow-hidden">
              <div className="px-6 py-4 border-b border-slate-100">
                <h2 className="text-lg font-semibold text-slate-900">Todas as Submissões</h2>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-slate-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Proposta</th>
                      <th className="px-6 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Designer</th>
                      <th className="px-6 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Status</th>
                      <th className="px-6 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Nota</th>
                      <th className="px-6 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Votos</th>
                      <th className="px-6 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Ações</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {submissions.map((submission) => (
                      <tr key={submission.id} className="hover:bg-slate-50">
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            <img src={submission.imageUrl} alt="" className="w-12 h-16 object-cover rounded" />
                            <span className="font-medium text-slate-900">{submission.title}</span>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-2">
                            <img src={submission.designerAvatar} alt="" className="w-8 h-8 rounded-full" />
                            <span className="text-slate-600">{submission.designerName}</span>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                            submission.status === 'finalist' ? 'bg-amber-100 text-amber-700' :
                            submission.status === 'reviewed' ? 'bg-green-100 text-green-700' :
                            submission.status === 'rejected' ? 'bg-red-100 text-red-700' :
                            'bg-slate-100 text-slate-600'
                          }`}>
                            {submission.status === 'finalist' ? 'Finalista' :
                             submission.status === 'reviewed' ? 'Avaliada' :
                             submission.status === 'rejected' ? 'Rejeitada' : 'Pendente'}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          {submission.rating > 0 ? (
                            <div className="flex items-center gap-1">
                              <StarIcon className="w-4 h-4 text-amber-500" filled />
                              {submission.rating}/5
                            </div>
                          ) : '-'}
                        </td>
                        <td className="px-6 py-4 text-slate-600">{submission.votes}</td>
                        <td className="px-6 py-4">
                          <button className="p-2 hover:bg-slate-100 rounded-lg transition-colors">
                            <PencilIcon className="w-4 h-4 text-slate-500" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </section>
      </>
    );
  }

  // Designer Dashboard
  return (
    <>
      <section className="pt-32 pb-8 lg:pt-40 lg:pb-12 bg-gradient-to-br from-indigo-900 via-indigo-800 to-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
          >
            <div className="flex items-center gap-4">
              <img
                src={user.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(user.name)}&background=4f46e5&color=fff`}
                alt={user.name}
                className="w-16 h-16 rounded-xl"
              />
              <div>
                <h1 className="text-2xl font-bold text-white">{user.name}</h1>
                <p className="text-white/70">Designer</p>
              </div>
            </div>
            <Link
              href="/enviar"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-amber-500 text-slate-900 font-semibold rounded-lg hover:bg-amber-400 transition-all"
            >
              <UploadIcon className="w-5 h-5" />
              Enviar Proposta
            </Link>
          </motion.div>
        </div>
      </section>

      <section className="py-12 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Stats */}
          <div className="grid sm:grid-cols-3 gap-6 mb-8">
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <ImageIcon className="w-8 h-8 text-indigo-600" />
                <span className="text-3xl font-bold text-slate-900">{mySubmissions.length}</span>
              </div>
              <p className="text-slate-600">Minhas Propostas</p>
              <p className="text-xs text-slate-400 mt-1">Máximo: 3</p>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <TrophyIcon className="w-8 h-8 text-amber-500" />
                <span className="text-3xl font-bold text-slate-900">
                  R$ {currentContest.prize.toLocaleString('pt-BR')}
                </span>
              </div>
              <p className="text-slate-600">Prêmio do Concurso</p>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <ClockIcon className="w-8 h-8 text-indigo-600" />
                <span className="text-xl font-bold text-slate-900">
                  {new Date(currentContest.deadline).toLocaleDateString('pt-BR')}
                </span>
              </div>
              <p className="text-slate-600">Prazo Final</p>
            </div>
          </div>

          {/* My Submissions */}
          <div className="bg-white rounded-xl shadow-sm">
            <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
              <h2 className="text-lg font-semibold text-slate-900">Minhas Propostas</h2>
              {mySubmissions.length < 3 && (
                <Link
                  href="/enviar"
                  className="text-sm text-indigo-600 font-medium hover:text-indigo-700"
                >
                  + Adicionar Proposta
                </Link>
              )}
            </div>

            {mySubmissions.length === 0 ? (
              <div className="p-12 text-center">
                <ImageIcon className="w-16 h-16 text-slate-300 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-slate-900 mb-2">
                  Nenhuma proposta enviada
                </h3>
                <p className="text-slate-500 mb-6">
                  Você ainda não enviou nenhuma proposta de capa.
                </p>
                <Link
                  href="/enviar"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-indigo-600 text-white font-semibold rounded-lg hover:bg-indigo-700 transition-all"
                >
                  <UploadIcon className="w-5 h-5" />
                  Enviar Primeira Proposta
                </Link>
              </div>
            ) : (
              <div className="p-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {mySubmissions.map((submission) => (
                  <div key={submission.id} className="bg-slate-50 rounded-xl overflow-hidden">
                    <img
                      src={submission.imageUrl}
                      alt={submission.title}
                      className="w-full aspect-[2/3] object-cover"
                    />
                    <div className="p-4">
                      <h3 className="font-semibold text-slate-900 mb-2">{submission.title}</h3>
                      <div className="flex items-center justify-between">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                          submission.status === 'finalist' ? 'bg-amber-100 text-amber-700' :
                          submission.status === 'reviewed' ? 'bg-green-100 text-green-700' :
                          submission.status === 'rejected' ? 'bg-red-100 text-red-700' :
                          'bg-slate-200 text-slate-600'
                        }`}>
                          {submission.status === 'finalist' ? 'Finalista' :
                           submission.status === 'reviewed' ? 'Avaliada' :
                           submission.status === 'rejected' ? 'Rejeitada' : 'Pendente'}
                        </span>
                        {submission.rating > 0 && (
                          <div className="flex items-center gap-1 text-sm">
                            <StarIcon className="w-4 h-4 text-amber-500" filled />
                            {submission.rating}/5
                          </div>
                        )}
                      </div>
                      {submission.feedback && (
                        <div className="mt-3 p-3 bg-white rounded-lg text-sm text-slate-600">
                          <strong className="text-slate-900">Feedback:</strong> {submission.feedback}
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
