import React, { useEffect } from 'react';
import {
  MapPin,
  Building2,
  Calendar,
  Clock,
  Bookmark,
  CheckCircle2,
  ArrowLeft,
  Share2,
  Flag,
  Send,
  ExternalLink,
  GraduationCap,
  Banknote,
  Briefcase,
  FileText,
  CheckCircle,
  AlertTriangle,
  Globe,
  Mail,
  ShieldCheck,
  Sparkles
} from 'lucide-react';
import { Opportunity } from '../types';
import { useApp } from '../context/AppContext';
import { OpportunityCard } from './OpportunityCard';

interface OpportunityDetailViewProps {
  opportunity?: Opportunity;
  onBack?: () => void;
}

export const OpportunityDetailView: React.FC<OpportunityDetailViewProps> = ({
  opportunity: propOpportunity,
  onBack: propOnBack
}) => {
  const {
    currentUser,
    opportunities,
    selectedOpportunity,
    setSelectedOpportunity,
    setActiveView,
    toggleSaveOpportunity,
    isSaved,
    setIsApplyModalOpen,
    setIsShareModalOpen,
    setIsReportModalOpen,
    incrementViews,
    applications
  } = useApp();

  const opportunity = propOpportunity || selectedOpportunity || opportunities[0];
  const onBack = propOnBack || (() => setActiveView('opportunities'));

  useEffect(() => {
    if (opportunity?.id) {
      incrementViews(opportunity.id);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [opportunity?.id]);

  if (!opportunity) {
    return (
      <div className="min-h-[50vh] flex flex-col items-center justify-center p-8 text-center">
        <h2 className="text-xl font-bold text-slate-800 mb-2">Oportunidade não encontrada</h2>
        <button
          onClick={() => setActiveView('opportunities')}
          className="px-4 py-2 bg-emerald-600 text-white rounded-xl text-xs font-bold"
        >
          Voltar às Oportunidades
        </button>
      </div>
    );
  }

  const saved = isSaved(opportunity.id);

  // Check if current user has already applied
  const hasApplied = applications.some(
    a => a.opportunityId === opportunity.id && (a.candidateId === currentUser?.id || a.candidateEmail === currentUser?.email)
  );

  const existingApplication = applications.find(
    a => a.opportunityId === opportunity.id && (a.candidateId === currentUser?.id || a.candidateEmail === currentUser?.email)
  );

  // Related opportunities in the same category or province
  const relatedOpportunities = opportunities
    .filter(o => o.id !== opportunity.id && o.status === 'active' && (o.category === opportunity.category || o.province === opportunity.province))
    .slice(0, 3);

  const handleApplyClick = () => {
    if (opportunity.applicationType === 'external' && opportunity.externalUrl) {
      window.open(opportunity.externalUrl, '_blank', 'noopener,noreferrer');
    } else {
      setSelectedOpportunity(opportunity);
      setIsApplyModalOpen(true);
    }
  };

  return (
    <div id="opportunity-detail-page" className="min-h-screen bg-slate-50 py-8 px-4 sm:px-6">
      <div className="max-w-5xl mx-auto">
        {/* Back Button and Navigation Breadcrumbs */}
        <div className="flex items-center justify-between gap-4 mb-6">
          <button
            onClick={onBack}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white border border-slate-200 text-xs sm:text-sm font-semibold text-slate-700 hover:bg-slate-100 hover:text-slate-900 transition-colors shadow-xs cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Voltar para Lista de Vagas</span>
          </button>

          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                setSelectedOpportunity(opportunity);
                setIsShareModalOpen(true);
              }}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-100 transition-colors shadow-xs cursor-pointer"
            >
              <Share2 className="w-4 h-4 text-slate-500" />
              <span className="hidden sm:inline">Partilhar</span>
            </button>

            <button
              onClick={() => toggleSaveOpportunity(opportunity.id)}
              className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border text-xs font-semibold transition-colors shadow-xs cursor-pointer ${
                saved ? 'bg-amber-50 border-amber-300 text-amber-800' : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-100'
              }`}
            >
              <Bookmark className={`w-4 h-4 ${saved ? 'fill-amber-500 text-amber-500' : 'text-slate-500'}`} />
              <span>{saved ? 'Guardada' : 'Guardar'}</span>
            </button>

            <button
              onClick={() => {
                setSelectedOpportunity(opportunity);
                setIsReportModalOpen(true);
              }}
              className="p-2 rounded-xl bg-white border border-slate-200 text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors shadow-xs cursor-pointer"
              title="Denunciar vaga suspeita"
            >
              <Flag className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main 2-columns: Full Job Description */}
          <div className="lg:col-span-2 space-y-6">
            {/* Header Card */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-sm relative overflow-hidden">
              {opportunity.featured && (
                <div className="absolute top-0 right-0 bg-gradient-to-l from-emerald-600 to-teal-600 text-white text-xs font-bold px-4 py-1 rounded-bl-xl flex items-center gap-1">
                  <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                  <span>Destaque Nacional</span>
                </div>
              )}

              <div className="flex flex-wrap items-center gap-2 mb-3">
                <span className="text-xs font-bold px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-200">
                  {opportunity.category}
                </span>
                <span className="text-xs font-medium text-slate-600 bg-slate-100 px-3 py-1 rounded-full flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-slate-400" />
                  {opportunity.province}{opportunity.district ? ` • ${opportunity.district}` : ''}
                </span>
                <span className="text-xs font-medium text-slate-600 bg-slate-100 px-3 py-1 rounded-full">
                  {opportunity.workType}
                </span>
              </div>

              <h1 className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-slate-900 leading-tight">
                {opportunity.title}
              </h1>

              {/* Organization and meta bar */}
              <div className="flex flex-wrap items-center gap-4 mt-4 pt-4 border-t border-slate-100 text-sm">
                <div className="flex items-center gap-2 font-semibold text-slate-800">
                  <div className="w-8 h-8 rounded-lg bg-emerald-50 border border-emerald-100 flex items-center justify-center text-emerald-700">
                    <Building2 className="w-4 h-4" />
                  </div>
                  <span>{opportunity.organizationName}</span>
                  {opportunity.isOrgVerified && (
                    <span className="inline-flex items-center gap-0.5 text-xs text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                      <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                      Verificada
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-1.5 text-xs text-slate-500 ml-auto">
                  <Calendar className="w-3.5 h-3.5" />
                  <span>Publicada em: {new Date(opportunity.publishedAt).toLocaleDateString('pt-PT')}</span>
                </div>
              </div>

              {/* Salary / Stipend banner */}
              {opportunity.salaryOrStipend && (
                <div className="mt-5 p-4 rounded-2xl bg-emerald-50/80 border border-emerald-200/80 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-emerald-600 text-white flex items-center justify-center shrink-0 shadow-xs">
                    <Banknote className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-[11px] font-bold text-emerald-800 uppercase tracking-wider">
                      Remuneração / Bolsa / Apoio
                    </div>
                    <div className="text-sm sm:text-base font-extrabold text-emerald-950">
                      {opportunity.salaryOrStipend}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Description Section */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-sm space-y-6">
              <div>
                <h2 className="text-base sm:text-lg font-bold text-slate-900 mb-3 flex items-center gap-2">
                  <FileText className="w-5 h-5 text-emerald-600" />
                  Descrição da Oportunidade
                </h2>
                <p className="text-sm text-slate-700 leading-relaxed whitespace-pre-line">
                  {opportunity.description}
                </p>
              </div>

              {/* Responsibilities */}
              {opportunity.responsibilities && opportunity.responsibilities.length > 0 && (
                <div>
                  <h3 className="text-sm sm:text-base font-bold text-slate-900 mb-3 flex items-center gap-2">
                    <Briefcase className="w-4 h-4 text-emerald-600" />
                    Responsabilidades e Atribuições
                  </h3>
                  <ul className="space-y-2">
                    {opportunity.responsibilities.map((resp, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 mt-2 shrink-0"></span>
                        <span className="leading-relaxed">{resp}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Requirements */}
              {opportunity.requirements && opportunity.requirements.length > 0 && (
                <div>
                  <h3 className="text-sm sm:text-base font-bold text-slate-900 mb-3 flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-emerald-600" />
                    Requisitos e Perfil Desejado
                  </h3>
                  <ul className="space-y-2">
                    {opportunity.requirements.map((req, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 mt-2 shrink-0"></span>
                        <span className="leading-relaxed">{req}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Benefits */}
              {opportunity.benefits && opportunity.benefits.length > 0 && (
                <div>
                  <h3 className="text-sm sm:text-base font-bold text-slate-900 mb-3 flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-amber-500" />
                    Benefícios e Vantagens
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {opportunity.benefits.map((ben, idx) => (
                      <div key={idx} className="p-3 rounded-xl bg-slate-50 border border-slate-100 text-xs sm:text-sm text-slate-700 flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                        <span>{ben}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Documents Required */}
              {opportunity.documentsRequired && opportunity.documentsRequired.length > 0 && (
                <div className="p-5 rounded-2xl bg-amber-50/70 border border-amber-200">
                  <h3 className="text-sm font-bold text-amber-900 mb-2 flex items-center gap-2">
                    <FileText className="w-4 h-4 text-amber-700" />
                    Documentos Necessários para Candidatura
                  </h3>
                  <ul className="space-y-1.5">
                    {opportunity.documentsRequired.map((doc, idx) => (
                      <li key={idx} className="text-xs text-amber-900/90 flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-amber-600"></span>
                        <span>{doc}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {/* Anti-fraud Safety Notice (Crucial in Mozambique job portals) */}
            <div className="p-5 rounded-2xl bg-slate-100 border border-slate-200 flex items-start gap-3.5 text-xs text-slate-600">
              <ShieldCheck className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
              <div>
                <strong className="text-slate-900 block mb-0.5 font-semibold">
                  Aviso de Segurança & Transparência
                </strong>
                Nenhuma empresa ou instituição séria cobra dinheiro para recrutamento, testes ou entrevistas de emprego em Moçambique. Nunca pague taxas por M-Pesa, E-Mola ou transferência bancária. Se encontrar algo suspeito, denuncie imediatamente.
              </div>
            </div>
          </div>

          {/* Sidebar 1-column: Application Box, Org Info & Meta */}
          <div className="space-y-6">
            {/* Quick Action / Application Widget */}
            <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-md space-y-5 sticky top-24">
              <div>
                <div className="text-xs text-slate-500 font-medium">Prazo de Candidatura</div>
                <div className="text-base font-extrabold text-rose-600 flex items-center gap-1.5 mt-1">
                  <Clock className="w-4 h-4 text-rose-500" />
                  <span>{new Date(opportunity.deadline).toLocaleDateString('pt-PT', { day: '2-digit', month: 'long', year: 'numeric' })}</span>
                </div>
              </div>

              {/* If user already applied */}
              {hasApplied ? (
                <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-center">
                  <div className="w-10 h-10 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto mb-2">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <div className="font-bold text-sm text-emerald-900">Candidatura Submetida!</div>
                  <div className="text-xs text-emerald-700 mt-1">
                    Estado atual: <strong>{existingApplication?.status}</strong>
                  </div>
                  {existingApplication?.statusNotes && (
                    <p className="text-[11px] text-emerald-800 bg-white/80 p-2 rounded-lg mt-2 border border-emerald-100">
                      {existingApplication.statusNotes}
                    </p>
                  )}
                </div>
              ) : (
                <button
                  id="opportunity-apply-btn"
                  onClick={handleApplyClick}
                  className="w-full py-3.5 px-4 rounded-2xl bg-emerald-600 hover:bg-emerald-700 active:scale-[0.98] text-white font-bold text-sm shadow-md shadow-emerald-600/30 flex items-center justify-center gap-2 transition-all cursor-pointer"
                >
                  {opportunity.applicationType === 'external' ? (
                    <>
                      <span>Candidatar no Site Oficial</span>
                      <ExternalLink className="w-4 h-4" />
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>Candidatar-se Agora</span>
                    </>
                  )}
                </button>
              )}

              {/* Key Opportunity Specs Summary */}
              <div className="space-y-3 pt-4 border-t border-slate-100 text-xs">
                <div className="flex items-center justify-between">
                  <span className="text-slate-500">Província:</span>
                  <span className="font-semibold text-slate-800">{opportunity.province}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-500">Distrito:</span>
                  <span className="font-semibold text-slate-800">{opportunity.district || 'Todos'}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-500">Regime:</span>
                  <span className="font-semibold text-slate-800">{opportunity.workType}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-500">Contrato:</span>
                  <span className="font-semibold text-slate-800">{opportunity.employmentType}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-500">Escolaridade:</span>
                  <span className="font-semibold text-slate-800 text-right truncate max-w-[150px]">{opportunity.educationLevel}</span>
                </div>
                {opportunity.experienceYears && (
                  <div className="flex items-center justify-between">
                    <span className="text-slate-500">Experiência:</span>
                    <span className="font-semibold text-slate-800">{opportunity.experienceYears}</span>
                  </div>
                )}
                <div className="flex items-center justify-between">
                  <span className="text-slate-500">Visualizações:</span>
                  <span className="font-semibold text-slate-800">{opportunity.viewsCount} visualizações</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-500">Candidaturas:</span>
                  <span className="font-semibold text-emerald-700">{opportunity.applicationsCount} candidatos</span>
                </div>
              </div>

              {/* Organization Info Box */}
              <div className="pt-4 border-t border-slate-100">
                <h4 className="font-bold text-xs text-slate-900 mb-2">Sobre a Organização</h4>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {opportunity.organizationName} é uma instituição atuante no território moçambicano.
                </p>
                {opportunity.contactEmail && (
                  <div className="mt-2 text-xs text-slate-500 flex items-center gap-1.5">
                    <Mail className="w-3.5 h-3.5 text-slate-400" />
                    <span>{opportunity.contactEmail}</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Similar Opportunities Section */}
        {relatedOpportunities.length > 0 && (
          <div className="mt-16 pt-12 border-t border-slate-200">
            <h2 className="text-xl font-bold text-slate-900 mb-6">
              Oportunidades Relacionadas em {opportunity.province} ou {opportunity.category}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {relatedOpportunities.map(opp => (
                <OpportunityCard
                  key={opp.id}
                  opportunity={opp}
                  onSelect={selected => setSelectedOpportunity(selected)}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
