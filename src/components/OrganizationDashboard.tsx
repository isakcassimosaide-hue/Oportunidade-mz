import React, { useState } from 'react';
import {
  Building2,
  PlusCircle,
  Users,
  Eye,
  CheckCircle2,
  Clock,
  Briefcase,
  FileText,
  Phone,
  Mail,
  ChevronRight,
  Sparkles,
  Edit,
  XCircle,
  ExternalLink,
  MessageSquare
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Application, ApplicationStatus, Opportunity } from '../types';

export const OrganizationDashboard: React.FC = () => {
  const {
    currentUser,
    opportunities,
    applications,
    updateApplicationStatus,
    closeOpportunity,
    setActiveView,
    setSelectedOpportunity
  } = useApp();

  const [activeTab, setActiveTab] = useState<'vacancies' | 'candidates'>('vacancies');
  const [selectedOpportunityFilter, setSelectedOpportunityFilter] = useState<string>('all');
  const [statusNoteModalApp, setStatusNoteModalApp] = useState<Application | null>(null);
  const [statusToSet, setStatusToSet] = useState<ApplicationStatus>('Em análise');
  const [statusNote, setStatusNote] = useState('');

  // Filter opportunities belonging to this organization or user
  const myOpportunities = opportunities.filter(
    o => o.organizationId === currentUser?.id || o.organizationName === currentUser?.orgName || o.organizationName === currentUser?.name
  );

  // Filter applications for this organization's opportunities
  const myOrgOppIds = myOpportunities.map(o => o.id);
  const myApplications = applications.filter(
    a => myOrgOppIds.includes(a.opportunityId) || a.organizationId === currentUser?.id
  );

  const filteredApplications = selectedOpportunityFilter === 'all'
    ? myApplications
    : myApplications.filter(a => a.opportunityId === selectedOpportunityFilter);

  const handleOpenStatusModal = (app: Application, nextStatus: ApplicationStatus) => {
    setStatusNoteModalApp(app);
    setStatusToSet(nextStatus);
    setStatusNote(
      nextStatus === 'Selecionada'
        ? 'Parabéns! O seu perfil foi selecionado para a fase de entrevistas.'
        : nextStatus === 'Em análise'
        ? 'A sua candidatura está em revisão pela equipa de Recursos Humanos.'
        : ''
    );
  };

  const handleConfirmStatusChange = (e: React.FormEvent) => {
    e.preventDefault();
    if (statusNoteModalApp) {
      updateApplicationStatus(statusNoteModalApp.id, statusToSet, statusNote);
      setStatusNoteModalApp(null);
    }
  };

  return (
    <div id="org-dashboard-page" className="min-h-screen bg-slate-50 py-8 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto space-y-6">
        {/* Org Header Card */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-start sm:items-center gap-4">
            <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-800 text-white flex items-center justify-center text-xl sm:text-2xl font-black shadow-md shrink-0">
              <Building2 className="w-8 h-8" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-xl sm:text-2xl font-black text-slate-900">
                  {currentUser?.orgName || currentUser?.name || 'Organização'}
                </h1>
                {currentUser?.isVerified ? (
                  <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 flex items-center gap-1 border border-emerald-200">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                    Empresa Verificada
                  </span>
                ) : (
                  <span className="text-xs font-medium px-2 py-0.5 rounded-full bg-amber-50 text-amber-800 border border-amber-200">
                    Em Verificação
                  </span>
                )}
              </div>
              <p className="text-xs text-slate-600 mt-1 max-w-xl">
                {currentUser?.orgDescription || 'Painel corporativo para publicação e gestão de talentos em Moçambique.'}
              </p>
              <div className="flex flex-wrap items-center gap-3 mt-2 text-xs text-slate-500">
                {currentUser?.orgWebsite && (
                  <a href={currentUser.orgWebsite} target="_blank" rel="noreferrer" className="text-blue-600 hover:underline flex items-center gap-1">
                    <ExternalLink className="w-3.5 h-3.5" />
                    {currentUser.orgWebsite}
                  </a>
                )}
                {currentUser?.nuit && (
                  <span>NUIT: <strong>{currentUser.nuit}</strong></span>
                )}
              </div>
            </div>
          </div>

          <button
            onClick={() => setActiveView('publish_opportunity')}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-700 active:scale-[0.98] text-white text-xs font-bold shadow-md shadow-emerald-600/20 transition-all cursor-pointer whitespace-nowrap"
          >
            <PlusCircle className="w-4 h-4" />
            <span>Publicar Nova Vaga</span>
          </button>
        </div>

        {/* Stats KPIs */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs flex items-center justify-between">
            <div>
              <div className="text-xs text-slate-500 font-medium">Vagas Publicadas</div>
              <div className="text-2xl font-black text-slate-900 mt-0.5">{myOpportunities.length}</div>
            </div>
            <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
              <Briefcase className="w-5 h-5" />
            </div>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs flex items-center justify-between">
            <div>
              <div className="text-xs text-slate-500 font-medium">Candidaturas Recebidas</div>
              <div className="text-2xl font-black text-emerald-600 mt-0.5">{myApplications.length}</div>
            </div>
            <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
              <Users className="w-5 h-5" />
            </div>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs flex items-center justify-between">
            <div>
              <div className="text-xs text-slate-500 font-medium">Visualizações Totais</div>
              <div className="text-2xl font-black text-slate-900 mt-0.5">
                {myOpportunities.reduce((acc, curr) => acc + (curr.viewsCount || 0), 0)}
              </div>
            </div>
            <div className="w-10 h-10 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center">
              <Eye className="w-5 h-5" />
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex items-center gap-2 border-b border-slate-200">
          <button
            onClick={() => setActiveTab('vacancies')}
            className={`py-3 px-4 font-bold text-sm border-b-2 transition-all cursor-pointer ${
              activeTab === 'vacancies'
                ? 'border-emerald-600 text-emerald-700'
                : 'border-transparent text-slate-500 hover:text-slate-900'
            }`}
          >
            Vagas Publicadas ({myOpportunities.length})
          </button>
          <button
            onClick={() => setActiveTab('candidates')}
            className={`py-3 px-4 font-bold text-sm border-b-2 transition-all cursor-pointer ${
              activeTab === 'candidates'
                ? 'border-emerald-600 text-emerald-700'
                : 'border-transparent text-slate-500 hover:text-slate-900'
            }`}
          >
            Candidatos Inscritos ({myApplications.length})
          </button>
        </div>

        {/* Tab 1: Published Vacancies */}
        {activeTab === 'vacancies' && (
          <div className="space-y-4">
            {myOpportunities.length === 0 ? (
              <div className="bg-white rounded-3xl p-12 text-center border border-slate-200">
                <Briefcase className="w-12 h-12 text-slate-300 mx-auto mb-3" />
                <h3 className="text-base font-bold text-slate-800">Nenhuma oportunidade publicada</h3>
                <p className="text-xs text-slate-500 max-w-md mx-auto mt-1 mb-6">
                  Publique a sua primeira vaga de emprego, estágio ou bolsa para alcançar milhares de profissionais em Moçambique.
                </p>
                <button
                  onClick={() => setActiveView('publish_opportunity')}
                  className="px-5 py-2.5 rounded-xl bg-emerald-600 text-white font-semibold text-xs shadow-md shadow-emerald-600/20"
                >
                  Publicar Primeira Vaga
                </button>
              </div>
            ) : (
              myOpportunities.map(opp => (
                <div
                  key={opp.id}
                  className="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-slate-100 text-slate-700">
                        {opp.category}
                      </span>
                      <span className="text-[11px] font-medium text-slate-500">
                        {opp.province} • {opp.district || 'Todos'}
                      </span>
                      <span className={`text-[11px] font-bold px-2 py-0.5 rounded-full ${
                        opp.status === 'active' ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-100 text-slate-600'
                      }`}>
                        {opp.status === 'active' ? 'Ativa' : 'Encerrada'}
                      </span>
                    </div>

                    <h3 className="font-bold text-base text-slate-900 hover:text-emerald-700 cursor-pointer"
                        onClick={() => { setSelectedOpportunity(opp); setActiveView('opportunities'); }}>
                      {opp.title}
                    </h3>

                    <div className="flex items-center gap-4 text-xs text-slate-500 pt-1">
                      <span>Prazo: {new Date(opp.deadline).toLocaleDateString('pt-PT')}</span>
                      <span>•</span>
                      <span className="font-semibold text-emerald-700">{opp.applicationsCount} candidatos</span>
                      <span>•</span>
                      <span>{opp.viewsCount} views</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => {
                        setSelectedOpportunityFilter(opp.id);
                        setActiveTab('candidates');
                      }}
                      className="px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs transition-colors"
                    >
                      Ver Candidatos ({applications.filter(a => a.opportunityId === opp.id).length})
                    </button>
                    {opp.status === 'active' && (
                      <button
                        onClick={() => closeOpportunity(opp.id)}
                        className="px-3 py-2 rounded-xl border border-rose-200 text-rose-600 hover:bg-rose-50 text-xs font-semibold transition-colors"
                        title="Encerrar inscrições"
                      >
                        Encerrar
                      </button>
                    )}
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {/* Tab 2: Candidates Management */}
        {activeTab === 'candidates' && (
          <div className="space-y-4">
            {/* Filter by Opportunity Dropdown */}
            <div className="bg-white p-4 rounded-2xl border border-slate-200 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold text-slate-600">Filtrar por Vaga:</span>
                <select
                  value={selectedOpportunityFilter}
                  onChange={e => setSelectedOpportunityFilter(e.target.value)}
                  className="py-1.5 px-3 rounded-xl bg-slate-50 border border-slate-200 text-xs font-semibold text-slate-800"
                >
                  <option value="all">Todas as Vagas ({myApplications.length})</option>
                  {myOpportunities.map(opp => (
                    <option key={opp.id} value={opp.id}>
                      {opp.title}
                    </option>
                  ))}
                </select>
              </div>

              <span className="text-xs text-slate-500 font-medium">
                Mostrando {filteredApplications.length} candidaturas
              </span>
            </div>

            {filteredApplications.length === 0 ? (
              <div className="bg-white rounded-3xl p-12 text-center border border-slate-200">
                <Users className="w-12 h-12 text-slate-300 mx-auto mb-3" />
                <h3 className="text-base font-bold text-slate-800">Nenhum candidato encontrado</h3>
                <p className="text-xs text-slate-500 max-w-md mx-auto mt-1">
                  Assim que os candidatos se inscreverem nas suas oportunidades, você poderá analisar seus perfis, CVs e atualizar os status aqui.
                </p>
              </div>
            ) : (
              filteredApplications.map(app => (
                <div
                  key={app.id}
                  className="bg-white rounded-2xl p-5 sm:p-6 border border-slate-200 shadow-xs space-y-4"
                >
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                    <div className="flex items-start gap-3.5">
                      <div className="w-12 h-12 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center font-black text-sm shrink-0">
                        {app.candidateName.slice(0, 2).toUpperCase()}
                      </div>
                      <div>
                        <h3 className="text-base font-bold text-slate-900">{app.candidateName}</h3>
                        <p className="text-xs text-slate-500 font-medium">Candidatou-se a: <strong className="text-slate-800">{app.opportunityTitle}</strong></p>
                        <div className="flex flex-wrap items-center gap-3 mt-1.5 text-xs text-slate-600">
                          <span className="flex items-center gap-1">
                            <Mail className="w-3.5 h-3.5 text-slate-400" />
                            {app.candidateEmail}
                          </span>
                          <span className="flex items-center gap-1">
                            <Phone className="w-3.5 h-3.5 text-slate-400" />
                            {app.candidatePhone}
                          </span>
                          <span className="flex items-center gap-1">
                            <Building2 className="w-3.5 h-3.5 text-slate-400" />
                            {app.candidateProvince}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Status change actions */}
                    <div className="flex flex-wrap items-center gap-2 sm:self-start">
                      <button
                        onClick={() => handleOpenStatusModal(app, 'Em análise')}
                        className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                          app.status === 'Em análise'
                            ? 'bg-amber-500 text-white'
                            : 'bg-amber-50 text-amber-800 hover:bg-amber-100'
                        }`}
                      >
                        Em Análise
                      </button>
                      <button
                        onClick={() => handleOpenStatusModal(app, 'Selecionada')}
                        className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                          app.status === 'Selecionada'
                            ? 'bg-emerald-600 text-white'
                            : 'bg-emerald-50 text-emerald-800 hover:bg-emerald-100'
                        }`}
                      >
                        Selecionar
                      </button>
                      <button
                        onClick={() => handleOpenStatusModal(app, 'Não selecionada')}
                        className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                          app.status === 'Não selecionada'
                            ? 'bg-slate-700 text-white'
                            : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                        }`}
                      >
                        Recusar
                      </button>
                    </div>
                  </div>

                  {/* Candidate cover note */}
                  {app.coverNote && (
                    <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-100 text-xs text-slate-700">
                      <strong className="text-slate-900 block mb-1">Carta / Mensagem de Apresentação:</strong>
                      <p className="leading-relaxed">{app.coverNote}</p>
                    </div>
                  )}

                  {/* CV Download / View bar */}
                  <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-100 text-xs">
                    <div className="flex items-center gap-2 text-slate-700 font-medium">
                      <FileText className="w-4 h-4 text-rose-500" />
                      <span>Anexo: <strong>{app.cvFileName || 'Curriculum_Vitae.pdf'}</strong></span>
                    </div>

                    <div className="text-slate-400">
                      Inscrito em: {new Date(app.appliedAt).toLocaleDateString('pt-PT')}
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {/* Modal to add notes when updating candidate status */}
        {statusNoteModalApp && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
            <div className="bg-white rounded-3xl max-w-lg w-full p-6 border border-slate-200 shadow-2xl space-y-4">
              <h3 className="text-base font-bold text-slate-900">
                Atualizar Candidatura para: <span className="text-emerald-600">{statusToSet}</span>
              </h3>
              <p className="text-xs text-slate-600">
                O candidato <strong>{statusNoteModalApp.candidateName}</strong> receberá uma notificação no portal com esta atualização e mensagem.
              </p>

              <form onSubmit={handleConfirmStatusChange} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Mensagem / Feedback ao Candidato (Opcional):
                  </label>
                  <textarea
                    rows={3}
                    value={statusNote}
                    onChange={e => setStatusNote(e.target.value)}
                    placeholder="Instruções para a entrevista, datas ou mensagem de encerramento..."
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  ></textarea>
                </div>

                <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={() => setStatusNoteModalApp(null)}
                    className="px-4 py-2 rounded-xl border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                  >
                    Cancelar
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-sm"
                  >
                    Confirmar e Notificar Candidato
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
