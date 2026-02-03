import React, { useState } from 'react';
import { AppShell } from './components/layout/AppShell';
import { LoginPage } from './pages/auth/LoginPage';
import { RegisterPage } from './pages/auth/RegisterPage';
import { ToastContainer } from './components/ui/ToastContainer';
import { useToast } from './hooks/useToast';
import { EmptyState } from './components/ui/EmptyState';
import { Construction } from 'lucide-react';
// Student Pages
import { StudentDashboard } from './pages/StudentDashboard';
import { StudentClasses } from './pages/student/StudentClasses';
import { StudentSchedule } from './pages/student/StudentSchedule';
// Faculty Pages
import { FacultyDashboard } from './pages/faculty/FacultyDashboard';
import { FacultyClasses } from './pages/faculty/FacultyClasses';
import { ClassDetail } from './pages/faculty/ClassDetail';
// Admin Pages
import { AdminDashboard } from './pages/admin/AdminDashboard';
import { UserManagement } from './pages/admin/UserManagement';
import { ChatModeration } from './pages/admin/ChatModeration';
// Shared Pages
import { ChatPage } from './pages/ChatPage';
type View =
'dashboard' |
'chat' |
'classes' |
'schedule' |
'users' |
'moderation' |
'settings' |
'class-detail';
export function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isRegistering, setIsRegistering] = useState(false);
  const [userRole, setUserRole] = useState<'student' | 'faculty' | 'admin'>(
    'student'
  );
  const [activeTab, setActiveTab] = useState<View>('dashboard');
  const { toasts, addToast, removeToast } = useToast();
  const handleLogin = (role: 'student' | 'faculty' | 'admin') => {
    setUserRole(role);
    setIsAuthenticated(true);
    setActiveTab('dashboard');
    addToast(`Welcome back! Logged in as ${role}`, 'success');
  };
  const handleRegister = (role: 'student' | 'faculty' | 'admin') => {
    setUserRole(role);
    setIsAuthenticated(true);
    setIsRegistering(false);
    setActiveTab('dashboard');
    addToast('Account created successfully!', 'success');
  };
  const handleLogout = () => {
    setIsAuthenticated(false);
    setActiveTab('dashboard');
    addToast('Successfully logged out', 'info');
  };
  if (!isAuthenticated) {
    return (
      <>
        {isRegistering ?
        <RegisterPage
          onRegister={handleRegister}
          onLoginClick={() => setIsRegistering(false)} /> :


        <LoginPage onLogin={handleLogin} />
        }
        <div className="fixed bottom-4 right-4 z-50">
          {!isRegistering &&
          <button
            onClick={() => setIsRegistering(true)}
            className="text-sm text-slate-500 hover:text-primary-600 underline">

              Need an account? Register
            </button>
          }
        </div>
        <ToastContainer toasts={toasts} removeToast={removeToast} />
      </>);

  }
  const renderContent = () => {
    // Shared Views
    if (activeTab === 'chat') return <ChatPage />;
    if (activeTab === 'settings')
    return (
      <div className="h-full flex items-center justify-center bg-white rounded-3xl shadow-sm border border-slate-100">
          <EmptyState
          icon={Construction}
          title="Settings Under Construction"
          description="We're still building the settings panel. Check back soon!"
          actionLabel="Go to Dashboard"
          onAction={() => setActiveTab('dashboard')} />

        </div>);

    // Role-Based Views
    switch (userRole) {
      case 'student':
        switch (activeTab) {
          case 'dashboard':
            return <StudentDashboard />;
          case 'classes':
            return <StudentClasses />;
          case 'schedule':
            return <StudentSchedule />;
          default:
            return <StudentDashboard />;
        }
      case 'faculty':
        switch (activeTab) {
          case 'dashboard':
            return <FacultyDashboard />;
          case 'classes':
            return <FacultyClasses />;
          case 'class-detail':
            return <ClassDetail />;
          // Hidden route, accessible via navigation
          case 'schedule':
            return <StudentSchedule />;
          // Reusing schedule component
          default:
            return <FacultyDashboard />;
        }
      case 'admin':
        switch (activeTab) {
          case 'dashboard':
            return <AdminDashboard />;
          case 'users':
            return <UserManagement />;
          case 'moderation':
            return <ChatModeration />;
          // New tab for admin
          default:
            return <AdminDashboard />;
        }
    }
  };
  return (
    <>
      <AppShell
        userRole={userRole}
        onLogout={handleLogout}
        activeTab={activeTab}
        setActiveTab={(tab) => setActiveTab(tab as View)}>

        {renderContent()}
      </AppShell>
      <ToastContainer toasts={toasts} removeToast={removeToast} />
    </>);

}