import React, { useState } from 'react';
import {
  X,
  Send,
  Upload,
  FileText,
  CheckCircle2,
  AlertCircle,
  Building2,
  MapPin
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { MozambiqueProvince } from '../types';

export const ApplyModal: React.FC = () => {
  const {
    isApplyModalOpen,
    setIsApplyModalOpen,
    selectedOpportunity,
    currentUser,
    submitApplication,
    setIsAuthModalOpen,
    setAuthModalTab
  } = useApp();

  const [candidateName, setCandidateName] = useState(currentUser?.name || '');
  const [candidateEmail, setCandidateEmail] = useState(currentUser?.email || '');
  const [candidatePhone, setCandidatePhone] = useState(currentUser?.phone || '+258 84 ');
  const [candidateProvince, setCandidateProvince] = useState<MozambiqueProvince>(
    currentUser?.province || 'Maputo Cidade'
  );
  const [coverNote, setCoverNote] = useState('');
  const [cvFileName, setCvFileName] = useState(
    currentUser?.cvFileName || 'Curriculum_Vitae_2026.pdf'
  );

  if (!isApplyModalOpen || !selectedOpportunity) return null;

  const handleCvChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setCvFileName(e.target.files[0].name);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!candidateName.trim() || !candidateEmail.trim()) return;

    submitApplication({
      opportunityId: selectedOpportunity.id,
      candidateName,
      candidateEmail,
      candidatePhone,
      candidateProvince,
      coverNote,
      cvFileName
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-in fade-in duration-150">
      <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 border border-slate-200 shadow-2xl relative max-h-[92vh] overflow-y-auto">
        <button
          onClick={() => setIsApplyModalOpen(false)}
          className="absolute top-5 right-5 p-2 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header with opportunity summary */}
        <div className="mb-6 pb-4 border-b border-slate-100">
          <span className="text-[11px] font-bold text-emerald-600 uppercase tracking-wider">
            Formulário de Candidatura
          </span>
          <h2 className="text-lg sm:text-xl font-bold text-slate-900 mt-1">
            {selectedOpportunity.title}
          </h2>
          <div className="flex items-center gap-2 mt-1.5 text-xs text-slate-600">
            <span className="font-semibold">{selectedOpportunity.organizationName}</span>
            <span>•</span>
            <span>{selectedOpportunity.province}</span>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Nome Completo do Candidato *
            </label>
            <input
              type="text"
              required
              value={candidateName}
              onChange={e => setCandidateName(e.target.value)}
              placeholder="Seu nome completo"
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 font-medium"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Email de Contacto *</label>
              <input
                type="email"
                required
                value={candidateEmail}
                onChange={e => setCandidateEmail(e.target.value)}
                placeholder="seu.email@exemplo.co.mz"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 font-medium"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Telefone (WhatsApp) *</label>
              <input
                type="tel"
                required
                value={candidatePhone}
                onChange={e => setCandidatePhone(e.target.value)}
                placeholder="+258 84 123 4567"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 font-medium"
              />
            </div>
          </div>

          {/* CV attachment box */}
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Curriculum Vitae (CV) em PDF / Word *
            </label>
            <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5 overflow-hidden">
                <FileText className="w-5 h-5 text-rose-500 shrink-0" />
                <span className="text-xs font-bold text-slate-800 truncate">{cvFileName}</span>
              </div>
              <label className="px-3 py-1.5 rounded-xl bg-white border border-slate-300 hover:border-slate-400 text-slate-700 font-semibold text-xs cursor-pointer shrink-0 shadow-xs">
                <span>Alterar CV</span>
                <input
                  type="file"
                  accept=".pdf,.doc,.docx"
                  className="hidden"
                  onChange={handleCvChange}
                />
              </label>
            </div>
          </div>

          {/* Motivational note */}
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Carta de Apresentação / Mensagem ao Recrutador (Opcional)
            </label>
            <textarea
              rows={3}
              value={coverNote}
              onChange={e => setCoverNote(e.target.value)}
              placeholder="Explique resumidamente por que é o candidato ideal para esta oportunidade em Moçambique..."
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500 leading-relaxed"
            ></textarea>
          </div>

          {/* Confirmation Notice */}
          <div className="text-[11px] text-slate-500 bg-emerald-50/60 p-3 rounded-xl border border-emerald-100 flex items-start gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
            <span>
              Ao submeter, os seus dados e CV serão enviados diretamente à equipa de recrutamento da <strong>{selectedOpportunity.organizationName}</strong>.
            </span>
          </div>

          <div className="pt-3 border-t border-slate-100 flex items-center justify-end gap-2">
            <button
              type="button"
              onClick={() => setIsApplyModalOpen(false)}
              className="px-4 py-2.5 rounded-xl border border-slate-200 text-slate-700 text-xs font-bold hover:bg-slate-50"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="px-6 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 active:scale-[0.98] text-white text-xs font-bold shadow-md shadow-emerald-600/20 flex items-center gap-2 cursor-pointer"
            >
              <Send className="w-4 h-4" />
              <span>Confirmar e Enviar Candidatura</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
