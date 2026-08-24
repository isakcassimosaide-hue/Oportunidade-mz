import React from 'react';
import {
  MapPin,
  Building2,
  Calendar,
  Clock,
  Bookmark,
  CheckCircle2,
  ArrowRight,
  Sparkles,
  GraduationCap,
  Banknote,
  Share2
} from 'lucide-react';
import { Opportunity } from '../types';
import { useApp } from '../context/AppContext';

interface OpportunityCardProps {
  opportunity: Opportunity;
  onSelect: (opp: Opportunity) => void;
}

export const OpportunityCard: React.FC<OpportunityCardProps> = ({ opportunity, onSelect }) => {
  const { toggleSaveOpportunity, isSaved, setIsShareModalOpen, setSelectedOpportunity, setIsApplyModalOpen } = useApp();

  const saved = isSaved(opportunity.id);

  // Calculate days remaining to deadline
  const getDeadlineText = (deadlineStr: string) => {
    const deadline = new Date(deadlineStr);
    const today = new Date();
    const diffTime = deadline.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays < 0) {
      return { text: 'Candidaturas Encerradas', urgent: false, expired: true };
    }
    if (diffDays === 0) {
      return { text: 'Termina Hoje!', urgent: true, expired: false };
    }
    if (diffDays <= 5) {
      return { text: `Termina em ${diffDays} dias!`, urgent: true, expired: false };
    }
    return {
      text: `Prazo: ${deadline.toLocaleDateString('pt-PT', { day: '2-digit', month: 'short', year: 'numeric' })}`,
      urgent: false,
      expired: false
    };
  };

  const deadlineInfo = getDeadlineText(opportunity.deadline);

  const getCategoryColorClasses = (category: string) => {
    switch (category) {
      case 'Emprego': return 'bg-emerald-100 text-emerald-800 border-emerald-200';
      case 'Estágio': return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'Bolsa de estudo': return 'bg-amber-100 text-amber-900 border-amber-200';
      case 'Formação e cursos': return 'bg-indigo-100 text-indigo-800 border-indigo-200';
      case 'Empreendedorismo': return 'bg-purple-100 text-purple-800 border-purple-200';
      case 'Financiamento': return 'bg-teal-100 text-teal-800 border-teal-200';
      case 'Voluntariado': return 'bg-rose-100 text-rose-800 border-rose-200';
      case 'Concursos e programas': return 'bg-cyan-100 text-cyan-800 border-cyan-200';
      default: return 'bg-slate-100 text-slate-800 border-slate-200';
    }
  };

  return (
    <div
      id={`opportunity-card-${opportunity.id}`}
      className={`group relative bg-white rounded-2xl border transition-all duration-200 hover:shadow-lg flex flex-col justify-between overflow-hidden ${
        opportunity.featured
          ? 'border-emerald-200 shadow-sm ring-1 ring-emerald-500/20'
          : 'border-slate-200/90 shadow-xs hover:border-slate-300'
      }`}
    >
      {/* Featured ribbon banner if active */}
      {opportunity.featured && (
        <div className="bg-gradient-to-r from-emerald-600 to-teal-600 text-white text-[11px] font-bold px-3 py-0.5 flex items-center gap-1">
          <Sparkles className="w-3 h-3 text-amber-300" />
          <span>Oportunidade em Destaque</span>
        </div>
      )}

      <div className="p-5">
        {/* Top meta bar: Category tag, Location, and Bookmark */}
        <div className="flex items-start justify-between gap-2 mb-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-full border ${getCategoryColorClasses(opportunity.category)}`}>
              {opportunity.category}
            </span>
            <span className="text-[11px] font-medium text-slate-500 bg-slate-100 px-2 py-0.5 rounded-md flex items-center gap-1">
              <MapPin className="w-3 h-3 text-slate-400" />
              {opportunity.province}{opportunity.district && opportunity.district !== 'Todas as Províncias' ? ` • ${opportunity.district}` : ''}
            </span>
          </div>

          <div className="flex items-center gap-1">
            {/* Share button */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                setSelectedOpportunity(opportunity);
                setIsShareModalOpen(true);
              }}
              className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
              title="Partilhar oportunidade"
            >
              <Share2 className="w-4 h-4" />
            </button>

            {/* Bookmark button */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                toggleSaveOpportunity(opportunity.id);
              }}
              className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
                saved ? 'text-amber-500 bg-amber-50' : 'text-slate-400 hover:text-slate-700 hover:bg-slate-100'
              }`}
              title={saved ? 'Remover dos favoritos' : 'Guardar vaga'}
            >
              <Bookmark className={`w-4 h-4 ${saved ? 'fill-amber-500' : ''}`} />
            </button>
          </div>
        </div>

        {/* Opportunity Title */}
        <h3
          onClick={() => onSelect(opportunity)}
          className="text-base sm:text-lg font-bold text-slate-900 group-hover:text-emerald-700 transition-colors cursor-pointer line-clamp-2 leading-snug"
        >
          {opportunity.title}
        </h3>

        {/* Organization Name & Verification */}
        <div className="flex items-center gap-1.5 mt-2 text-xs font-semibold text-slate-700">
          <Building2 className="w-3.5 h-3.5 text-slate-400 shrink-0" />
          <span className="truncate">{opportunity.organizationName}</span>
          {opportunity.isOrgVerified && (
            <span className="inline-flex items-center text-emerald-600" title="Organização Verificada">
              <CheckCircle2 className="w-3.5 h-3.5 fill-emerald-100" />
            </span>
          )}
        </div>

        {/* Short description preview */}
        <p className="text-xs text-slate-600 mt-2.5 line-clamp-2 leading-relaxed">
          {opportunity.description}
        </p>

        {/* Benefit / Salary / Stipend pill */}
        {opportunity.salaryOrStipend && (
          <div className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-800 bg-emerald-50 border border-emerald-200/70 px-2.5 py-1 rounded-lg">
            <Banknote className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
            <span className="truncate">{opportunity.salaryOrStipend}</span>
          </div>
        )}

        {/* Tags / Requirements pills */}
        <div className="flex flex-wrap gap-1.5 mt-3">
          <span className="text-[11px] bg-slate-50 text-slate-600 border border-slate-200 px-2 py-0.5 rounded">
            {opportunity.employmentType}
          </span>
          <span className="text-[11px] bg-slate-50 text-slate-600 border border-slate-200 px-2 py-0.5 rounded">
            {opportunity.workType}
          </span>
          {opportunity.educationLevel && (
            <span className="text-[11px] bg-slate-50 text-slate-600 border border-slate-200 px-2 py-0.5 rounded truncate max-w-[160px]">
              {opportunity.educationLevel}
            </span>
          )}
        </div>
      </div>

      {/* Card Footer: Deadline & Action buttons */}
      <div className="px-5 py-3.5 bg-slate-50/80 border-t border-slate-100 flex items-center justify-between gap-2">
        <div className="flex items-center gap-1 text-xs">
          <Clock className={`w-3.5 h-3.5 ${deadlineInfo.urgent ? 'text-rose-500 animate-pulse' : 'text-slate-400'}`} />
          <span className={`font-medium ${deadlineInfo.urgent ? 'text-rose-600 font-semibold' : 'text-slate-500'}`}>
            {deadlineInfo.text}
          </span>
        </div>

        <button
          onClick={() => onSelect(opportunity)}
          className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700 hover:text-emerald-800 hover:underline transition-all cursor-pointer"
        >
          <span>Ver Oportunidade</span>
          <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
        </button>
      </div>
    </div>
  );
};
