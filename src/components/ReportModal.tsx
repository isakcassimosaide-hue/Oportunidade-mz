import React, { useState } from 'react';
import { X, Flag, AlertTriangle, ShieldAlert } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Report } from '../types';

export const ReportModal: React.FC = () => {
  const { isReportModalOpen, setIsReportModalOpen, selectedOpportunity, submitReport } = useApp();

  const [reason, setReason] = useState<Report['reason']>('Fraude / Cobrança de dinheiro');
  const [details, setDetails] = useState('');
  const [reporterEmail, setReporterEmail] = useState('');

  if (!isReportModalOpen || !selectedOpportunity) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reporterEmail.trim() || !details.trim()) return;
    submitReport(selectedOpportunity.id, reason, details, reporterEmail);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-in fade-in duration-150">
      <div className="bg-white rounded-3xl max-w-md w-full p-6 sm:p-7 border border-slate-200 shadow-2xl relative">
        <button
          onClick={() => setIsReportModalOpen(false)}
          className="absolute top-5 right-5 p-2 rounded-xl text-slate-400 hover:text-slate-700"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="text-center mb-5">
          <div className="w-12 h-12 rounded-2xl bg-rose-50 text-rose-600 flex items-center justify-center mx-auto mb-2">
            <ShieldAlert className="w-6 h-6" />
          </div>
          <h3 className="text-lg font-bold text-slate-900">Denunciar Oportunidade</h3>
          <p className="text-xs text-slate-500 mt-0.5 line-clamp-1">
            {selectedOpportunity.title}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Motivo da Denúncia *
            </label>
            <select
              value={reason}
              onChange={e => setReason(e.target.value as Report['reason'])}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-semibold text-slate-800 bg-white focus:outline-none focus:ring-2 focus:ring-rose-500"
            >
              <option value="Fraude / Cobrança de dinheiro">Fraude / Cobrança de dinheiro (Taxas, M-Pesa, etc)</option>
              <option value="Informação Falsa">Informação Falsa / Empresa Inexistente</option>
              <option value="Vaga Expirada">Vaga Expirada ou Não Disponível</option>
              <option value="Conteúdo Inapropriado">Conteúdo Inapropriado ou Ofensivo</option>
              <option value="Outro">Outro Motivo</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Seu Email para Acompanhamento *
            </label>
            <input
              type="email"
              required
              value={reporterEmail}
              onChange={e => setReporterEmail(e.target.value)}
              placeholder="seu.email@exemplo.co.mz"
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs focus:outline-none focus:ring-2 focus:ring-rose-500"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Descreva o Problema *
            </label>
            <textarea
              rows={3}
              required
              value={details}
              onChange={e => setDetails(e.target.value)}
              placeholder="Explique o que aconteceu para que a equipa de moderação possa investigar..."
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs focus:outline-none focus:ring-2 focus:ring-rose-500"
            ></textarea>
          </div>

          <div className="pt-2 flex items-center justify-end gap-2">
            <button
              type="button"
              onClick={() => setIsReportModalOpen(false)}
              className="px-4 py-2 rounded-xl border border-slate-200 text-xs font-semibold text-slate-700"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold shadow-md shadow-rose-600/20"
            >
              Enviar Denúncia
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
