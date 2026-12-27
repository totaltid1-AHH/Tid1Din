import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { 
  LogOut, 
  Users, 
  Settings, 
  Calendar as CalendarIcon, 
  LayoutDashboard,
  BookOpen, 
  Building2, 
  MessageSquare,
  Clock
} from 'lucide-react';

interface SidebarProps {
  currentTab: string;
  setCurrentTab: (tab: string) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ currentTab, setCurrentTab }) => {
  const { 
    currentUser, 
    activeCompany, 
    logout
  } = useAuth();

  if (!currentUser) return null;

  const handleNavClick = (tab: string) => {
    setCurrentTab(tab);
  };

  const isSuperAdmin = currentUser.role === 'superadmin';
  const isStaffOrAdmin = currentUser.role === 'hovedadmin' || currentUser.role === 'admin';

  // Menyvalg tilpasset brukerens rolle
  const navItems = isSuperAdmin
    ? [
        { id: 'companies', label: 'Bedrifter', icon: Building2 },
        { id: 'sms_admin', label: 'SMS & API', icon: MessageSquare }
      ]
    : currentUser.role === 'client'
    ? [
        { id: 'dashboard', label: 'Oversikt', icon: LayoutDashboard },
        { id: 'calendar', label: 'Kalender', icon: CalendarIcon },
        { id: 'booking', label: 'Bestill time', icon: Clock }
      ]
    : [
        { id: 'dashboard', label: 'Oversikt', icon: LayoutDashboard },
        ...(isStaffOrAdmin ? [{ id: 'journal', label: 'Journal', icon: BookOpen }] : []),
        { id: 'calendar', label: 'Kalender', icon: CalendarIcon },
        ...(isStaffOrAdmin ? [{ id: 'clients', label: 'Klienter', icon: Users }] : []),
        ...(isStaffOrAdmin ? [{ id: 'admin_settings', label: 'Klinikk', icon: Settings }] : [])
      ];

  const getRoleLabel = () => {
    switch (currentUser.role) {
      case 'superadmin': return 'Superadmin';
      case 'hovedadmin': return 'Hovedadmin';
      case 'admin': return 'Behandler';
      case 'client': return `Klient #${currentUser.customerNumber || 1000}`;
      default: return '';
    }
  };

  const getSubTitle = () => {
    if (isSuperAdmin) return 'Systemadministrasjon';
    return activeCompany?.treatmentPlace || activeCompany?.name || 'Klinikk';
  };

  return (
    <>
      {/* MOBIL/NETTBRETT TOPPLINJE (Uten hamburgermeny - all navigasjon er i bunnmenyen) */}
      <header className="lg:hidden sticky top-0 z-40 bg-[#0f172a] border-b border-slate-800/80 px-4 py-2.5 flex items-center justify-between text-white flex-shrink-0">
        <div 
          className="flex items-center gap-2.5 cursor-pointer"
          onClick={() => setCurrentTab(isSuperAdmin ? 'companies' : 'dashboard')}
        >
          <div className="w-7 h-7 rounded-lg bg-sky-600 flex items-center justify-center font-bold text-xs text-white shadow-xs">
            T1
          </div>
          <div>
            <span className="text-sm font-bold tracking-tight text-white leading-tight block">Tid1Din</span>
            <span className="text-[10px] text-slate-400 block -mt-0.5">{getSubTitle()}</span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <div className="text-right">
            <p className="text-xs font-semibold text-white leading-tight truncate max-w-[130px]">{currentUser.displayName}</p>
            <p className="text-[10px] text-slate-400 leading-tight">{getRoleLabel()}</p>
          </div>
          <button
            onClick={() => logout()}
            className="p-1.5 text-white hover:text-slate-200 hover:bg-white/10 rounded-lg transition-colors ml-1 cursor-pointer"
            title="Logg ut"
            aria-label="Logg ut"
          >
            <LogOut className="w-5 h-5 text-white" />
          </button>
        </div>
      </header>

      {/* DESKTOP SIDEBAR */}
      <aside className="hidden lg:flex lg:fixed lg:inset-y-0 lg:left-0 lg:w-64 bg-[#0f172a] border-r border-slate-800/70 flex-col justify-between z-40 text-white">
        <div>
          {/* Logo / Header */}
          <div 
            className="p-5 border-b border-slate-800/70 cursor-pointer flex items-center gap-3"
            onClick={() => handleNavClick(isSuperAdmin ? 'companies' : 'dashboard')}
          >
            <div className="w-8 h-8 rounded-xl bg-sky-600 flex items-center justify-center text-white font-bold text-sm shadow-xs flex-shrink-0">
              T1
            </div>
            <div className="min-w-0">
              <span className="text-base font-bold tracking-tight text-white leading-tight block truncate">Tid1Din</span>
              <span className="text-[11px] text-slate-400 leading-tight block truncate">{getSubTitle()}</span>
            </div>
          </div>

          {/* Menyliste */}
          <nav className="p-3 space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = currentTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-medium transition-all ${
                    isActive
                      ? 'bg-sky-600 text-white font-semibold shadow-xs'
                      : 'text-slate-300 hover:text-white hover:bg-white/5'
                  }`}
                >
                  <Icon className="w-4 h-4 flex-shrink-0" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        {/* Bruker & logg ut */}
        <div className="p-3.5 border-t border-slate-800/70 flex items-center justify-between bg-slate-950/30">
          <div className="min-w-0 pr-2">
            <p className="text-xs font-semibold text-white truncate">{currentUser.displayName}</p>
            <p className="text-[10px] text-slate-400 truncate">{getRoleLabel()}</p>
          </div>
          <button
            onClick={() => logout()}
            className="p-1.5 text-white hover:text-slate-200 hover:bg-white/10 rounded-lg transition-colors cursor-pointer flex-shrink-0"
            title="Logg ut"
            aria-label="Logg ut"
          >
            <LogOut className="w-4 h-4 text-white" />
          </button>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
