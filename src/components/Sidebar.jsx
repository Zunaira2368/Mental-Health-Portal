import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import {
  Brain, LayoutDashboard, Users, UserPlus, UserCheck,
  LogOut, Sun, Moon, Menu, X, ClipboardList, ChevronRight
} from 'lucide-react';
import { toast } from 'sonner';

export default function Sidebar({ activePage, onNavigate }) {
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const adminNav = [
    { key: 'dashboard', label: 'Dashboard', icon: <LayoutDashboard className="w-5 h-5" /> },
    { key: 'users', label: 'Users', icon: <Users className="w-5 h-5" /> },
    { key: 'add-patient', label: 'Add Patient', icon: <UserPlus className="w-5 h-5" /> },
    { key: 'add-therapist', label: 'Add Therapist', icon: <UserCheck className="w-5 h-5" /> },
  ];

  const therapistNav = [
    { key: 'dashboard', label: 'Dashboard', icon: <LayoutDashboard className="w-5 h-5" /> },
    { key: 'patients', label: 'My Patients', icon: <Users className="w-5 h-5" /> },
    { key: 'sessions', label: 'Sessions', icon: <ClipboardList className="w-5 h-5" /> },
  ];

  const patientNav = [
    { key: 'dashboard', label: 'Dashboard', icon: <LayoutDashboard className="w-5 h-5" /> },
    { key: 'progress', label: 'My Progress', icon: <ClipboardList className="w-5 h-5" /> },
  ];

  const navItems = user?.role === 'admin' ? adminNav : user?.role === 'therapist' ? therapistNav : patientNav;

  const handleLogout = () => {
    logout();
    toast.success('Logged out successfully');
  };

  const roleBadge = user?.role === 'admin' ? 'Center Admin' : user?.role === 'therapist' ? 'Therapist' : 'Patient';

  const SidebarContent = () => (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className={`flex items-center gap-3 px-4 py-5 border-b border-teal-700/50 ${collapsed ? 'justify-center' : ''}`}>
        <div className="w-9 h-9 bg-white/20 rounded-xl flex items-center justify-center shrink-0">
          <Brain className="w-5 h-5 text-white" />
        </div>
        {!collapsed && (
          <div>
            <div className="text-white font-bold text-lg leading-none">MindCare</div>
            <div className="text-teal-200 text-xs mt-0.5">Health Portal</div>
          </div>
        )}
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-4 space-y-1">
        {navItems.map(item => (
          <button
            key={item.key}
            onClick={() => { onNavigate(item.key); setMobileOpen(false); }}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all group ${
              activePage === item.key
                ? 'bg-white text-teal-700 shadow-md font-semibold'
                : 'text-teal-100 hover:bg-white/10 hover:text-white'
            } ${collapsed ? 'justify-center' : ''}`}
          >
            {item.icon}
            {!collapsed && <span className="text-sm">{item.label}</span>}
            {!collapsed && activePage === item.key && (
              <ChevronRight className="w-4 h-4 ml-auto" />
            )}
          </button>
        ))}
      </nav>

      {/* Bottom */}
      <div className="px-3 py-4 border-t border-teal-700/50 space-y-2">
        <button
          onClick={toggleTheme}
          className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-teal-100 hover:bg-white/10 hover:text-white transition-all ${collapsed ? 'justify-center' : ''}`}
        >
          {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
          {!collapsed && <span className="text-sm">{theme === 'dark' ? 'Light Mode' : 'Dark Mode'}</span>}
        </button>
        <button
          onClick={handleLogout}
          className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-red-300 hover:bg-red-500/20 hover:text-red-200 transition-all ${collapsed ? 'justify-center' : ''}`}
        >
          <LogOut className="w-5 h-5" />
          {!collapsed && <span className="text-sm">Logout</span>}
        </button>
      </div>

      {/* User info */}
      {!collapsed && (
        <div className="px-4 py-4 border-t border-teal-700/50">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-white/20 flex items-center justify-center text-white font-bold text-sm shrink-0">
              {user?.name?.charAt(0).toUpperCase()}
            </div>
            <div className="min-w-0">
              <div className="text-white text-sm font-medium truncate">{user?.name}</div>
              <div className="text-teal-300 text-xs truncate">{user?.email}</div>
              <div className="text-teal-400 text-xs">{roleBadge}</div>
            </div>
          </div>
        </div>
      )}
    </div>
  );

  return (
    <>
      {/* Mobile toggle */}
      <button
        onClick={() => setMobileOpen(true)}
        className="lg:hidden fixed top-4 left-4 z-50 p-2 bg-teal-600 text-white rounded-xl shadow-lg"
      >
        <Menu className="w-5 h-5" />
      </button>

      {/* Mobile overlay */}
      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 z-40 flex">
          <div className="absolute inset-0 bg-black/50" onClick={() => setMobileOpen(false)} />
          <div className="relative w-64 bg-gradient-to-b from-teal-700 to-teal-900 h-full shadow-2xl">
            <button
              onClick={() => setMobileOpen(false)}
              className="absolute top-4 right-4 text-white"
            >
              <X className="w-5 h-5" />
            </button>
            <SidebarContent />
          </div>
        </div>
      )}

      {/* Desktop sidebar */}
      <div className={`hidden lg:flex flex-col h-screen bg-gradient-to-b from-teal-700 to-teal-900 transition-all duration-300 ${collapsed ? 'w-16' : 'w-64'} shrink-0`}>
        <button
          onClick={() => setCollapsed(c => !c)}
          className="absolute top-5 -right-3 w-6 h-6 bg-teal-600 rounded-full border-2 border-teal-500 flex items-center justify-center text-white shadow-md z-10 hover:bg-teal-500 transition-colors"
          style={{ left: collapsed ? '52px' : '252px' }}
        >
          {collapsed ? <ChevronRight className="w-3 h-3" /> : <X className="w-3 h-3" />}
        </button>
        <SidebarContent />
      </div>
    </>
  );
}
