import React, { createContext, useContext, useState, useEffect, useMemo } from 'react';
import {
  User,
  Opportunity,
  Application,
  Notification,
  Report,
  FilterState,
  OpportunityCategory,
  MozambiqueProvince,
  ApplicationStatus,
  UserRole
} from '../types';
import {
  INITIAL_USERS,
  INITIAL_OPPORTUNITIES,
  INITIAL_APPLICATIONS
} from '../data/mozambiqueData';

interface AppContextType {
  currentUser: User | null;
  allUsers: User[];
  opportunities: Opportunity[];
  filteredOpportunities: Opportunity[];
  applications: Application[];
  savedOpportunityIds: string[];
  notifications: Notification[];
  reports: Report[];
  
  // Navigation / View state
  activeView: 'home' | 'opportunities' | 'how_it_works' | 'candidate_dashboard' | 'org_dashboard' | 'admin_dashboard' | 'publish_opportunity' | 'opportunity_detail';
  setActiveView: (view: 'home' | 'opportunities' | 'how_it_works' | 'candidate_dashboard' | 'org_dashboard' | 'admin_dashboard' | 'publish_opportunity' | 'opportunity_detail') => void;
  selectedOpportunity: Opportunity | null;
  setSelectedOpportunity: (opp: Opportunity | null) => void;
  
  // Modals state
  isAuthModalOpen: boolean;
  setIsAuthModalOpen: (open: boolean) => void;
  authModalTab: 'login' | 'register' | 'forgot_password';
  setAuthModalTab: (tab: 'login' | 'register' | 'forgot_password') => void;
  authDefaultRole: 'candidate' | 'organization';
  setAuthDefaultRole: (role: 'candidate' | 'organization') => void;
  
  isApplyModalOpen: boolean;
  setIsApplyModalOpen: (open: boolean) => void;
  isShareModalOpen: boolean;
  setIsShareModalOpen: (open: boolean) => void;
  isReportModalOpen: boolean;
  setIsReportModalOpen: (open: boolean) => void;
  
  // Filters
  filters: FilterState;
  setFilters: React.Dispatch<React.SetStateAction<FilterState>>;
  resetFilters: () => void;
  
  // Auth actions
  login: (emailOrPhone: string, password?: string) => { success: boolean; message: string };
  registerUser: (userData: Partial<User>) => { success: boolean; message: string };
  logout: () => void;
  switchDemoUser: (role: UserRole) => void;
  updateCurrentUserProfile: (data: Partial<User>) => void;
  
  // Opportunities actions
  createOpportunity: (data: Omit<Opportunity, 'id' | 'publishedAt' | 'viewsCount' | 'applicationsCount'>) => Opportunity;
  updateOpportunity: (id: string, data: Partial<Opportunity>) => void;
  deleteOpportunity: (id: string) => void;
  toggleFeatured: (id: string) => void;
  approveOpportunity: (id: string) => void;
  rejectOpportunity: (id: string) => void;
  closeOpportunity: (id: string) => void;
  incrementViews: (id: string) => void;
  
  // Applications actions
  submitApplication: (data: {
    opportunityId: string;
    coverNote?: string;
    cvFileName: string;
    candidateName: string;
    candidateEmail: string;
    candidatePhone: string;
    candidateProvince: MozambiqueProvince;
  }) => { success: boolean; message: string };
  updateApplicationStatus: (applicationId: string, newStatus: ApplicationStatus, notes?: string) => void;
  
  // Bookmarks
  toggleSaveOpportunity: (oppId: string) => void;
  isSaved: (oppId: string) => boolean;
  
  // Notifications
  unreadNotificationsCount: number;
  markNotificationAsRead: (id: string) => void;
  markAllNotificationsAsRead: () => void;
  
  // Reports
  submitReport: (oppId: string, reason: Report['reason'], details: string, reporterEmail: string) => void;
  resolveReport: (reportId: string) => void;
  
  // Toast notifications helper
  toastMessage: { message: string; type: 'success' | 'info' | 'error' } | null;
  setToastMessage: (val: { message: string; type: 'success' | 'info' | 'error' } | null) => void;
  showToast: (msg: string, type?: 'success' | 'info' | 'error') => void;
}

