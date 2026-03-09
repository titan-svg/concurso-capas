'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  GridIcon,
  FilterIcon,
  StarIcon,
  HeartIcon,
  EyeIcon,
} from '@/components/Icons';
import { submissions } from '@/lib/data';

const filters = [
  { id: 'all', label: 'Todas' },
  { id: 'finalist', label: 'Finalistas' },
  { id: 'reviewed', label: 'Avaliadas' },
  { id: 'pending', label: 'Pendentes' },
];

export default function GaleriaPage() {
  const [activeFilter, setActiveFilter] = useState('all');
  const [selectedSubmission, setSelectedSubmission] = useState<typeof submissions[0] | null>(null);

  const filteredSubmissions = activeFilter === 'all'
    ? submissions
    : submissions.filter(s => s.status === activeFilter);

  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-12 lg:pt-40 lg:pb-16 bg-gradient-to-br from-indigo-900 via-indigo-800 to-slate-900 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }} />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <GridIcon className="w-16 h-16 text-amber-400 mx-auto mb-6" />
            <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4">
              Galeria de Propostas
            </h1>
            <p className="text-xl text-white/70 max-w-2xl mx-auto">
              Explore todas as propostas criativas enviadas pelos designers participantes.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Gallery */}
      <section className="py-16 lg:py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Filters */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-wrap items-center justify-between gap-4 mb-8"
          >
            <div className="flex items-center gap-2">
              <FilterIcon className="w-5 h-5 text-slate-400" />
              <span className="text-slate-600 font-medium">Filtrar:</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {filters.map((filter) => (
                <button
                  key={filter.id}
                  onClick={() => setActiveFilter(filter.id)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                    activeFilter === filter.id
                      ? 'bg-indigo-600 text-white'
                      : 'bg-white text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  {filter.label}
                </button>
              ))}
            </div>
          </motion.div>

          {/* Results count */}
          <p className="text-slate-500 mb-6">
            {filteredSubmissions.length} proposta{filteredSubmissions.length !== 1 ? 's' : ''} encontrada{filteredSubmissions.length !== 1 ? 's' : ''}
          </p>

          {/* Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredSubmissions.map((submission, index) => (
              <motion.div
                key={submission.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className="group cursor-pointer"
                onClick={() => setSelectedSubmission(submission)}
              >
                <div className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow">
                  <div className="relative overflow-hidden">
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
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                      <button className="w-full py-2 bg-white/90 text-slate-900 rounded-lg font-medium text-sm flex items-center justify-center gap-2">
                        <EyeIcon className="w-4 h-4" />
                        Ver Detalhes
                      </button>
                    </div>
                  </div>
                  <div className="p-4">
                    <h3 className="font-semibold text-slate-900 mb-1">{submission.title}</h3>
                    <div className="flex items-center gap-2 mb-3">
                      <img
                        src={submission.designerAvatar}
                        alt={submission.designerName}
                        className="w-6 h-6 rounded-full"
                      />
                      <span className="text-sm text-slate-600">{submission.designerName}</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <div className="flex items-center gap-1 text-slate-500">
                        <HeartIcon className="w-4 h-4" />
                        {submission.votes}
                      </div>
                      {submission.rating > 0 && (
                        <div className="flex items-center gap-1 text-amber-500">
                          <StarIcon className="w-4 h-4" filled />
                          {submission.rating}/5
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Modal */}
      {selectedSubmission && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/80 backdrop-blur-sm"
          onClick={() => setSelectedSubmission(null)}
        >
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="grid md:grid-cols-2 gap-6 p-6">
              <div>
                <img
                  src={selectedSubmission.imageUrl}
                  alt={selectedSubmission.title}
                  className="w-full rounded-xl"
                />
              </div>
              <div>
                <div className="flex items-start justify-between mb-4">
                  <div>
                    {selectedSubmission.status === 'finalist' && (
                      <span className="inline-flex items-center gap-1 px-2 py-1 bg-amber-100 text-amber-700 text-xs font-semibold rounded-full mb-2">
                        <StarIcon className="w-3 h-3" filled />
                        Finalista
                      </span>
                    )}
                    <h2 className="text-2xl font-bold text-slate-900">{selectedSubmission.title}</h2>
                  </div>
                  <button
                    onClick={() => setSelectedSubmission(null)}
                    className="p-2 hover:bg-slate-100 rounded-lg transition-colors"
                  >
                    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>

                <div className="flex items-center gap-3 mb-6">
                  <img
                    src={selectedSubmission.designerAvatar}
                    alt={selectedSubmission.designerName}
                    className="w-10 h-10 rounded-full"
                  />
                  <div>
                    <p className="font-medium text-slate-900">{selectedSubmission.designerName}</p>
                    <p className="text-sm text-slate-500">Designer</p>
                  </div>
                </div>

                <div className="mb-6">
                  <h3 className="font-semibold text-slate-900 mb-2">Descrição</h3>
                  <p className="text-slate-600">{selectedSubmission.description}</p>
                </div>

                <div className="flex items-center gap-6 mb-6">
                  <div className="flex items-center gap-2">
                    <HeartIcon className="w-5 h-5 text-red-500" />
                    <span className="font-semibold">{selectedSubmission.votes} votos</span>
                  </div>
                  {selectedSubmission.rating > 0 && (
                    <div className="flex items-center gap-2">
                      <StarIcon className="w-5 h-5 text-amber-500" filled />
                      <span className="font-semibold">{selectedSubmission.rating}/5</span>
                    </div>
                  )}
                </div>

                {selectedSubmission.feedback && (
                  <div className="bg-slate-50 rounded-xl p-4">
                    <h3 className="font-semibold text-slate-900 mb-2">Feedback do Júri</h3>
                    <p className="text-slate-600 text-sm">{selectedSubmission.feedback}</p>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </>
  );
}
