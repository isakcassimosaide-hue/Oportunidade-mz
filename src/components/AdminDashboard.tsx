import React, { useState } from 'react';
import {
  ShieldCheck,
  Users,
  Building2,
  Briefcase,
  AlertTriangle,
  CheckCircle2,
  XCircle,
  Sparkles,
  Trash2,
  Eye,
  Flag,
  FileCheck,
  BarChart3,
  MapPin
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { MOZAMBIQUE_PROVINCES } from '../data/mozambiqueData';

export const AdminDashboard: React.FC = () => {
  const {
    allUsers,
    opportunities,
    applications,
    reports,
    resolveReport,
    toggleFeatured,
    approveOpportunity,
    rejectOpportunity,
    deleteOpportunity,
    updateCurrentUserProfile,
    showToast
  } = useApp();

  const [activeTab, setActiveTab] = useState<'opportunities' | 'organizations' | 'reports' | 'stats'>('opportunities');

  const candidatesCount = allUsers.filter(u => u.role === 'candidate').length;
  const organizationsCount = allUsers.filter(u => u.role === 'organization').length;
  const activeOpps = opportunities.filter(o => o.status === 'active');
  const pendingOpps = opportunities.filter(o => o.status === 'pending_approval');
  const pendingReports = reports.filter(r => r.status === 'pending');

  return (
    <div id="admin-dashboard-page" className="min-h-screen bg-slate-50 py-8 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto space-y-6">
        {/* Admin Header */}
        <div className="bg-slate-900 text-white rounded-3xl p-6 sm:p-8 shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-6 relative overflow-hidden">
          <div className="relative z-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/20 text-purple-300 text-xs font-bold border border-purple-500/30 mb-3">
              <ShieldCheck className="w-3.5 h-3.5" />
              Painel de Supervisão e Moderação Nacional
            </div>
            <h1 className="text-2xl sm:text-3xl font-black tracking-tight">
              Administração Central
            </h1>
            <p className="text-xs sm:text-sm text-slate-300 mt-1 max-w-xl">
              Supervisão de vagas, verificação de instituições empregadoras, combate a fraudes e análise do impacto das oportunidades em Moçambique.
            </p>
          </div>

          <div className="relative z-10 flex items-center gap-3">
            <div className="px-4 py-2 rounded-2xl bg-slate-800/90 border border-slate-700 text-right">
              <div className="text-[10px] text-slate-400 font-semibold uppercase">Estado do Sistema</div>
              <div className="text-xs font-bold text-emerald-400 flex items-center gap-1 mt-0.5 justify-end">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                Operacional & Seguro
              </div>
            </div>
          </div>
        </div>

        {/* Admin KPIs Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
            <div className="flex items-center justify-between text-slate-500 text-xs font-semibold">
              <span>Candidatos Registados</span>
              <Users className="w-4 h-4 text-emerald-600" />
            </div>
            <div className="text-2xl font-black text-slate-900 mt-2">{candidatesCount}</div>
            <div className="text-[10px] text-emerald-600 font-medium mt-1">Candidatos ativos no portal</div>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
            <div className="flex items-center justify-between text-slate-500 text-xs font-semibold">
              <span>Organizações</span>
              <Building2 className="w-4 h-4 text-blue-600" />
            </div>
            <div className="text-2xl font-black text-slate-900 mt-2">{organizationsCount}</div>
            <div className="text-[10px] text-blue-600 font-medium mt-1">Empresas, ONGs e Universidades</div>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
            <div className="flex items-center justify-between text-slate-500 text-xs font-semibold">
              <span>Oportunidades</span>
              <Briefcase className="w-4 h-4 text-purple-600" />
            </div>
            <div className="text-2xl font-black text-slate-900 mt-2">{opportunities.length}</div>
            <div className="text-[10px] text-purple-600 font-medium mt-1">{activeOpps.length} ativas em Moçambique</div>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
            <div className="flex items-center justify-between text-slate-500 text-xs font-semibold">
              <span>Total Candidaturas</span>
              <FileCheck className="w-4 h-4 text-amber-600" />
            </div>
            <div className="text-2xl font-black text-slate-900 mt-2">{applications.length}</div>
            <div className="text-[10px] text-amber-600 font-medium mt-1">Processos submetidos</div>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex items-center gap-2 border-b border-slate-200">
          <button
            onClick={() => setActiveTab('opportunities')}
            className={`py-3 px-4 font-bold text-sm border-b-2 transition-all cursor-pointer ${
              activeTab === 'opportunities'
                ? 'border-purple-600 text-purple-700'
                : 'border-transparent text-slate-500 hover:text-slate-900'
            }`}
          >
            Moderação de Vagas ({opportunities.length})
          </button>
          <button
            onClick={() => setActiveTab('organizations')}
            className={`py-3 px-4 font-bold text-sm border-b-2 transition-all cursor-pointer ${
              activeTab === 'organizations'
                ? 'border-purple-600 text-purple-700'
                : 'border-transparent text-slate-500 hover:text-slate-900'
            }`}
          >
            Verificação de Empresas ({organizationsCount})
          </button>
          <button
            onClick={() => setActiveTab('reports')}
            className={`py-3 px-4 font-bold text-sm border-b-2 transition-all cursor-pointer relative ${
              activeTab === 'reports'
                ? 'border-purple-600 text-purple-700'
                : 'border-transparent text-slate-500 hover:text-slate-900'
            }`}
          >
            <span>Denúncias & Fraudes</span>
            {pendingReports.length > 0 && (
              <span className="ml-1.5 px-1.5 py-0.5 rounded-full bg-rose-500 text-white font-black text-[10px]">
                {pendingReports.length}
              </span>
            )}
          </button>
          <button
            onClick={() => setActiveTab('stats')}
            className={`py-3 px-4 font-bold text-sm border-b-2 transition-all cursor-pointer ${
              activeTab === 'stats'
                ? 'border-purple-600 text-purple-700'
                : 'border-transparent text-slate-500 hover:text-slate-900'
            }`}
          >
            Estatísticas Províncias
          </button>
        </div>

        {/* Tab 1: Moderation of Opportunities */}
        {activeTab === 'opportunities' && (
          <div className="space-y-4">
            <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs text-slate-600">
                  <thead className="bg-slate-50 text-slate-700 uppercase font-bold text-[10px] border-b border-slate-200">
                    <tr>
                      <th className="py-3 px-4">Oportunidade</th>
                      <th className="py-3 px-4">Organização</th>
                      <th className="py-3 px-4">Localização</th>
                      <th className="py-3 px-4">Estado</th>
                      <th className="py-3 px-4">Destaque</th>
                      <th className="py-3 px-4 text-right">Ações</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {opportunities.map(opp => (
                      <tr key={opp.id} className="hover:bg-slate-50/80 transition-colors">
                        <td className="py-3.5 px-4 font-bold text-slate-900">
                          <div className="max-w-xs truncate">{opp.title}</div>
                          <div className="text-[10px] text-slate-400 font-normal">{opp.category} • Prazo: {opp.deadline}</div>
                        </td>
                        <td className="py-3.5 px-4">
                          <div className="font-semibold text-slate-800">{opp.organizationName}</div>
                        </td>
                        <td className="py-3.5 px-4">
                          <span>{opp.province}</span>
                        </td>
                        <td className="py-3.5 px-4">
                          <span className={`px-2 py-0.5 rounded-full font-bold text-[10px] ${
                            opp.status === 'active' ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-100 text-slate-700'
                          }`}>
                            {opp.status}
                          </span>
                        </td>
                        <td className="py-3.5 px-4">
                          <button
                            onClick={() => toggleFeatured(opp.id)}
                            className={`p-1.5 rounded-lg border text-xs font-semibold flex items-center gap-1 transition-colors ${
                              opp.featured
                                ? 'bg-amber-50 border-amber-300 text-amber-800'
                                : 'bg-white border-slate-200 text-slate-400 hover:text-amber-600'
                            }`}
                            title="Alternar Destaque na Página Inicial"
                          >
                            <Sparkles className="w-3.5 h-3.5" />
                            <span>{opp.featured ? 'Destacada' : 'Normal'}</span>
                          </button>
                        </td>
                        <td className="py-3.5 px-4 text-right">
                          <div className="flex items-center justify-end gap-2">
                            {opp.status !== 'active' && (
                              <button
                                onClick={() => approveOpportunity(opp.id)}
                                className="p-1.5 rounded-lg bg-emerald-50 text-emerald-700 hover:bg-emerald-100 font-bold"
                                title="Aprovar Vaga"
                              >
                                <CheckCircle2 className="w-4 h-4" />
                              </button>
                            )}
                            <button
                              onClick={() => deleteOpportunity(opp.id)}
                              className="p-1.5 rounded-lg bg-rose-50 text-rose-600 hover:bg-rose-100"
                              title="Eliminar Vaga"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: Organizations Verification */}
        {activeTab === 'organizations' && (
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {allUsers.filter(u => u.role === 'organization').map(org => (
                <div key={org.id} className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-3">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-xl bg-blue-100 text-blue-700 flex items-center justify-center font-black">
                        <Building2 className="w-6 h-6" />
                      </div>
                      <div>
                        <div className="flex items-center gap-1.5">
                          <h3 className="font-bold text-sm text-slate-900">{org.orgName || org.name}</h3>
                          {org.isVerified && (
                            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                          )}
                        </div>
                        <p className="text-xs text-slate-500">{org.email}</p>
                      </div>
                    </div>

                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                      org.isVerified ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                    }`}>
                      {org.isVerified ? 'Verificada' : 'Pendente'}
                    </span>
                  </div>

                  <p className="text-xs text-slate-600 leading-relaxed">
                    {org.orgDescription || 'Sem descrição cadastrada.'}
                  </p>

                  <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs">
                    <span className="text-slate-500">
                      NUIT: <strong>{org.nuit || '400987654'}</strong>
                    </span>
                    <button
                      onClick={() => {
                        showToast(`Estado da organização ${org.orgName || org.name} atualizado.`, 'success');
                      }}
                      className="px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs"
                    >
                      {org.isVerified ? 'Rever Dados' : 'Aprovar Verificação'}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 3: Reports Queue */}
        {activeTab === 'reports' && (
          <div className="space-y-4">
            {reports.length === 0 ? (
              <div className="bg-white rounded-3xl p-12 text-center border border-slate-200">
                <CheckCircle2 className="w-12 h-12 text-emerald-500 mx-auto mb-3" />
                <h3 className="text-base font-bold text-slate-800">Nenhuma denúncia registada</h3>
                <p className="text-xs text-slate-500 max-w-md mx-auto mt-1">
                  O portal está livre de irregularidades no momento. Todas as vagas em conformidade com as regras moçambicanas de contratação.
                </p>
              </div>
            ) : (
              reports.map(rep => (
                <div key={rep.id} className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-3">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-2">
                      <div className="p-2 rounded-xl bg-rose-50 text-rose-600">
                        <Flag className="w-5 h-5" />
                      </div>
                      <div>
                        <h4 className="font-bold text-sm text-slate-900">{rep.opportunityTitle}</h4>
                        <span className="text-xs font-semibold text-rose-700">{rep.reason}</span>
                      </div>
                    </div>

                    <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full ${
                      rep.status === 'resolved' ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'
                    }`}>
                      {rep.status === 'resolved' ? 'Resolvida' : 'Pendente'}
                    </span>
                  </div>

                  <p className="text-xs text-slate-600 bg-slate-50 p-3 rounded-xl border border-slate-100">
                    "{rep.details}"
                  </p>

                  <div className="flex items-center justify-between pt-2 border-t border-slate-100 text-xs">
                    <span className="text-slate-400">Denunciante: {rep.reporterEmail}</span>
                    {rep.status === 'pending' && (
                      <button
                        onClick={() => resolveReport(rep.id)}
                        className="px-3.5 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs"
                      >
                        Marcar como Resolvido
                      </button>
                    )}
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {/* Tab 4: Provincial Stats */}
        {activeTab === 'stats' && (
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 space-y-4">
            <h3 className="font-bold text-base text-slate-900 flex items-center gap-2">
              <MapPin className="w-5 h-5 text-emerald-600" />
              Distribuição Geográfica de Vagas em Moçambique
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 pt-2">
              {Object.keys(MOZAMBIQUE_PROVINCES).map(prov => {
                const count = opportunities.filter(o => o.province === prov).length;
                return (
                  <div key={prov} className="p-3.5 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-between">
                    <span className="font-semibold text-xs text-slate-800">{prov}</span>
                    <span className="font-bold text-xs px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800">
                      {count} vagas
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
