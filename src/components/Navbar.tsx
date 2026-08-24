import React, { useState } from 'react';
import {
  Briefcase,
  Search,
  Bell,
  User,
  PlusCircle,
  Menu,
  X,
  LogOut,
  ShieldCheck,
  Building2,
  GraduationCap,
  Bookmark,
  ChevronDown,
  Sparkles,
  HelpCircle,
  LayoutDashboard
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { UserRole } from '../types';
import { Logo } from './Logo';

export const Navbar: React.FC = () => {
  const {
    currentUser,
    activeView,
    setActiveView,
    setIsAuthModalOpen,
    setAuthModalTab,
    setAuthDefaultRole,
    logout,
    switchDemoUser,
    notifications,
    unreadNotificationsCount,
    markNotificationAsRead,
    markAllNotificationsAsRead,
    setSelectedOpportunity
  } = useApp();

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const [isDemoSwitcherOpen, setIsDemoSwitcherOpen] = useState(false);

  const handleNavClick = (view: typeof activeView) => {
    setActiveView(view);
    setSelectedOpportunity(null);
    setIsMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenAuth = (tab: 'login' | 'register', role?: 'candidate' | 'organization') => {
    setAuthModalTab(tab);
    if (role) setAuthDefaultRole(role);
    setIsAuthModalOpen(true);
    setIsMobileMenuOpen(false);
  };

  const userNotifications = notifications.filter(
    n => !currentUser || n.userId === currentUser.id
  );

  return (
    <header id="main-navigation" className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-md border-b border-slate-200/80 shadow-xs">
      {/* Top micro-bar for quick demo persona switching and national announcement */}
      <div className="bg-slate-900 text-slate-200 text-xs py-1.5 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 font-medium text-emerald-400">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              Portal Nacional de Oportunidades
            </span>
            <span className="hidden md:inline text-slate-400">• Empregos, Estágios, Bolsas e Financiamento em Moçambique</span>
          </div>

          <div className="flex items-center gap-2 ml-auto">
            <div className="relative">
              <button
                id="demo-switcher-btn"
                onClick={() => setIsDemoSwitcherOpen(!isDemoSwitcherOpen)}
                className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs border border-slate-700 transition-colors"
                title="Trocar perfil para testar funcionalidades de Candidato, Empresa ou Admin"
              >
                <Sparkles className="w-3 h-3 text-amber-400" />
                <span>Perfil Atual: <strong className="text-white capitalize">{currentUser ? (currentUser.role === 'admin' ? 'Admin' : currentUser.role === 'organization' ? 'Empresa' : 'Candidato') : 'Visitante'}</strong></span>
                <ChevronDown className="w-3 h-3 ml-0.5" />
              </button>

              {isDemoSwitcherOpen && (
                <div 
                  className="absolute right-0 mt-1.5 w-64 bg-white rounded-xl shadow-xl border border-slate-200 py-2 text-slate-800 z-50 animate-in fade-in zoom-in-95 duration-100"
                  onMouseLeave={() => setIsDemoSwitcherOpen(false)}
                >
                  <div className="px-3 py-1.5 border-b border-slate-100 text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
                    Alternar Conta Demo para Teste
                  </div>
                  <button
                    onClick={() => { switchDemoUser('candidate'); setIsDemoSwitcherOpen(false); }}
                    className={`w-full text-left px-3 py-2 text-xs flex items-center gap-2.5 hover:bg-emerald-50 transition-colors ${currentUser?.role === 'candidate' ? 'bg-emerald-50 text-emerald-800 font-medium' : 'text-slate-700'}`}
                  >
                    <div className="w-7 h-7 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold text-xs">
                      AS
                    </div>
                    <div>
                      <div className="font-semibold">Amélia Sitoe (Candidato)</div>
                      <div className="text-[10px] text-slate-500">Candidaturas, CV e Vagas Salvas</div>
                    </div>
                  </button>

                  <button
                    onClick={() => { switchDemoUser('organization'); setIsDemoSwitcherOpen(false); }}
                    className={`w-full text-left px-3 py-2 text-xs flex items-center gap-2.5 hover:bg-blue-50 transition-colors ${currentUser?.role === 'organization' ? 'bg-blue-50 text-blue-800 font-medium' : 'text-slate-700'}`}
                  >
                    <div className="w-7 h-7 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center font-bold text-xs">
                      VM
                    </div>
                    <div>
                      <div className="font-semibold">Vodacom Moçambique (Empresa)</div>
                      <div className="text-[10px] text-slate-500">Publicar Vagas e Gerir Candidatos</div>
                    </div>
                  </button>

                  <button
                    onClick={() => { switchDemoUser('admin'); setIsDemoSwitcherOpen(false); }}
                    className={`w-full text-left px-3 py-2 text-xs flex items-center gap-2.5 hover:bg-purple-50 transition-colors ${currentUser?.role === 'admin' ? 'bg-purple-50 text-purple-800 font-medium' : 'text-slate-700'}`}
                  >
                    <div className="w-7 h-7 rounded-full bg-purple-100 text-purple-700 flex items-center justify-center font-bold text-xs">
                      AD
                    </div>
                    <div>
                      <div className="font-semibold">Administrador do Portal</div>
                      <div className="text-[10px] text-slate-500">Moderação, Aprovação e Estatísticas</div>
                    </div>
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Transparent Logo & Branding */}
          <div 
            id="brand-logo"
            onClick={() => handleNavClick('home')}
            className="flex items-center cursor-pointer group select-none py-1"
          >
            <Logo size="md" variant="dark" />
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1">
            <button
              id="nav-link-home"
              onClick={() => handleNavClick('home')}
              className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-colors ${
                activeView === 'home'
                  ? 'text-emerald-700 bg-emerald-50'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
              }`}
            >
              Início
            </button>
            <button
              id="nav-link-opportunities"
              onClick={() => handleNavClick('opportunities')}
              className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-colors ${
                activeView === 'opportunities'
                  ? 'text-emerald-700 bg-emerald-50'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
              }`}
            >
              Oportunidades
            </button>
            <button
              id="nav-link-how-it-works"
              onClick={() => handleNavClick('how_it_works')}
              className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-colors ${
                activeView === 'how_it_works'
                  ? 'text-emerald-700 bg-emerald-50'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
              }`}
            >
              Como Funciona
            </button>

            {/* Role specific quick direct link */}
            {currentUser?.role === 'candidate' && (
              <button
                id="nav-link-candidate-dash"
                onClick={() => handleNavClick('candidate_dashboard')}
                className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-colors ${
                  activeView === 'candidate_dashboard'
                    ? 'text-emerald-700 bg-emerald-50'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                }`}
              >
                Meu Painel
              </button>
            )}
            {currentUser?.role === 'organization' && (
              <button
                id="nav-link-org-dash"
                onClick={() => handleNavClick('org_dashboard')}
                className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-colors ${
                  activeView === 'org_dashboard'
                    ? 'text-emerald-700 bg-emerald-50'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                }`}
              >
                Painel da Empresa
              </button>
            )}
            {currentUser?.role === 'admin' && (
              <button
                id="nav-link-admin-dash"
                onClick={() => handleNavClick('admin_dashboard')}
                className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-colors ${
                  activeView === 'admin_dashboard'
                    ? 'text-purple-700 bg-purple-50'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                }`}
              >
                Moderação Admin
              </button>
            )}
          </nav>

          {/* Action Buttons & Profile Controls */}
          <div className="hidden lg:flex items-center gap-3">
            {/* Publish Opportunity Button (For organizations or guests wanting to recruit) */}
            <button
              id="nav-btn-publish-opportunity"
              onClick={() => {
                if (!currentUser) {
                  handleOpenAuth('register', 'organization');
                } else if (currentUser.role === 'candidate') {
                  handleNavClick('candidate_dashboard');
                } else if (currentUser.role === 'organization') {
                  handleNavClick('publish_opportunity');
                } else {
                  handleNavClick('publish_opportunity');
                }
              }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-medium text-sm shadow-sm hover:shadow-md shadow-emerald-600/20 transition-all cursor-pointer"
            >
              <PlusCircle className="w-4 h-4" />
              <span>Publicar Vaga</span>
            </button>

            {/* Notification Bell Dropdown */}
            <div className="relative">
              <button
                id="nav-btn-notifications"
                onClick={() => setIsNotificationsOpen(!isNotificationsOpen)}
                className="relative p-2.5 rounded-xl text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-colors cursor-pointer"
                title="Notificações"
              >
                <Bell className="w-5 h-5" />
                {unreadNotificationsCount > 0 && (
                  <span className="absolute top-1.5 right-1.5 w-4 h-4 rounded-full bg-rose-500 text-white font-bold text-[10px] flex items-center justify-center animate-bounce">
                    {unreadNotificationsCount}
                  </span>
                )}
              </button>

              {isNotificationsOpen && (
                <div 
                  className="absolute right-0 mt-2 w-80 sm:w-96 bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden z-50 animate-in fade-in zoom-in-95"
                  onMouseLeave={() => setIsNotificationsOpen(false)}
                >
                  <div className="p-3.5 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-sm text-slate-800">Notificações</span>
                      {unreadNotificationsCount > 0 && (
                        <span className="px-2 py-0.5 text-[11px] font-bold rounded-full bg-emerald-100 text-emerald-800">
                          {unreadNotificationsCount} novas
                        </span>
                      )}
                    </div>
                    {unreadNotificationsCount > 0 && (
                      <button
                        onClick={markAllNotificationsAsRead}
                        className="text-xs text-emerald-600 hover:text-emerald-700 font-medium"
                      >
                        Marcar todas lidas
                      </button>
                    )}
                  </div>

                  <div className="max-h-80 overflow-y-auto divide-y divide-slate-100">
                    {userNotifications.length === 0 ? (
                      <div className="p-6 text-center text-xs text-slate-400">
                        Nenhuma notificação no momento.
                      </div>
                    ) : (
                      userNotifications.map(notif => (
                        <div
                          key={notif.id}
                          onClick={() => {
                            markNotificationAsRead(notif.id);
                            if (currentUser?.role === 'candidate') setActiveView('candidate_dashboard');
                            else if (currentUser?.role === 'organization') setActiveView('org_dashboard');
                          }}
                          className={`p-3.5 hover:bg-slate-50 cursor-pointer transition-colors ${!notif.read ? 'bg-emerald-50/40' : ''}`}
                        >
                          <div className="flex items-start justify-between gap-2">
                            <h4 className="font-semibold text-xs text-slate-900">{notif.title}</h4>
                            <span className="text-[10px] text-slate-400 whitespace-nowrap">
                              {new Date(notif.date).toLocaleDateString('pt-PT')}
                            </span>
                          </div>
                          <p className="text-xs text-slate-600 mt-1 leading-relaxed">{notif.message}</p>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Auth button or Logged in User Menu */}
            {!currentUser ? (
              <div className="flex items-center gap-2">
                <button
                  id="nav-btn-login"
                  onClick={() => handleOpenAuth('login')}
                  className="px-4 py-2 rounded-xl text-sm font-semibold text-slate-700 hover:text-slate-900 hover:bg-slate-100 transition-colors"
                >
                  Entrar
                </button>
                <button
                  id="nav-btn-register"
                  onClick={() => handleOpenAuth('register', 'candidate')}
                  className="px-4 py-2 rounded-xl text-sm font-semibold text-white bg-slate-900 hover:bg-slate-800 shadow-sm transition-colors"
                >
                  Criar Conta
                </button>
              </div>
            ) : (
              <div className="relative">
                <button
                  id="nav-btn-user-menu"
                  onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                  className="flex items-center gap-2.5 p-1.5 pr-3 rounded-full hover:bg-slate-100 border border-slate-200 transition-colors cursor-pointer"
                >
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs text-white ${
                    currentUser.role === 'admin' ? 'bg-purple-600' : currentUser.role === 'organization' ? 'bg-blue-600' : 'bg-emerald-600'
                  }`}>
                    {currentUser.name.slice(0, 2).toUpperCase()}
                  </div>
                  <div className="text-left hidden xl:block">
                    <div className="text-xs font-semibold text-slate-900 truncate max-w-[120px]">
                      {currentUser.name}
                    </div>
                    <div className="text-[10px] text-slate-500 capitalize">
                      {currentUser.role === 'admin' ? 'Administrador' : currentUser.role === 'organization' ? 'Empresa' : 'Candidato'}
                    </div>
                  </div>
                  <ChevronDown className="w-3.5 h-3.5 text-slate-500" />
                </button>

                {isUserMenuOpen && (
                  <div
                    className="absolute right-0 mt-2 w-60 bg-white rounded-2xl shadow-xl border border-slate-200 py-2 z-50 animate-in fade-in zoom-in-95"
                    onMouseLeave={() => setIsUserMenuOpen(false)}
                  >
                    <div className="px-4 py-3 border-b border-slate-100">
                      <p className="text-xs font-semibold text-slate-900 truncate">{currentUser.name}</p>
                      <p className="text-[11px] text-slate-500 truncate">{currentUser.email}</p>
                      <div className="mt-1.5 inline-flex items-center gap-1 text-[10px] px-2 py-0.5 rounded-full bg-slate-100 text-slate-700 font-medium capitalize">
                        {currentUser.role === 'admin' ? 'Administrador' : currentUser.role === 'organization' ? 'Conta Organização' : 'Conta Candidato'}
                      </div>
                    </div>

                    <div className="py-1">
                      {currentUser.role === 'candidate' && (
                        <>
                          <button
                            onClick={() => { handleNavClick('candidate_dashboard'); setIsUserMenuOpen(false); }}
                            className="w-full text-left px-4 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 flex items-center gap-2"
                          >
                            <LayoutDashboard className="w-4 h-4 text-emerald-600" />
                            Minhas Candidaturas & Perfil
                          </button>
                          <button
                            onClick={() => { handleNavClick('candidate_dashboard'); setIsUserMenuOpen(false); }}
                            className="w-full text-left px-4 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 flex items-center gap-2"
                          >
                            <Bookmark className="w-4 h-4 text-amber-500" />
                            Vagas Guardadas
                          </button>
                        </>
                      )}

                      {currentUser.role === 'organization' && (
                        <>
                          <button
                            onClick={() => { handleNavClick('org_dashboard'); setIsUserMenuOpen(false); }}
                            className="w-full text-left px-4 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 flex items-center gap-2"
                          >
                            <Building2 className="w-4 h-4 text-blue-600" />
                            Painel de Recrutamento
                          </button>
                          <button
                            onClick={() => { handleNavClick('publish_opportunity'); setIsUserMenuOpen(false); }}
                            className="w-full text-left px-4 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 flex items-center gap-2"
                          >
                            <PlusCircle className="w-4 h-4 text-emerald-600" />
                            Publicar Nova Vaga
                          </button>
                        </>
                      )}

                      {currentUser.role === 'admin' && (
                        <button
                          onClick={() => { handleNavClick('admin_dashboard'); setIsUserMenuOpen(false); }}
                          className="w-full text-left px-4 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 flex items-center gap-2"
                        >
                          <ShieldCheck className="w-4 h-4 text-purple-600" />
                          Painel de Moderação & Gestão
                        </button>
                      )}

                      <button
                        onClick={() => { handleNavClick('how_it_works'); setIsUserMenuOpen(false); }}
                        className="w-full text-left px-4 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 flex items-center gap-2"
                      >
                        <HelpCircle className="w-4 h-4 text-slate-500" />
                        Centro de Ajuda
                      </button>
                    </div>

                    <div className="pt-1 border-t border-slate-100">
                      <button
                        onClick={() => { logout(); setIsUserMenuOpen(false); }}
                        className="w-full text-left px-4 py-2 text-xs font-medium text-rose-600 hover:bg-rose-50 flex items-center gap-2"
                      >
                        <LogOut className="w-4 h-4 text-rose-500" />
                        Terminar Sessão
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Mobile Menu & Notification Buttons */}
          <div className="flex items-center gap-2 lg:hidden">
            {/* Mobile notification bell */}
            <button
              onClick={() => setIsNotificationsOpen(!isNotificationsOpen)}
              className="relative p-2 rounded-lg text-slate-700 hover:bg-slate-100"
              title="Notificações"
            >
              <Bell className="w-5 h-5" />
              {unreadNotificationsCount > 0 && (
                <span className="absolute top-1 right-1 w-2.5 h-2.5 rounded-full bg-rose-500"></span>
              )}
            </button>

            {/* Mobile hamburger button */}
            <button
              id="mobile-menu-toggle"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 rounded-xl text-slate-700 hover:bg-slate-100 transition-colors"
              aria-label="Abrir menu"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {isMobileMenuOpen && (
        <div id="mobile-menu-drawer" className="lg:hidden border-t border-slate-200 bg-white px-4 pt-3 pb-6 space-y-3 animate-in slide-in-from-top-2 duration-200">
          {/* User info if logged in */}
          {currentUser ? (
            <div className="p-3 bg-slate-50 rounded-xl flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className={`w-9 h-9 rounded-full flex items-center justify-center font-bold text-xs text-white ${
                  currentUser.role === 'admin' ? 'bg-purple-600' : currentUser.role === 'organization' ? 'bg-blue-600' : 'bg-emerald-600'
                }`}>
                  {currentUser.name.slice(0, 2).toUpperCase()}
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-900">{currentUser.name}</p>
                  <p className="text-[11px] text-slate-500 capitalize">{currentUser.role === 'admin' ? 'Administrador' : currentUser.role === 'organization' ? 'Empresa' : 'Candidato'}</p>
                </div>
              </div>
              <button
                onClick={logout}
                className="text-xs text-rose-600 font-semibold px-2.5 py-1 rounded-lg bg-rose-50"
              >
                Sair
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => handleOpenAuth('login')}
                className="w-full py-2.5 rounded-xl font-semibold text-xs border border-slate-200 text-slate-800 text-center"
              >
                Entrar
              </button>
              <button
                onClick={() => handleOpenAuth('register', 'candidate')}
                className="w-full py-2.5 rounded-xl font-semibold text-xs bg-emerald-600 text-white text-center shadow-sm"
              >
                Criar Conta
              </button>
            </div>
          )}

          <div className="space-y-1">
            <button
              onClick={() => handleNavClick('home')}
              className={`w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium ${
                activeView === 'home' ? 'bg-emerald-50 text-emerald-700 font-semibold' : 'text-slate-700'
              }`}
            >
              Início
            </button>
            <button
              onClick={() => handleNavClick('opportunities')}
              className={`w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium ${
                activeView === 'opportunities' ? 'bg-emerald-50 text-emerald-700 font-semibold' : 'text-slate-700'
              }`}
            >
              Explorar Oportunidades
            </button>
            <button
              onClick={() => handleNavClick('how_it_works')}
              className={`w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium ${
                activeView === 'how_it_works' ? 'bg-emerald-50 text-emerald-700 font-semibold' : 'text-slate-700'
              }`}
            >
              Como Funciona
            </button>

            {currentUser?.role === 'candidate' && (
              <button
                onClick={() => handleNavClick('candidate_dashboard')}
                className={`w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium ${
                  activeView === 'candidate_dashboard' ? 'bg-emerald-50 text-emerald-700 font-semibold' : 'text-slate-700'
                }`}
              >
                Meu Painel & Candidaturas
              </button>
            )}

            {currentUser?.role === 'organization' && (
              <button
                onClick={() => handleNavClick('org_dashboard')}
                className={`w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium ${
                  activeView === 'org_dashboard' ? 'bg-emerald-50 text-emerald-700 font-semibold' : 'text-slate-700'
                }`}
              >
                Painel da Organização
              </button>
            )}

            {currentUser?.role === 'admin' && (
              <button
                onClick={() => handleNavClick('admin_dashboard')}
                className={`w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium ${
                  activeView === 'admin_dashboard' ? 'bg-purple-50 text-purple-700 font-semibold' : 'text-slate-700'
                }`}
              >
                Painel de Moderação Admin
              </button>
            )}
          </div>

          <button
            onClick={() => {
              if (!currentUser) handleOpenAuth('register', 'organization');
              else handleNavClick('publish_opportunity');
            }}
            className="w-full py-3 rounded-xl bg-emerald-600 text-white font-semibold text-sm flex items-center justify-center gap-2 shadow-sm"
          >
            <PlusCircle className="w-4 h-4" />
            Publicar Nova Oportunidade
          </button>
        </div>
      )}
    </header>
  );
};
