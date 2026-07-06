import { useState } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';
import { Toaster } from 'sonner';
import Login from './pages/Login';
import Sidebar from './components/Sidebar';
import TopBar from './components/TopBar';

// Admin pages
import AdminDashboard from './pages/admin/AdminDashboard';
import AddPatient from './pages/admin/AddPatient';
import AddTherapist from './pages/admin/AddTherapist';
import UsersPage from './pages/admin/UsersPage';

// Therapist pages
import TherapistDashboard from './pages/therapist/TherapistDashboard';
import TherapistPatients from './pages/therapist/TherapistPatients';
import TherapistSessions from './pages/therapist/TherapistSessions';

// Patient pages
import PatientDashboard from './pages/patient/PatientDashboard';
import PatientProgress from './pages/patient/PatientProgress';

const pageTitles = {
  dashboard: 'Dashboard',
  users: 'User Management',
  'add-patient': 'Add Patient',
  'add-therapist': 'Add Therapist',
  patients: 'My Patients',
  sessions: 'Sessions',
  progress: 'My Progress',
};

function AppContent() {
  const { user } = useAuth();
  const [activePage, setActivePage] = useState('dashboard');

  if (!user) return <Login />;

  const renderPage = () => {
    if (user.role === 'admin') {
      switch (activePage) {
        case 'dashboard': return <AdminDashboard />;
        case 'users': return <UsersPage />;
        case 'add-patient': return <AddPatient />;
        case 'add-therapist': return <AddTherapist />;
        default: return <AdminDashboard />;
      }
    }
    if (user.role === 'therapist') {
      switch (activePage) {
        case 'dashboard': return <TherapistDashboard />;
        case 'patients': return <TherapistPatients />;
        case 'sessions': return <TherapistSessions />;
        default: return <TherapistDashboard />;
      }
    }
    if (user.role === 'patient') {
      switch (activePage) {
        case 'dashboard': return <PatientDashboard />;
        case 'progress': return <PatientProgress />;
        default: return <PatientDashboard />;
      }
    }
    return null;
  };

  return (
    <div className="flex h-screen bg-gray-50 dark:bg-gray-900 overflow-hidden">
      <Sidebar activePage={activePage} onNavigate={setActivePage} />
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <TopBar title={pageTitles[activePage] || 'Dashboard'} />
        <main className="flex-1 overflow-y-auto">
          {renderPage()}
        </main>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <AppContent />
        <Toaster position="top-right" richColors closeButton />
      </AuthProvider>
    </ThemeProvider>
  );
}
