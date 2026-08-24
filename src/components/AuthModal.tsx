import React, { useState } from 'react';
import {
  X,
  User,
  Building2,
  Mail,
  Lock,
  Phone,
  MapPin,
  GraduationCap,
  Sparkles,
  CheckCircle2,
  Shield,
  FileText
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { MOZAMBIQUE_PROVINCES } from '../data/mozambiqueData';
import { MozambiqueProvince, EducationLevel } from '../types';
import { LogoIcon } from './Logo';

export const AuthModal: React.FC = () => {
  const {
    isAuthModalOpen,
    setIsAuthModalOpen,
    authModalTab,
    setAuthModalTab,
    authDefaultRole,
    setAuthDefaultRole,
    login,
    registerUser,
    switchDemoUser,
    showToast
  } = useApp();

  // Login form state
  const [loginIdentifier, setLoginIdentifier] = useState('');
  const [loginPassword, setLoginPassword] = useState('');

  // Forgot password state
  const [forgotEmail, setForgotEmail] = useState('');

  // Registration form state
  const [regRole, setRegRole] = useState<'candidate' | 'organization'>(authDefaultRole || 'candidate');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('+258 84 ');
  const [password, setPassword] = useState('');
  const [province, setProvince] = useState<MozambiqueProvince>('Maputo Cidade');
  const [district, setDistrict] = useState('KaMpfumo');
  const [education, setEducation] = useState<EducationLevel>('Licenciatura / Bacharelato');
  const [skills, setSkills] = useState('');
  const [interests, setInterests] = useState('');

  // Org-specific registration fields
  const [orgName, setOrgName] = useState('');
  const [orgType, setOrgType] = useState<any>('Empresa Privada');
  const [orgDescription, setOrgDescription] = useState('');
  const [orgWebsite, setOrgWebsite] = useState('');
  const [nuit, setNuit] = useState('');

  if (!isAuthModalOpen) return null;

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!loginIdentifier.trim()) return;
    login(loginIdentifier, loginPassword);
  };

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (regRole === 'candidate') {
      if (!fullName.trim() || !email.trim()) return;
      registerUser({
        name: fullName,
        email,
        phone,
        role: 'candidate',
        province,
        district,
        education,
        skills: skills.split(',').map(s => s.trim()).filter(Boolean),
        interests: interests.split(',').map(i => i.trim()).filter(Boolean),
        cvFileName: 'Curriculum_Vitae_2026.pdf'
      });
    } else {
      if (!orgName.trim() || !email.trim()) return;
      registerUser({
        name: orgName,
        orgName,
        email,
        phone,
        role: 'organization',
        province,
        district,
        orgType,
        orgDescription,
        orgWebsite,
        nuit
      });
    }
  };

  const handleForgotPasswordSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!forgotEmail.trim()) return;
    showToast(`Instruções de recuperação enviadas para ${forgotEmail}!`, 'success');
    setAuthModalTab('login');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-in fade-in duration-150">
      <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 border border-slate-200 shadow-2xl relative max-h-[92vh] overflow-y-auto">
        {/* Close Button */}
        <button
          onClick={() => setIsAuthModalOpen(false)}
          className="absolute top-5 right-5 p-2 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Brand Header */}
        <div className="text-center mb-6">
          <div className="inline-flex items-center justify-center mb-2">
            <LogoIcon className="w-12 h-12" />
          </div>
          <h2 className="text-xl sm:text-2xl font-black text-slate-900">
            {authModalTab === 'login' && 'Entrar na Sua Conta'}
            {authModalTab === 'register' && 'Criar Conta no Portal'}
            {authModalTab === 'forgot_password' && 'Recuperar Palavra-passe'}
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            {authModalTab === 'login' && 'Aceda às suas candidaturas e oportunidades em Moçambique'}
            {authModalTab === 'register' && 'Junte-se à maior rede de oportunidades e talentos do país'}
            {authModalTab === 'forgot_password' && 'Introduza o seu email cadastrado para redefinir a palavra-passe'}
          </p>
        </div>

        {/* Tab Selector: Login vs Register */}
        {authModalTab !== 'forgot_password' && (
          <div className="flex rounded-2xl bg-slate-100 p-1 mb-6">
            <button
              onClick={() => setAuthModalTab('login')}
              className={`flex-1 py-2 rounded-xl text-xs font-bold transition-all ${
                authModalTab === 'login' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-500 hover:text-slate-900'
              }`}
            >
              Entrar
            </button>
            <button
              onClick={() => setAuthModalTab('register')}
              className={`flex-1 py-2 rounded-xl text-xs font-bold transition-all ${
                authModalTab === 'register' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-500 hover:text-slate-900'
              }`}
            >
              Criar Nova Conta
            </button>
          </div>
        )}

        {/* LOGIN FORM */}
        {authModalTab === 'login' && (
          <form onSubmit={handleLoginSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Email ou Telefone
              </label>
              <div className="relative flex items-center">
                <Mail className="w-4 h-4 text-slate-400 absolute left-3.5" />
                <input
                  type="text"
                  required
                  value={loginIdentifier}
                  onChange={e => setLoginIdentifier(e.target.value)}
                  placeholder="ex: amelia.sitoe@exemplo.co.mz ou 841234567"
                  className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="block text-xs font-bold text-slate-700">
                  Palavra-passe
                </label>
                <button
                  type="button"
                  onClick={() => setAuthModalTab('forgot_password')}
                  className="text-[11px] font-semibold text-emerald-600 hover:underline"
                >
                  Esqueceu a senha?
                </button>
              </div>
              <div className="relative flex items-center">
                <Lock className="w-4 h-4 text-slate-400 absolute left-3.5" />
                <input
                  type="password"
                  value={loginPassword}
                  onChange={e => setLoginPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-700 active:scale-[0.98] text-white font-bold text-sm shadow-md shadow-emerald-600/20 transition-all cursor-pointer mt-2"
            >
              Iniciar Sessão
            </button>

            {/* Quick Demo Logins for instant evaluation */}
            <div className="pt-4 border-t border-slate-100">
              <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider text-center mb-2.5">
                Ou aceda instantaneamente com perfis de teste:
              </div>
              <div className="grid grid-cols-3 gap-2">
                <button
                  type="button"
                  onClick={() => { switchDemoUser('candidate'); setIsAuthModalOpen(false); }}
                  className="p-2 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-800 text-[11px] font-bold border border-emerald-200"
                >
                  Candidato Demo
                </button>
                <button
                  type="button"
                  onClick={() => { switchDemoUser('organization'); setIsAuthModalOpen(false); }}
                  className="p-2 rounded-xl bg-blue-50 hover:bg-blue-100 text-blue-800 text-[11px] font-bold border border-blue-200"
                >
                  Empresa Demo
                </button>
                <button
                  type="button"
                  onClick={() => { switchDemoUser('admin'); setIsAuthModalOpen(false); }}
                  className="p-2 rounded-xl bg-purple-50 hover:bg-purple-100 text-purple-800 text-[11px] font-bold border border-purple-200"
                >
                  Admin Demo
                </button>
              </div>
            </div>
          </form>
        )}

        {/* REGISTER FORM */}
        {authModalTab === 'register' && (
          <form onSubmit={handleRegisterSubmit} className="space-y-4">
            {/* Account Type Selector (Candidato vs Organização) */}
            <div className="grid grid-cols-2 gap-3 mb-2">
              <button
                type="button"
                onClick={() => setRegRole('candidate')}
                className={`p-3 rounded-2xl border text-left flex items-center gap-3 transition-all ${
                  regRole === 'candidate'
                    ? 'border-emerald-600 bg-emerald-50/50 text-emerald-950 ring-1 ring-emerald-500'
                    : 'border-slate-200 bg-white text-slate-700'
                }`}
              >
                <User className={`w-5 h-5 ${regRole === 'candidate' ? 'text-emerald-600' : 'text-slate-400'}`} />
                <div>
                  <div className="text-xs font-bold">Candidato</div>
                  <div className="text-[10px] text-slate-500">Procurar vagas e bolsas</div>
                </div>
              </button>

              <button
                type="button"
                onClick={() => setRegRole('organization')}
                className={`p-3 rounded-2xl border text-left flex items-center gap-3 transition-all ${
                  regRole === 'organization'
                    ? 'border-blue-600 bg-blue-50/50 text-blue-950 ring-1 ring-blue-500'
                    : 'border-slate-200 bg-white text-slate-700'
                }`}
              >
                <Building2 className={`w-5 h-5 ${regRole === 'organization' ? 'text-blue-600' : 'text-slate-400'}`} />
                <div>
                  <div className="text-xs font-bold">Organização</div>
                  <div className="text-[10px] text-slate-500">Publicar oportunidades</div>
                </div>
              </button>
            </div>

            {/* Candidate specific fields */}
            {regRole === 'candidate' ? (
              <>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Nome Completo *</label>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={e => setFullName(e.target.value)}
                    placeholder="Ex: Armando Chissano"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Email *</label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={e => setEmail(e.target.value)}
                      placeholder="armando@email.co.mz"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Telefone *</label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={e => setPhone(e.target.value)}
                      placeholder="+258 84 123 4567"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Província *</label>
                    <select
                      value={province}
                      onChange={e => {
                        const p = e.target.value as MozambiqueProvince;
                        setProvince(p);
                        setDistrict(MOZAMBIQUE_PROVINCES[p]?.[0] || 'Todos');
                      }}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-white"
                    >
                      {Object.keys(MOZAMBIQUE_PROVINCES).map(prov => (
                        <option key={prov} value={prov}>
                          {prov}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Distrito *</label>
                    <select
                      value={district}
                      onChange={e => setDistrict(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-white"
                    >
                      {(MOZAMBIQUE_PROVINCES[province] || []).map(dist => (
                        <option key={dist} value={dist}>
                          {dist}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Nível de Formação *</label>
                  <select
                    value={education}
                    onChange={e => setEducation(e.target.value as EducationLevel)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-white"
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
                  <label className="block text-xs font-bold text-slate-700 mb-1">Palavra-passe *</label>
                  <input
                    type="password"
                    required
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    placeholder="Mínimo 6 caracteres"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
              </>
            ) : (
              /* Organization specific fields */
              <>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Nome da Organização / Empresa *</label>
                  <input
                    type="text"
                    required
                    value={orgName}
                    onChange={e => setOrgName(e.target.value)}
                    placeholder="Ex: MCNet Moçambique SA"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Email Institucional *</label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={e => setEmail(e.target.value)}
                      placeholder="rh@empresa.co.mz"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Telefone da Empresa *</label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={e => setPhone(e.target.value)}
                      placeholder="+258 21 000 000"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Tipo de Organização *</label>
                    <select
                      value={orgType}
                      onChange={e => setOrgType(e.target.value as any)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
                    >
                      <option value="Empresa Privada">Empresa Privada</option>
                      <option value="ONG / Sem Fins Lucrativos">ONG / Sem Fins Lucrativos</option>
                      <option value="Instituição Pública / Estado">Instituição Pública / Estado</option>
                      <option value="Universidade / Ensino">Universidade / Ensino</option>
                      <option value="Embaixada / Organismo Internacional">Embaixada / Internacional</option>
                      <option value="Startup / Incubadora">Startup / Incubadora</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">NUIT (Opcional)</label>
                    <input
                      type="text"
                      value={nuit}
                      onChange={e => setNuit(e.target.value)}
                      placeholder="Ex: 400123456"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Website Oficial (Opcional)</label>
                  <input
                    type="url"
                    value={orgWebsite}
                    onChange={e => setOrgWebsite(e.target.value)}
                    placeholder="https://www.empresa.co.mz"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Palavra-passe *</label>
                  <input
                    type="password"
                    required
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    placeholder="Mínimo 6 caracteres"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </>
            )}

            <button
              type="submit"
              className="w-full py-3.5 rounded-2xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-sm shadow-md transition-all cursor-pointer mt-2"
            >
              Concluir Registo de Conta
            </button>
          </form>
        )}

        {/* FORGOT PASSWORD FORM */}
        {authModalTab === 'forgot_password' && (
          <form onSubmit={handleForgotPasswordSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Email Associado à Sua Conta
              </label>
              <input
                type="email"
                required
                value={forgotEmail}
                onChange={e => setForgotEmail(e.target.value)}
                placeholder="seu.email@exemplo.co.mz"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm shadow-md shadow-emerald-600/20"
            >
              Enviar Link de Redefinição
            </button>

            <button
              type="button"
              onClick={() => setAuthModalTab('login')}
              className="w-full text-center text-xs font-semibold text-slate-500 hover:text-slate-900 pt-2"
            >
              Voltar para o Login
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
