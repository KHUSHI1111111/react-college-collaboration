import React, { useEffect, useState } from 'react';
import { Sidebar } from './Sidebar';
import { Header } from './Header';
import { cn } from '../../lib/utils';
interface AppShellProps {
  children: React.ReactNode;
  userRole: 'student' | 'faculty' | 'admin';
  onLogout: () => void;
  activeTab: string;
  setActiveTab: (tab: string) => void;
}
export function AppShell({
  children,
  userRole,
  onLogout,
  activeTab,
  setActiveTab
}: AppShellProps) {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [isMobile, setIsMobile] = useState(false);
  // Handle responsive sidebar
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 1024) {
        setSidebarOpen(false);
        setIsMobile(true);
      } else {
        setSidebarOpen(true);
        setIsMobile(false);
      }
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);
  const toggleSidebar = () => setSidebarOpen(!sidebarOpen);
  const getTitle = () => {
    switch (activeTab) {
      case 'dashboard':
        return 'Dashboard';
      case 'chat':
        return 'Messages';
      case 'classes':
        return 'My Classes';
      case 'schedule':
        return 'Schedule';
      case 'users':
        return 'User Management';
      case 'settings':
        return 'Settings';
      default:
        return 'CampusConnect';
    }
  };
  return (
    <div className="min-h-screen bg-slate-50 flex">
      <Sidebar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        userRole={userRole}
        onLogout={onLogout}
        isOpen={sidebarOpen} />


      <div
        className={cn(
          'flex-1 flex flex-col transition-all duration-300 min-h-screen',
          sidebarOpen ? 'lg:ml-[280px]' : 'lg:ml-[80px]'
        )}>

        <Header toggleSidebar={toggleSidebar} title={getTitle()} />
        <main className="flex-1 p-4 md:p-6 overflow-x-hidden">{children}</main>
      </div>

      {/* Mobile Overlay */}
      {isMobile && sidebarOpen &&
      <div
        className="fixed inset-0 bg-black/20 z-20 backdrop-blur-sm"
        onClick={() => setSidebarOpen(false)} />

      }
    </div>);

}