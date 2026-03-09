'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  UploadIcon,
  ImageIcon,
  CheckCircleIcon,
  ArrowRightIcon,
} from '@/components/Icons';
import { useAuth } from '@/context/AuthContext';
import { getSubmissionsByDesigner } from '@/lib/data';

// Sample book cover images for demo
const sampleImages = [
  'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400&h=600&fit=crop',
  'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=400&h=600&fit=crop',
  'https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=400&h=600&fit=crop',
  'https://images.unsplash.com/photo-1476275466078-4007374efbbe?w=400&h=600&fit=crop',
  'https://images.unsplash.com/photo-1495446815901-a7297e633e8d?w=400&h=600&fit=crop',
  'https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=400&h=600&fit=crop',
];

export default function EnviarPage() {
  const router = useRouter();
  const { user, isLoading } = useAuth();
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    imageUrl: '',
  });
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [submissionCount, setSubmissionCount] = useState(0);

  useEffect(() => {
    if (!isLoading && !user) {
      router.push('/login');
    }
    if (user) {
      const mySubmissions = getSubmissionsByDesigner(user.id);
      setSubmissionCount(mySubmissions.length);
    }
  }, [user, isLoading, router]);

  if (isLoading || !user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (user.role === 'admin') {
    router.push('/painel');
    return null;
  }

  if (submissionCount >= 3) {
    return (
      <>
        <section className="pt-32 pb-12 lg:pt-40 lg:pb-16 bg-gradient-to-br from-indigo-900 via-indigo-800 to-slate-900">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <CheckCircleIcon className="w-16 h-16 text-amber-400 mx-auto mb-6" />
              <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4">
                Limite Atingido
              </h1>
              <p className="text-xl text-white/70 max-w-2xl mx-auto">
                Você já enviou o máximo de 3 propostas permitidas.
              </p>
            </motion.div>
          </div>
        </section>
        <section className="py-16 bg-slate-50">
          <div className="max-w-md mx-auto px-4 text-center">
            <Link
              href="/painel"
              className="inline-flex items-center gap-2 px-6 py-3 bg-indigo-600 text-white font-semibold rounded-lg hover:bg-indigo-700 transition-all"
            >
              Ver Minhas Propostas
              <ArrowRightIcon className="w-4 h-4" />
            </Link>
          </div>
        </section>
      </>
    );
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    const imageUrl = selectedImage || formData.imageUrl;
    if (!imageUrl) {
      setError('Selecione ou insira uma imagem');
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch('/api/submissions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          designerId: user.id,
          title: formData.title,
          description: formData.description,
          imageUrl,
        }),
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error || 'Erro ao enviar proposta');
      }

      setIsSuccess(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erro ao enviar proposta');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSuccess) {
    return (
      <>
        <section className="pt-32 pb-12 lg:pt-40 lg:pb-16 bg-gradient-to-br from-indigo-900 via-indigo-800 to-slate-900">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
            >
              <div className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircleIcon className="w-10 h-10 text-white" />
              </div>
              <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4">
                Proposta Enviada!
              </h1>
              <p className="text-xl text-white/70 max-w-2xl mx-auto">
                Sua proposta foi recebida com sucesso e será avaliada pela nossa equipe.
              </p>
            </motion.div>
          </div>
        </section>
        <section className="py-16 bg-slate-50">
          <div className="max-w-md mx-auto px-4 text-center space-y-4">
            <Link
              href="/painel"
              className="block w-full px-6 py-3 bg-indigo-600 text-white font-semibold rounded-lg hover:bg-indigo-700 transition-all"
            >
              Ver Minhas Propostas
            </Link>
            {submissionCount < 2 && (
              <button
                onClick={() => {
                  setIsSuccess(false);
                  setFormData({ title: '', description: '', imageUrl: '' });
                  setSelectedImage(null);
                }}
                className="block w-full px-6 py-3 border-2 border-indigo-600 text-indigo-600 font-semibold rounded-lg hover:bg-indigo-50 transition-all"
              >
                Enviar Outra Proposta
              </button>
            )}
          </div>
        </section>
      </>
    );
  }

  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-12 lg:pt-40 lg:pb-16 bg-gradient-to-br from-indigo-900 via-indigo-800 to-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <UploadIcon className="w-16 h-16 text-amber-400 mx-auto mb-6" />
            <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4">
              Enviar Proposta
            </h1>
            <p className="text-xl text-white/70 max-w-2xl mx-auto">
              Proposta {submissionCount + 1} de 3
            </p>
          </motion.div>
        </div>
      </section>

      {/* Form */}
      <section className="py-16 lg:py-20 bg-slate-50">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-2xl p-8 shadow-sm"
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="title" className="block text-sm font-medium text-slate-700 mb-2">
                  Título da Proposta *
                </label>
                <input
                  type="text"
                  id="title"
                  name="title"
                  required
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="w-full px-4 py-3 border border-slate-200 rounded-lg text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
                  placeholder="Ex: Sombras da Metrópole"
                />
              </div>

              <div>
                <label htmlFor="description" className="block text-sm font-medium text-slate-700 mb-2">
                  Descrição da Proposta *
                </label>
                <textarea
                  id="description"
                  name="description"
                  required
                  rows={4}
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="w-full px-4 py-3 border border-slate-200 rounded-lg text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all resize-none"
                  placeholder="Descreva sua visão criativa e os elementos utilizados..."
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-4">
                  Imagem da Capa *
                </label>

                <p className="text-sm text-slate-500 mb-4">
                  Selecione uma das imagens de demonstração ou insira uma URL:
                </p>

                <div className="grid grid-cols-3 gap-3 mb-4">
                  {sampleImages.map((img, index) => (
                    <button
                      key={index}
                      type="button"
                      onClick={() => {
                        setSelectedImage(img);
                        setFormData({ ...formData, imageUrl: '' });
                      }}
                      className={`relative aspect-[2/3] rounded-lg overflow-hidden border-2 transition-all ${
                        selectedImage === img ? 'border-indigo-600 ring-2 ring-indigo-600' : 'border-slate-200 hover:border-indigo-300'
                      }`}
                    >
                      <img src={img} alt="" className="w-full h-full object-cover" />
                      {selectedImage === img && (
                        <div className="absolute inset-0 bg-indigo-600/20 flex items-center justify-center">
                          <CheckCircleIcon className="w-8 h-8 text-white" />
                        </div>
                      )}
                    </button>
                  ))}
                </div>

                <div className="relative">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-slate-200" />
                  </div>
                  <div className="relative flex justify-center">
                    <span className="px-3 bg-white text-sm text-slate-500">ou</span>
                  </div>
                </div>

                <div className="mt-4">
                  <input
                    type="url"
                    value={formData.imageUrl}
                    onChange={(e) => {
                      setFormData({ ...formData, imageUrl: e.target.value });
                      setSelectedImage(null);
                    }}
                    className="w-full px-4 py-3 border border-slate-200 rounded-lg text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
                    placeholder="https://exemplo.com/minha-capa.jpg"
                  />
                </div>
              </div>

              {error && (
                <div className="p-4 bg-red-50 text-red-600 rounded-lg text-sm">
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full px-6 py-4 bg-indigo-600 text-white font-semibold rounded-lg hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-2"
              >
                {isSubmitting ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Enviando...
                  </>
                ) : (
                  <>
                    <UploadIcon className="w-5 h-5" />
                    Enviar Proposta
                  </>
                )}
              </button>
            </form>
          </motion.div>
        </div>
      </section>
    </>
  );
}
