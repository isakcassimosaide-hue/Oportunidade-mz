import React, { useState } from 'react';
import {
  User,
  MapPin,
  Briefcase,
  GraduationCap,
  FileText,
  Clock,
  Bookmark,
  CheckCircle2,
  AlertCircle,
  Edit3,
  Upload,
  Plus,
  X,
  ExternalLink,
  ChevronRight,
  Sparkles,
  Phone,
  Mail
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { MOZAMBIQUE_PROVINCES } from '../data/mozambiqueData';
import { MozambiqueProvince, EducationLevel, ApplicationStatus } from '../types';
import { OpportunityCard } from './OpportunityCard';

export const CandidateDashboard: React.FC = () => {
  const {
    currentUser,
    updateCurrentUserProfile,
    applications,
    opportunities,
    savedOpportunityIds,
    setSelectedOpportunity,
    setActiveView
  } = useApp();

  const [activeTab, setActiveTab] = useState<'applications' | 'saved' | 'profile'>('applications');
  const [isEditingProfile, setIsEditingProfile] = useState(false);

  // Edit form state
  const [name, setName] = useState(currentUser?.name || '');
  const [email, setEmail] = useState(currentUser?.email || '');
  const [phone, setPhone] = useState(currentUser?.phone || '');
  const [province, setProvince] = useState<MozambiqueProvince>(currentUser?.province || 'Maputo Cidade');
  const [district, setDistrict] = useState(currentUser?.district || '');
  const [education, setEducation] = useState<EducationLevel>(currentUser?.education || 'Licenciatura / Bacharelato');
  const [experienceYears, setExperienceYears] = useState(currentUser?.experienceYears || 0);
  const [bio, setBio] = useState(currentUser?.bio || '');
  const [skillsText, setSkillsText] = useState((currentUser?.skills || []).join(', '));
  const [interestsText, setInterestsText] = useState((currentUser?.interests || []).join(', '));
  const [cvFileName, setCvFileName] = useState(currentUser?.cvFileName || 'CV_Curriculum_Vitae.pdf');

  // Filter user applications
  const myApplications = applications.filter(
    a => a.candidateId === currentUser?.id || a.candidateEmail === currentUser?.email
  );

  // Filter saved opportunities
  const savedOpportunities = opportunities.filter(o => savedOpportunityIds.includes(o.id));

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    const skills = skillsText.split(',').map(s => s.trim()).filter(Boolean);
    const interests = interestsText.split(',').map(s => s.trim()).filter(Boolean);

    updateCurrentUserProfile({
      name,
      email,
      phone,
      province,
      district,
      education,
      experienceYears: Number(experienceYears),
      bio,
      skills,
      interests,
      cvFileName,
      cvUpdatedAt: new Date().toISOString().split('T')[0]
    });

    setIsEditingProfile(false);
  };

  const handleSimulateCvUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setCvFileName(file.name);
    }
  };

  const getStatusBadge = (status: ApplicationStatus) => {
    switch (status) {
      case 'Enviada':
        return <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-blue-100 text-blue-800">Enviada</span>;
      case 'Em análise':
        return <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-amber-100 text-amber-800">Em Análise</span>;
      case 'Selecionada':
        return <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800 flex items-center gap-1"><CheckCircle2 className="w-3 h-3" /> Selecionada</span>;
      case 'Não selecionada':
        return <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-slate-100 text-slate-700">Não Selecionada</span>;
      case 'Encerrada':
        return <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-rose-100 text-rose-800">Processo Encerrado</span>;
      default:
        return <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-slate-100 text-slate-700">{status}</span>;
    }
  };

  return (
    <div id="candidate-dashboard-page" className="min-h-screen bg-slate-50 py-8 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto space-y-6">
        {/* Top Profile Summary Card */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-start sm:items-center gap-4">
            <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-700 text-white flex items-center justify-center text-xl sm:text-2xl font-black shadow-md shrink-0">
              {currentUser?.name.slice(0, 2).toUpperCase() || 'MZ'}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-xl sm:text-2xl font-black text-slate-900">{currentUser?.name}</h1>
                <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800">
                  Candidato
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-3 mt-1 text-xs text-slate-600">
                <span className="flex items-center gap-1">
                  <Mail className="w-3.5 h-3.5 text-slate-400" />
                  {currentUser?.email}
                </span>
                <span className="flex items-center gap-1">
                  <Phone className="w-3.5 h-3.5 text-slate-400" />
                  {currentUser?.phone || '+258 84 000 0000'}
                </span>
                <span className="flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-slate-400" />
                  {currentUser?.province || 'Maputo Cidade'}{currentUser?.district ? ` (${currentUser.district})` : ''}
                </span>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={() => setIsEditingProfile(true)}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold shadow-xs transition-colors cursor-pointer"
            >
              <Edit3 className="w-4 h-4" />
              <span>Editar Perfil & CV</span>
            </button>
          </div>
        </div>

        {/* Dashboard Tabs Header */}
        <div className="flex items-center gap-2 border-b border-slate-200">
          <button
            onClick={() => setActiveTab('applications')}
            className={`py-3 px-4 font-bold text-sm border-b-2 transition-all cursor-pointer ${
              activeTab === 'applications'
                ? 'border-emerald-600 text-emerald-700'
                : 'border-transparent text-slate-500 hover:text-slate-900'
            }`}
          >
            Minhas Candidaturas ({myApplications.length})
          </button>
          <button
            onClick={() => setActiveTab('saved')}
            className={`py-3 px-4 font-bold text-sm border-b-2 transition-all cursor-pointer ${
              activeTab === 'saved'
                ? 'border-emerald-600 text-emerald-700'
                : 'border-transparent text-slate-500 hover:text-slate-900'
            }`}
          >
            Vagas Guardadas ({savedOpportunities.length})
          </button>
          <button
            onClick={() => setActiveTab('profile')}
            className={`py-3 px-4 font-bold text-sm border-b-2 transition-all cursor-pointer ${
              activeTab === 'profile'
                ? 'border-emerald-600 text-emerald-700'
                : 'border-transparent text-slate-500 hover:text-slate-900'
            }`}
          >
            Meu Currículo & Competências
          </button>
        </div>

        {/* Tab 1: Applications Tracker */}
        {activeTab === 'applications' && (
          <div className="space-y-4">
            {myApplications.length === 0 ? (
              <div className="bg-white rounded-3xl p-12 text-center border border-slate-200">
                <Briefcase className="w-12 h-12 text-slate-300 mx-auto mb-3" />
                <h3 className="text-base font-bold text-slate-800">Nenhuma candidatura enviada ainda</h3>
                <p className="text-xs text-slate-500 max-w-md mx-auto mt-1 mb-6">
                  Explore as vagas disponíveis em Moçambique e candidate-se para acompanhar o seu progresso aqui.
                </p>
                <button
                  onClick={() => setActiveView('opportunities')}
                  className="px-5 py-2.5 rounded-xl bg-emerald-600 text-white font-semibold text-xs shadow-md shadow-emerald-600/20"
                >
                  Explorar Oportunidades
                </button>
              </div>
            ) : (
              myApplications.map(app => {
                const opp = opportunities.find(o => o.id === app.opportunityId);
                return (
                  <div
                    key={app.id}
                    className="bg-white rounded-2xl p-5 sm:p-6 border border-slate-200 shadow-xs space-y-4"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div>
                        <div className="flex items-center gap-2">
                          <h3 className="text-base font-bold text-slate-900">{app.opportunityTitle}</h3>
                        </div>
                        <p className="text-xs font-semibold text-slate-600 mt-0.5">{app.organizationName}</p>
                      </div>

                      <div>{getStatusBadge(app.status)}</div>
                    </div>

                    {/* Progress Pipeline */}
                    <div className="bg-slate-50 rounded-xl p-3 border border-slate-100">
                      <div className="flex items-center justify-between text-[11px] font-semibold text-slate-500 mb-1.5">
                        <span className={app.status === 'Enviada' ? 'text-blue-600 font-bold' : ''}>1. Enviada</span>
                        <span className={app.status === 'Em análise' ? 'text-amber-600 font-bold' : ''}>2. Em Análise</span>
                        <span className={app.status === 'Selecionada' ? 'text-emerald-600 font-bold' : ''}>3. Decisão Final</span>
                      </div>
                      <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden">
                        <div
                          className={`h-full transition-all duration-500 ${
                            app.status === 'Enviada'
                              ? 'w-1/3 bg-blue-500'
                              : app.status === 'Em análise'
                              ? 'w-2/3 bg-amber-500'
                              : app.status === 'Selecionada'
                              ? 'w-full bg-emerald-500'
                              : 'w-full bg-slate-400'
                          }`}
                        ></div>
                      </div>
                    </div>

                    {/* Recruiter feedback notes if available */}
                    {app.statusNotes && (
                      <div className="p-3 rounded-xl bg-amber-50/70 border border-amber-200 text-xs text-amber-950">
                        <strong className="block text-[11px] uppercase tracking-wider text-amber-800 mb-0.5">
                          Nota da Organização / Recrutador:
                        </strong>
                        {app.statusNotes}
                      </div>
                    )}

                    <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-100 text-xs text-slate-500">
                      <span>Candidatura enviada em: {new Date(app.appliedAt).toLocaleDateString('pt-PT')}</span>
                      {opp && (
                        <button
                          onClick={() => {
                            setSelectedOpportunity(opp);
                            setActiveView('opportunities');
                          }}
                          className="font-bold text-emerald-700 hover:text-emerald-800 hover:underline flex items-center gap-1"
                        >
                          <span>Ver vaga original</span>
                          <ChevronRight className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  </div>
                );
              })
            )}
          </div>
        )}

        {/* Tab 2: Saved Opportunities */}
        {activeTab === 'saved' && (
          <div>
            {savedOpportunities.length === 0 ? (
              <div className="bg-white rounded-3xl p-12 text-center border border-slate-200">
                <Bookmark className="w-12 h-12 text-slate-300 mx-auto mb-3" />
                <h3 className="text-base font-bold text-slate-800">Nenhuma vaga guardada nos favoritos</h3>
                <p className="text-xs text-slate-500 max-w-md mx-auto mt-1 mb-6">
                  Clique no ícone de marcador nas oportunidades para as guardar e consultar mais tarde.
                </p>
                <button
                  onClick={() => setActiveView('opportunities')}
                  className="px-5 py-2.5 rounded-xl bg-emerald-600 text-white font-semibold text-xs shadow-md shadow-emerald-600/20"
                >
                  Ver Oportunidades
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {savedOpportunities.map(opp => (
                  <OpportunityCard
                    key={opp.id}
                    opportunity={opp}
                    onSelect={selected => {
                      setSelectedOpportunity(selected);
                      setActiveView('opportunities');
                    }}
                  />
                ))}
              </div>
            )}
          </div>
        )}

        {/* Tab 3: Curriculum & Skills Viewer */}
        {activeTab === 'profile' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 space-y-6">
              <div>
                <h3 className="text-base font-bold text-slate-900 mb-2">Sobre Mim / Resumo Profissional</h3>
                <p className="text-sm text-slate-700 leading-relaxed bg-slate-50 p-4 rounded-2xl border border-slate-100">
                  {currentUser?.bio || 'Nenhum resumo profissional adicionado. Clique em "Editar Perfil" para descrever o seu percurso.'}
                </p>
              </div>

              <div>
                <h3 className="text-base font-bold text-slate-900 mb-3">Competências & Habilidades</h3>
                <div className="flex flex-wrap gap-2">
                  {(currentUser?.skills || ['Comunicação', 'Trabalho em Equipa', 'Informática']).map((sk, idx) => (
                    <span key={idx} className="px-3 py-1 rounded-lg bg-emerald-50 text-emerald-800 border border-emerald-200 text-xs font-semibold">
                      {sk}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-base font-bold text-slate-900 mb-3">Áreas de Interesse</h3>
                <div className="flex flex-wrap gap-2">
                  {(currentUser?.interests || ['Emprego', 'Bolsas de Estudo']).map((int, idx) => (
                    <span key={idx} className="px-3 py-1 rounded-lg bg-blue-50 text-blue-800 border border-blue-200 text-xs font-semibold">
                      {int}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* CV attachment box */}
            <div className="bg-white rounded-3xl p-6 border border-slate-200 space-y-4 h-fit">
              <h3 className="text-base font-bold text-slate-900">Documento de CV Atual</h3>
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-rose-100 text-rose-700 flex items-center justify-center font-bold text-xs shrink-0">
                  PDF
                </div>
                <div className="overflow-hidden">
                  <div className="font-semibold text-xs text-slate-800 truncate">
                    {currentUser?.cvFileName || 'CV_Curriculum_Vitae.pdf'}
                  </div>
                  <div className="text-[10px] text-slate-400">
                    {currentUser?.cvUpdatedAt ? `Atualizado em ${currentUser.cvUpdatedAt}` : 'Pronto para candidaturas'}
                  </div>
                </div>
              </div>

              <label className="w-full py-2.5 px-4 rounded-xl border border-slate-300 hover:border-slate-400 bg-white text-slate-700 font-semibold text-xs flex items-center justify-center gap-2 cursor-pointer shadow-xs">
                <Upload className="w-4 h-4 text-slate-500" />
                <span>Substituir Ficheiro de CV</span>
                <input
                  type="file"
                  accept=".pdf,.doc,.docx"
                  className="hidden"
                  onChange={handleSimulateCvUpload}
                />
              </label>
            </div>
          </div>
        )}

        {/* Edit Profile Modal */}
        {isEditingProfile && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
            <div className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-8 border border-slate-200 shadow-2xl max-h-[90vh] overflow-y-auto">
              <div className="flex items-center justify-between pb-4 border-b border-slate-100 mb-5">
                <h2 className="text-lg font-bold text-slate-900">Editar Perfil do Candidato</h2>
                <button
                  onClick={() => setIsEditingProfile(false)}
                  className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleSaveProfile} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Nome Completo</label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={e => setName(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Email</label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={e => setEmail(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Telefone (Moçambique)</label>
                    <input
                      type="tel"
                      value={phone}
                      onChange={e => setPhone(e.target.value)}
                      placeholder="+258 84 123 4567"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Província</label>
                    <select
                      value={province}
                      onChange={e => {
                        setProvince(e.target.value as MozambiqueProvince);
                        setDistrict('');
                      }}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    >
                      {Object.keys(MOZAMBIQUE_PROVINCES).map(prov => (
                        <option key={prov} value={prov}>
                          {prov}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Distrito</label>
                    <input
                      type="text"
                      value={district}
                      onChange={e => setDistrict(e.target.value)}
                      placeholder="Ex: KaMpfumo, Beira, Pemba..."
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Escolaridade / Grau Académico</label>
                    <select
                      value={education}
                      onChange={e => setEducation(e.target.value as EducationLevel)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    >
                      <option value="Sem escolaridade mínima">Sem escolaridade mínima</option>
                      <option value="Ensino Básico (7ª / 9ª Classe)">Ensino Básico (7ª / 9ª Classe)</option>
                      <option value="Ensino Médio / Técnico (12ª Classe)">Ensino Médio / Técnico (12ª Classe)</option>
                      <option value="Licenciatura / Bacharelato">Licenciatura / Bacharelato</option>
                      <option value="Pós-graduação / Mestrado">Pós-graduação / Mestrado</option>
                      <option value="Doutoramento">Doutoramento</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Anos de Experiência</label>
                    <input
                      type="number"
                      min="0"
                      max="40"
                      value={experienceYears}
                      onChange={e => setExperienceYears(Number(e.target.value))}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Competências (separadas por vírgula)</label>
                  <input
                    type="text"
                    value={skillsText}
                    onChange={e => setSkillsText(e.target.value)}
                    placeholder="Ex: Análise Financeira, Excel, Gestão, Inglês"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Áreas de Interesse (separadas por vírgula)</label>
                  <input
                    type="text"
                    value={interestsText}
                    onChange={e => setInterestsText(e.target.value)}
                    placeholder="Ex: Tecnologia, Finanças, Agricultura"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Resumo Profissional / Bio</label>
                  <textarea
                    rows={3}
                    value={bio}
                    onChange={e => setBio(e.target.value)}
                    placeholder="Conte um pouco sobre as suas realizações e objetivos profissionais..."
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  ></textarea>
                </div>

                <div className="pt-4 border-t border-slate-100 flex items-center justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setIsEditingProfile(false)}
                    className="px-4 py-2.5 rounded-xl border border-slate-200 text-slate-700 text-xs font-semibold hover:bg-slate-50"
                  >
                    Cancelar
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-md shadow-emerald-600/20"
                  >
                    Guardar Alterações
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