const defaultFilters: FilterState = {
  searchQuery: '',
  category: 'Todas',
  province: 'Todas',
  district: 'Todos',
  educationLevel: 'Todas',
  workType: 'Todos',
  statusFilter: 'active',
  onlyFeatured: false,
  sortBy: 'recent'
};

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Load initial states from LocalStorage or defaults
  const [currentUser, setCurrentUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('op_moz_currentUser');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { console.error(e); }
    }
    return INITIAL_USERS[0]; // Start logged in as default candidate for great first-look experience
  });

  const [allUsers, setAllUsers] = useState<User[]>(() => {
    const saved = localStorage.getItem('op_moz_users');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { console.error(e); }
    }
    return INITIAL_USERS;
  });

  const [opportunities, setOpportunities] = useState<Opportunity[]>(() => {
    const saved = localStorage.getItem('op_moz_opportunities');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { console.error(e); }
    }
    return INITIAL_OPPORTUNITIES;
  });

  const [applications, setApplications] = useState<Application[]>(() => {
    const saved = localStorage.getItem('op_moz_applications');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { console.error(e); }
    }
    return INITIAL_APPLICATIONS;
  });

  const [savedOpportunityIds, setSavedOpportunityIds] = useState<string[]>(() => {
    const saved = localStorage.getItem('op_moz_savedIds');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { console.error(e); }
    }
    return ['opp-1', 'opp-3'];
  });

  const [notifications, setNotifications] = useState<Notification[]>(() => {
    const saved = localStorage.getItem('op_moz_notifications');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { console.error(e); }
    }
    return [
      {
        id: 'notif-1',
        userId: 'user_cand_1',
        title: 'Candidatura em análise',
        message: 'A Vodacom Moçambique atualizou a sua candidatura a "Engenheiro de Redes Júnior" para: Em análise.',
        date: new Date().toISOString(),
        read: false,
        type: 'application',
        linkId: 'opp-1'
      },
      {
        id: 'notif-2',
        userId: 'user_cand_1',
        title: 'Nova Oportunidade Compatível',
        message: 'Foram abertas novas bolsas de estudo Chevening no Reino Unido para o seu perfil.',
        date: new Date(Date.now() - 86400000).toISOString(),
        read: true,
        type: 'opportunity',
        linkId: 'opp-3'
      }
    ];
  });

  const [reports, setReports] = useState<Report[]>(() => {
    const saved = localStorage.getItem('op_moz_reports');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { console.error(e); }
    }
    return [];
  });

  // Views & navigation
  const [activeView, setActiveView] = useState<'home' | 'opportunities' | 'how_it_works' | 'candidate_dashboard' | 'org_dashboard' | 'admin_dashboard' | 'publish_opportunity'>('home');
  const [selectedOpportunity, setSelectedOpportunity] = useState<Opportunity | null>(null);

  // Modals
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authModalTab, setAuthModalTab] = useState<'login' | 'register' | 'forgot_password'>('login');
  const [authDefaultRole, setAuthDefaultRole] = useState<'candidate' | 'organization'>('candidate');
  const [isApplyModalOpen, setIsApplyModalOpen] = useState(false);
  const [isShareModalOpen, setIsShareModalOpen] = useState(false);
  const [isReportModalOpen, setIsReportModalOpen] = useState(false);

  // Filters
  const [filters, setFilters] = useState<FilterState>(defaultFilters);

  // Toast
  const [toastMessage, setToastMessage] = useState<{ message: string; type: 'success' | 'info' | 'error' } | null>(null);

  const showToast = (msg: string, type: 'success' | 'info' | 'error' = 'success') => {
    setToastMessage({ message: msg, type });
    setTimeout(() => {
      setToastMessage(null);
    }, 4000);
  };

  // Memoized Filtered Opportunities
  const filteredOpportunities = useMemo(() => {
    return opportunities.filter(opp => {
      // 1. Status Filter
      if (filters.statusFilter === 'active' && opp.status !== 'active') {
        return false;
      }

      // 2. Featured only
      const onlyFeatured = filters.onlyFeatured || filters.featuredOnly;
      if (onlyFeatured && !opp.featured) {
        return false;
      }

      // 3. Category Filter
      if (filters.category && filters.category !== 'Todas' && (filters.category as string) !== 'Todas as Categorias') {
        if (opp.category !== filters.category) return false;
      }

      // 4. Province Filter
      if (filters.province && filters.province !== 'Todas' && (filters.province as string) !== 'Todas as Províncias') {
        if (
          opp.province !== filters.province &&
          opp.province !== 'Nacional (Várias Províncias)' &&
          opp.province !== 'Remoto'
        ) {
          return false;
        }
      }

      // 5. District Filter
      if (filters.district && filters.district !== 'Todos' && (filters.district as string) !== 'Todos os Distritos') {
        if (opp.district && opp.district.toLowerCase() !== (filters.district as string).toLowerCase()) {
          return false;
        }
      }

      // 6. Work Type Filter
      if (filters.workType && filters.workType !== 'Todos' && (filters.workType as string) !== 'Todos os Regimes') {
        if (opp.workType !== filters.workType) return false;
      }

      // 7. Education Level Filter
      if (filters.educationLevel && filters.educationLevel !== 'Todas' && (filters.educationLevel as string) !== 'Todas as Escolaridades') {
        if (opp.educationLevel !== filters.educationLevel) return false;
      }

      // 8. Search Query
      const q = (filters.searchQuery || filters.query || '').trim().toLowerCase();
      if (q) {
        const matchTitle = opp.title.toLowerCase().includes(q);
        const matchOrg = opp.organizationName.toLowerCase().includes(q);
        const matchDesc = opp.description.toLowerCase().includes(q);
        const matchCat = opp.category.toLowerCase().includes(q);
        const matchProv = opp.province.toLowerCase().includes(q);
        const matchDist = opp.district?.toLowerCase().includes(q);
        const matchTags = opp.tags?.some(t => t.toLowerCase().includes(q));
        const matchReq = opp.requirements?.some(r => r.toLowerCase().includes(q));

        if (!matchTitle && !matchOrg && !matchDesc && !matchCat && !matchProv && !matchDist && !matchTags && !matchReq) {
          return false;
        }
      }

      return true;
    });
  }, [opportunities, filters]);

  // Sync to LocalStorage
  useEffect(() => {
    if (currentUser) {
      localStorage.setItem('op_moz_currentUser', JSON.stringify(currentUser));
    } else {
      localStorage.removeItem('op_moz_currentUser');
    }
  }, [currentUser]);

  useEffect(() => {
    localStorage.setItem('op_moz_users', JSON.stringify(allUsers));
  }, [allUsers]);

  useEffect(() => {
    localStorage.setItem('op_moz_opportunities', JSON.stringify(opportunities));
  }, [opportunities]);

  useEffect(() => {
    localStorage.setItem('op_moz_applications', JSON.stringify(applications));
  }, [applications]);

  useEffect(() => {
    localStorage.setItem('op_moz_savedIds', JSON.stringify(savedOpportunityIds));
  }, [savedOpportunityIds]);

  useEffect(() => {
    localStorage.setItem('op_moz_notifications', JSON.stringify(notifications));
  }, [notifications]);

  useEffect(() => {
    localStorage.setItem('op_moz_reports', JSON.stringify(reports));
  }, [reports]);

  // Auth Methods
  const login = (emailOrPhone: string): { success: boolean; message: string } => {
    const cleanSearch = emailOrPhone.trim().toLowerCase();
    const user = allUsers.find(
      u => u.email.toLowerCase() === cleanSearch || u.phone.replace(/\s+/g, '') === cleanSearch.replace(/\s+/g, '')
    );

    if (user) {
      setCurrentUser(user);
      setIsAuthModalOpen(false);
      showToast(`Bem-vindo(a) de volta, ${user.name}!`, 'success');
      return { success: true, message: 'Autenticado com sucesso' };
    }

    // If not found in existing users, try logging in with demo or auto-create friendly profile
    const newUser: User = {
      id: `user_${Date.now()}`,
      role: 'candidate',
      name: emailOrPhone.split('@')[0] || 'Utilizador',
      email: emailOrPhone.includes('@') ? emailOrPhone : `${emailOrPhone}@utilizador.mz`,
      phone: emailOrPhone.includes('@') ? '+258 84 000 0000' : emailOrPhone,
      province: 'Maputo Cidade',
      district: 'KaMpfumo',
      createdAt: new Date().toISOString()
    };

    setAllUsers(prev => [...prev, newUser]);
    setCurrentUser(newUser);
    setIsAuthModalOpen(false);
    showToast(`Bem-vindo(a), ${newUser.name}!`, 'success');
    return { success: true, message: 'Conta criada e autenticado com sucesso' };
  };

  const registerUser = (userData: Partial<User>): { success: boolean; message: string } => {
    const newId = `user_${Date.now()}`;
    const newUser: User = {
      id: newId,
      role: userData.role || 'candidate',
      name: userData.name || (userData.role === 'organization' ? userData.orgName || 'Nova Organização' : 'Novo Candidato'),
      email: userData.email || '',
      phone: userData.phone || '',
      province: userData.province || 'Maputo Cidade',
      district: userData.district || 'KaMpfumo',
      createdAt: new Date().toISOString(),
      education: userData.education,
      interests: userData.interests || [],
      skills: userData.skills || [],
      experienceYears: userData.experienceYears || 0,
      bio: userData.bio || '',
      cvFileName: userData.cvFileName,
      orgName: userData.orgName,
      orgType: userData.orgType,
      orgDescription: userData.orgDescription,
      orgWebsite: userData.orgWebsite,
      orgAddress: userData.orgAddress,
      isVerified: userData.role === 'organization' ? false : undefined,
      nuit: userData.nuit
    };

    setAllUsers(prev => [...prev, newUser]);
    setCurrentUser(newUser);
    setIsAuthModalOpen(false);
    showToast(`Conta criada com sucesso! Bem-vindo(a), ${newUser.name}.`, 'success');

    // Create welcome notification
    const welcomeNotif: Notification = {
      id: `notif_${Date.now()}`,
      userId: newId,
      title: 'Bem-vindo ao Oportunidades Moçambique!',
      message: newUser.role === 'candidate'
        ? 'Complete o seu perfil profissional e adicione o seu CV para aumentar as suas chances.'
        : 'O seu perfil de organização foi registado. Já pode publicar vagas e programas.',
      date: new Date().toISOString(),
      read: false,
      type: 'system'
    };
    setNotifications(prev => [welcomeNotif, ...prev]);

    return { success: true, message: 'Conta registada com sucesso!' };
  };

  const logout = () => {
    setCurrentUser(null);
    setActiveView('home');
    showToast('Sessão terminada com segurança.', 'info');
  };

  const switchDemoUser = (role: UserRole) => {
    const target = allUsers.find(u => u.role === role) || INITIAL_USERS.find(u => u.role === role);
    if (target) {
      setCurrentUser(target);
      if (role === 'candidate') setActiveView('candidate_dashboard');
      else if (role === 'organization') setActiveView('org_dashboard');
      else if (role === 'admin') setActiveView('admin_dashboard');
      showToast(`Modo alterado para perfil: ${target.name} (${role})`, 'info');
    }
  };

  const updateCurrentUserProfile = (data: Partial<User>) => {
    if (!currentUser) return;
    const updated = { ...currentUser, ...data };
    setCurrentUser(updated);
    setAllUsers(prev => prev.map(u => u.id === currentUser.id ? updated : u));
    showToast('Perfil atualizado com sucesso!', 'success');
  };

  // Opportunity Actions
  const createOpportunity = (data: Omit<Opportunity, 'id' | 'publishedAt' | 'viewsCount' | 'applicationsCount'>): Opportunity => {
    const newOpp: Opportunity = {
      ...data,
      id: `opp-${Date.now()}`,
      publishedAt: new Date().toISOString().split('T')[0],
      viewsCount: 1,
      applicationsCount: 0,
      status: currentUser?.role === 'admin' ? 'active' : 'active' // Auto active or pending
    };

    setOpportunities(prev => [newOpp, ...prev]);
    showToast('Oportunidade publicada com sucesso!', 'success');
    return newOpp;
  };

  const updateOpportunity = (id: string, data: Partial<Opportunity>) => {
    setOpportunities(prev => prev.map(opp => opp.id === id ? { ...opp, ...data } : opp));
    showToast('Oportunidade atualizada com sucesso!', 'success');
  };

  const deleteOpportunity = (id: string) => {
    setOpportunities(prev => prev.filter(opp => opp.id !== id));
    showToast('Oportunidade eliminada.', 'info');
  };

  const toggleFeatured = (id: string) => {
    setOpportunities(prev => prev.map(opp => {
      if (opp.id === id) {
        const nextState = !opp.featured;
        showToast(nextState ? 'Vaga destacada na página inicial!' : 'Destaque removido.', 'info');
        return { ...opp, featured: nextState };
      }
      return opp;
    }));
  };

  const approveOpportunity = (id: string) => {
    setOpportunities(prev => prev.map(opp => opp.id === id ? { ...opp, status: 'active' } : opp));
    showToast('Oportunidade aprovada com sucesso!', 'success');
  };

  const rejectOpportunity = (id: string) => {
    setOpportunities(prev => prev.map(opp => opp.id === id ? { ...opp, status: 'rejected' } : opp));
    showToast('Oportunidade rejeitada.', 'info');
  };

  const closeOpportunity = (id: string) => {
    setOpportunities(prev => prev.map(opp => opp.id === id ? { ...opp, status: 'closed' } : opp));
    showToast('Vaga encerrada para novas candidaturas.', 'info');
  };

  const incrementViews = (id: string) => {
    setOpportunities(prev => prev.map(opp => opp.id === id ? { ...opp, viewsCount: opp.viewsCount + 1 } : opp));
  };

  // Applications
  const submitApplication = (data: {
    opportunityId: string;
    coverNote?: string;
    cvFileName: string;
    candidateName: string;
    candidateEmail: string;
    candidatePhone: string;
    candidateProvince: MozambiqueProvince;
  }): { success: boolean; message: string } => {
    const opp = opportunities.find(o => o.id === data.opportunityId);
    if (!opp) return { success: false, message: 'Oportunidade não encontrada' };

    // Check if already applied
    const already = applications.some(
      a => a.opportunityId === data.opportunityId && (a.candidateId === currentUser?.id || a.candidateEmail === data.candidateEmail)
    );
    if (already) {
      return { success: false, message: 'Já submeteu uma candidatura a esta oportunidade.' };
    }

    const newApp: Application = {
      id: `app-${Date.now()}`,
      opportunityId: opp.id,
      opportunityTitle: opp.title,
      organizationId: opp.organizationId,
      organizationName: opp.organizationName,
      candidateId: currentUser?.id || `cand_${Date.now()}`,
      candidateName: data.candidateName,
      candidateEmail: data.candidateEmail,
      candidatePhone: data.candidatePhone,
      candidateProvince: data.candidateProvince,
      candidateEducation: currentUser?.education || 'Licenciatura / Bacharelato',
      coverNote: data.coverNote,
      cvFileName: data.cvFileName || 'Curriculum_Vitae.pdf',
      appliedAt: new Date().toISOString(),
      status: 'Enviada'
    };

    setApplications(prev => [newApp, ...prev]);

    // Increment count on opportunity
    setOpportunities(prev => prev.map(o => o.id === opp.id ? { ...o, applicationsCount: o.applicationsCount + 1 } : o));

    // Send notification to candidate
    if (currentUser) {
      const notifCandidate: Notification = {
        id: `notif_${Date.now()}_1`,
        userId: currentUser.id,
        title: 'Candidatura Submetida!',
        message: `A sua candidatura para "${opp.title}" na ${opp.organizationName} foi enviada com sucesso.`,
        date: new Date().toISOString(),
        read: false,
        type: 'application',
        linkId: opp.id
      };
      setNotifications(prev => [notifCandidate, ...prev]);
    }

    // Send notification to organization user if exists
    const orgUser = allUsers.find(u => u.id === opp.organizationId || u.orgName === opp.organizationName);
    if (orgUser) {
      const notifOrg: Notification = {
        id: `notif_${Date.now()}_2`,
        userId: orgUser.id,
        title: 'Nova Candidatura Recebida',
        message: `${data.candidateName} candidatou-se à vaga "${opp.title}".`,
        date: new Date().toISOString(),
        read: false,
        type: 'application',
        linkId: opp.id
      };
      setNotifications(prev => [notifOrg, ...prev]);
    }

    setIsApplyModalOpen(false);
    showToast('Candidatura submetida com sucesso! Boa sorte!', 'success');
    return { success: true, message: 'Candidatura enviada!' };
  };

  const updateApplicationStatus = (applicationId: string, newStatus: ApplicationStatus, notes?: string) => {
    let updatedApp: Application | undefined;
    setApplications(prev => prev.map(app => {
      if (app.id === applicationId) {
        updatedApp = {
          ...app,
          status: newStatus,
          statusNotes: notes || app.statusNotes,
          statusUpdatedAt: new Date().toISOString()
        };
        return updatedApp;
      }
      return app;
    }));

    if (updatedApp) {
      // Notify candidate
      const notif: Notification = {
        id: `notif_${Date.now()}`,
        userId: updatedApp.candidateId,
        title: `Estado da Candidatura: ${newStatus}`,
        message: `A sua candidatura para "${updatedApp.opportunityTitle}" na ${updatedApp.organizationName} foi atualizada para "${newStatus}".${notes ? ` Nota: ${notes}` : ''}`,
        date: new Date().toISOString(),
        read: false,
        type: 'application',
        linkId: updatedApp.opportunityId
      };
      setNotifications(prev => [notif, ...prev]);
    }

    showToast(`Estado da candidatura atualizado para: ${newStatus}`, 'success');
  };

  // Bookmarks
  const toggleSaveOpportunity = (oppId: string) => {
    setSavedOpportunityIds(prev => {
      if (prev.includes(oppId)) {
        showToast('Oportunidade removida dos favoritos.', 'info');
        return prev.filter(id => id !== oppId);
      } else {
        showToast('Oportunidade guardada nos seus favoritos!', 'success');
        return [...prev, oppId];
      }
    });
  };

  const isSaved = (oppId: string) => savedOpportunityIds.includes(oppId);

  // Notifications
  const unreadNotificationsCount = notifications.filter(n => (!currentUser || n.userId === currentUser.id) && !n.read).length;

  const markNotificationAsRead = (id: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  };

  const markAllNotificationsAsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
    showToast('Todas as notificações foram marcadas como lidas.', 'info');
  };

  // Reports
  const submitReport = (oppId: string, reason: Report['reason'], details: string, reporterEmail: string) => {
    const opp = opportunities.find(o => o.id === oppId);
    const newReport: Report = {
      id: `rep-${Date.now()}`,
      opportunityId: oppId,
      opportunityTitle: opp ? opp.title : 'Oportunidade',
      reporterEmail,
      reason,
      details,
      status: 'pending',
      createdAt: new Date().toISOString()
    };
    setReports(prev => [newReport, ...prev]);
    setIsReportModalOpen(false);
    showToast('Denúncia enviada à equipa de moderação. Obrigado por proteger a comunidade.', 'success');
  };

  const resolveReport = (reportId: string) => {
    setReports(prev => prev.map(r => r.id === reportId ? { ...r, status: 'resolved' } : r));
    showToast('Denúncia marcada como resolvida.', 'info');
  };

  const resetFilters = () => {
    setFilters(defaultFilters);
  };

  return (
    <AppContext.Provider
      value={{
        currentUser,
        allUsers,
        opportunities,
        filteredOpportunities,
        applications,
        savedOpportunityIds,
        notifications,
        reports,
        activeView,
        setActiveView,
        selectedOpportunity,
        setSelectedOpportunity,
        isAuthModalOpen,
        setIsAuthModalOpen,
        authModalTab,
        setAuthModalTab,
        authDefaultRole,
        setAuthDefaultRole,
        isApplyModalOpen,
        setIsApplyModalOpen,
        isShareModalOpen,
        setIsShareModalOpen,
        isReportModalOpen,
        setIsReportModalOpen,
        filters,
        setFilters,
        resetFilters,
        login,
        registerUser,
        logout,
        switchDemoUser,
        updateCurrentUserProfile,
        createOpportunity,
        updateOpportunity,
        deleteOpportunity,
        toggleFeatured,
        approveOpportunity,
        rejectOpportunity,
        closeOpportunity,
        incrementViews,
        submitApplication,
        updateApplicationStatus,
        toggleSaveOpportunity,
        isSaved,
        unreadNotificationsCount,
        markNotificationAsRead,
        markAllNotificationsAsRead,
        submitReport,
        resolveReport,
        toastMessage,
        setToastMessage,
        showToast
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
