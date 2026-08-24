import React, { useState } from 'react';
import {
  ArrowLeft,
  Briefcase,
  Building2,
  MapPin,
  Calendar,
  DollarSign,
  Plus,
  Trash2,
  Send,
  Eye,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { MOZAMBIQUE_PROVINCES, CATEGORY_METADATA } from '../data/mozambiqueData';
import {
  MozambiqueProvince,
  OpportunityCategory,
  EducationLevel,
  WorkType,
  EmploymentType
} from '../types';

export const PublishOpportunityView: React.FC = () => {
  const { currentUser, createOpportunity, setActiveView } = useApp();

  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<OpportunityCategory>('Emprego');
  const [province, setProvince] = useState<MozambiqueProvince>(currentUser?.province || 'Maputo Cidade');
  const [district, setDistrict] = useState(currentUser?.district || 'KaMpfumo');
  const [workType, setWorkType] = useState<WorkType>('Presencial');
  const [employmentType, setEmploymentType] = useState<EmploymentType>('Tempo Inteiro');
  const [educationLevel, setEducationLevel] = useState<EducationLevel>('Licenciatura / Bacharelato');
  const [experienceYears, setExperienceYears] = useState('1 a 3 anos');
  const [salaryOrStipend, setSalaryOrStipend] = useState('');
  const [deadline, setDeadline] = useState(
    new Date(Date.now() + 25 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]
  );
  const [description, setDescription] = useState('');
  const [responsibilities, setResponsibilities] = useState<string[]>([
    'Executar as atividades diárias da função com alto padrão de qualidade e ética.',
    'Colaborar com a equipa multidisciplinar para atingir os objetivos operacionais.'
  ]);
  const [newResp, setNewResp] = useState('');

  const [requirements, setRequirements] = useState<string[]>([
    'Formação académica compatível com a área de atuação.',
    'Excelente capacidade de comunicação verbal e escrita em Português.',
    'Domínio de ferramentas informáticas relevantes.'
  ]);
  const [newReq, setNewReq] = useState('');

  const [benefits, setBenefits] = useState<string[]>([
    'Remuneração compatível com a experiência',
    'Seguro de saúde',
    'Oportunidades de crescimento profissional'
  ]);
  const [newBen, setNewBen] = useState('');

  const [documentsRequired, setDocumentsRequired] = useState<string[]>([
    'Curriculum Vitae detalhado',
    'Carta de Apresentação / Motivação',
    'Cópia do BI / Documento de Identificação',
    'Certificado de Habilitações Literárias'
  ]);

  const [applicationType, setApplicationType] = useState<'internal' | 'external'>('internal');
  const [externalUrl, setExternalUrl] = useState('');
  const [contactEmail, setContactEmail] = useState(currentUser?.email || '');
  const [tagsText, setTagsText] = useState('Moçambique, Vaga, Carreira');

  const availableDistricts = MOZAMBIQUE_PROVINCES[province] || [];

  const handleAddResp = () => {
    if (newResp.trim()) {
      setResponsibilities([...responsibilities, newResp.trim()]);
      setNewResp('');
    }
  };

  const handleRemoveResp = (index: number) => {
    setResponsibilities(responsibilities.filter((_, i) => i !== index));
  };

  const handleAddReq = () => {
    if (newReq.trim()) {
      setRequirements([...requirements, newReq.trim()]);
      setNewReq('');
    }
  };

  const handleRemoveReq = (index: number) => {
    setRequirements(requirements.filter((_, i) => i !== index));
  };

  const handleAddBen = () => {
    if (newBen.trim()) {
      setBenefits([...benefits, newBen.trim()]);
      setNewBen('');
    }
  };

  const handleRemoveBen = (index: number) => {
    setBenefits(benefits.filter((_, i) => i !== index));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !description.trim()) return;

    const tags = tagsText.split(',').map(t => t.trim()).filter(Boolean);

    const created = createOpportunity({
      title,
      organizationId: currentUser?.id || `org_${Date.now()}`,
      organizationName: currentUser?.orgName || currentUser?.name || 'Organização Publicadora',
      isOrgVerified: currentUser?.isVerified || false,
      category,
      province,
      district,
      workType,
      employmentType,
      educationLevel,
      experienceYears,
      salaryOrStipend: salaryOrStipend.trim() || undefined,
      description,
      responsibilities,
      requirements,
      benefits,
      documentsRequired,
      applicationType,
      externalUrl: applicationType === 'external' ? externalUrl : undefined,
      contactEmail,
      deadline,
      featured: false,
      status: 'active',
      tags
    });

    if (currentUser?.role === 'organization') {
      setActiveView('org_dashboard');
    } else {
      setActiveView('opportunities');
    }
  };

  return (
    <div id="publish-opportunity-page" className="min-h-screen bg-slate-50 py-8 px-4 sm:px-6">
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Header Navigation */}
        <div className="flex items-center justify-between">
          <button
            onClick={() => setActiveView(currentUser?.role === 'organization' ? 'org_dashboard' : 'home')}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-100"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Voltar ao Painel</span>
          </button>

          <span className="text-xs font-medium text-slate-500">
            Publicando como: <strong className="text-slate-800">{currentUser?.orgName || currentUser?.name || 'Organização'}</strong>
          </span>
        </div>

        {/* Main Form Box */}
        <div className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200 shadow-sm">
          <div className="border-b border-slate-100 pb-6 mb-8">
            <h1 className="text-2xl font-black text-slate-900">Publicar Nova Oportunidade</h1>
            <p className="text-xs sm:text-sm text-slate-500 mt-1">
              Preencha os dados da oportunidade com clareza para atrair os candidatos mais qualificados em Moçambique.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Title */}
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">
                Título da Oportunidade / Cargo *
              </label>
              <input
                type="text"
                required
                value={title}
                onChange={e => setTitle(e.target.value)}
                placeholder="Ex: Engenheiro(a) de Minas, Oficial de Finanças, Bolsa de Mestrado..."
                className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 font-medium"
              />
            </div>

            {/* Category & Employment Type */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  Categoria da Oportunidade *
                </label>
                <select
                  value={category}
                  onChange={e => setCategory(e.target.value as OpportunityCategory)}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 font-medium bg-white"
                >
                  {Object.keys(CATEGORY_METADATA).map(cat => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  Tipo de Contrato / Vínculo *
                </label>
                <select
                  value={employmentType}
                  onChange={e => setEmploymentType(e.target.value as EmploymentType)}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 font-medium bg-white"
                >
                  <option value="Tempo Inteiro">Tempo Inteiro</option>
                  <option value="Tempo Parcial">Tempo Parcial</option>
                  <option value="Contrato a Termo">Contrato a Termo</option>
                  <option value="Estágio Remunerado">Estágio Remunerado</option>
                  <option value="Estágio Profissional">Estágio Profissional</option>
                  <option value="Bolsa Integral">Bolsa Integral</option>
                  <option value="Bolsa Parcial">Bolsa Parcial</option>
                  <option value="Voluntariado">Voluntariado</option>
                  <option value="Fundo a Fundo Perdido">Fundo a Fundo Perdido</option>
                </select>
              </div>
            </div>

            {/* Location: Province & Cascading District */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  Província *
                </label>
                <select
                  value={province}
                  onChange={e => {
                    const newProv = e.target.value as MozambiqueProvince;
                    setProvince(newProv);
                    setDistrict(MOZAMBIQUE_PROVINCES[newProv]?.[0] || 'Todos');
                  }}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 font-medium bg-white"
                >
                  {Object.keys(MOZAMBIQUE_PROVINCES).map(prov => (
                    <option key={prov} value={prov}>
                      {prov}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  Distrito / Cidade *
                </label>
                <select
                  value={district}
                  onChange={e => setDistrict(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 font-medium bg-white"
                >
                  {availableDistricts.map(dist => (
                    <option key={dist} value={dist}>
                      {dist}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  Regime de Trabalho *
                </label>
                <select
                  value={workType}
                  onChange={e => setWorkType(e.target.value as WorkType)}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 font-medium bg-white"
                >
                  <option value="Presencial">Presencial</option>
                  <option value="Híbrido">Híbrido</option>
                  <option value="Remoto">100% Remoto</option>
                </select>
              </div>
            </div>

            {/* Education, Experience & Salary */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  Escolaridade Mínima
                </label>
                <select
                  value={educationLevel}
                  onChange={e => setEducationLevel(e.target.value as EducationLevel)}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 font-medium bg-white"
                >
                  <option value="Sem escolaridade mínima">Sem escolaridade mínima</option>
                  <option value="Ensino Básico (7ª / 9ª Classe)">Ensino Básico (7ª/9ª)</option>
                  <option value="Ensino Médio / Técnico (12ª Classe)">Ensino Médio / Técnico (12ª)</option>
                  <option value="Licenciatura / Bacharelato">Licenciatura / Bacharelato</option>
                  <option value="Pós-graduação / Mestrado">Pós-graduação / Mestrado</option>
                  <option value="Doutoramento">Doutoramento</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  Remuneração / Bolsa / Subsídio
                </label>
                <input
                  type="text"
                  value={salaryOrStipend}
                  onChange={e => setSalaryOrStipend(e.target.value)}
                  placeholder="Ex: 45.000 MT/mês ou Bolsa Completa"
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  Prazo Limite de Candidatura *
                </label>
                <input
                  type="date"
                  required
                  value={deadline}
                  onChange={e => setDeadline(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 font-medium"
                />
              </div>
            </div>

            {/* Description */}
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">
                Descrição Geral da Vaga / Programa *
              </label>
              <textarea
                rows={4}
                required
                value={description}
                onChange={e => setDescription(e.target.value)}
                placeholder="Apresente os objetivos da vaga, contexto do projeto e perfil geral pretendido..."
                className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 leading-relaxed"
              ></textarea>
            </div>

            {/* Dynamic Responsibilities */}
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">
                Responsabilidades e Tarefas
              </label>
              <div className="space-y-2 mb-2">
                {responsibilities.map((resp, idx) => (
                  <div key={idx} className="flex items-center gap-2 bg-slate-50 p-2.5 rounded-xl border border-slate-100 text-xs text-slate-800">
                    <span className="flex-1">{resp}</span>
                    <button
                      type="button"
                      onClick={() => handleRemoveResp(idx)}
                      className="text-slate-400 hover:text-rose-600 p-1"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={newResp}
                  onChange={e => setNewResp(e.target.value)}
                  onKeyDown={e => e.key === 'Enter' && (e.preventDefault(), handleAddResp())}
                  placeholder="Adicionar uma responsabilidade..."
                  className="flex-1 px-3.5 py-2 rounded-xl border border-slate-200 text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
                <button
                  type="button"
                  onClick={handleAddResp}
                  className="px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs flex items-center gap-1"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Adicionar</span>
                </button>
              </div>
            </div>

            {/* Dynamic Requirements */}
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">
                Requisitos e Qualificações Obrigatórias
              </label>
              <div className="space-y-2 mb-2">
                {requirements.map((req, idx) => (
                  <div key={idx} className="flex items-center gap-2 bg-slate-50 p-2.5 rounded-xl border border-slate-100 text-xs text-slate-800">
                    <span className="flex-1">{req}</span>
                    <button
                      type="button"
                      onClick={() => handleRemoveReq(idx)}
                      className="text-slate-400 hover:text-rose-600 p-1"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={newReq}
                  onChange={e => setNewReq(e.target.value)}
                  onKeyDown={e => e.key === 'Enter' && (e.preventDefault(), handleAddReq())}
                  placeholder="Adicionar um requisito..."
                  className="flex-1 px-3.5 py-2 rounded-xl border border-slate-200 text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
                <button
                  type="button"
                  onClick={handleAddReq}
                  className="px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs flex items-center gap-1"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Adicionar</span>
                </button>
              </div>
            </div>

            {/* Application Method */}
            <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-4">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700">
                Forma de Candidatura
              </h3>
              <div className="flex flex-wrap items-center gap-4">
                <label className="flex items-center gap-2 text-xs font-semibold text-slate-800 cursor-pointer">
                  <input
                    type="radio"
                    name="appType"
                    checked={applicationType === 'internal'}
                    onChange={() => setApplicationType('internal')}
                    className="text-emerald-600 focus:ring-emerald-500"
                  />
                  <span>Receber Candidaturas dentro da Plataforma (Recomendado)</span>
                </label>

                <label className="flex items-center gap-2 text-xs font-semibold text-slate-800 cursor-pointer">
                  <input
                    type="radio"
                    name="appType"
                    checked={applicationType === 'external'}
                    onChange={() => setApplicationType('external')}
                    className="text-emerald-600 focus:ring-emerald-500"
                  />
                  <span>Redirecionar para Site Externo / Formulário Oficial</span>
                </label>
              </div>

              {applicationType === 'external' ? (
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Link Oficial de Candidatura (URL) *
                  </label>
                  <input
                    type="url"
                    required
                    value={externalUrl}
                    onChange={e => setExternalUrl(e.target.value)}
                    placeholder="https://exemplo.co.mz/candidaturas"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-white"
                  />
                </div>
              ) : (
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Email para Notificações de Novos Candidatos
                  </label>
                  <input
                    type="email"
                    value={contactEmail}
                    onChange={e => setContactEmail(e.target.value)}
                    placeholder="recrutamento@empresa.co.mz"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-white"
                  />
                </div>
              )}
            </div>

            {/* Submit Bar */}
            <div className="pt-6 border-t border-slate-100 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setActiveView('home')}
                className="px-5 py-3 rounded-2xl border border-slate-200 text-slate-700 font-bold text-xs hover:bg-slate-50"
              >
                Cancelar
              </button>
              <button
                type="submit"
                className="px-8 py-3.5 rounded-2xl bg-emerald-600 hover:bg-emerald-700 active:scale-[0.98] text-white font-bold text-sm shadow-md shadow-emerald-600/20 flex items-center gap-2 cursor-pointer"
              >
                <Send className="w-4 h-4" />
                <span>Publicar Oportunidade</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};
