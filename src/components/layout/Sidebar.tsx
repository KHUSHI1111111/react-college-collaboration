import React from 'react';
import { motion } from 'framer-motion';
import {
  LayoutDashboard,
  MessageSquare,
  Users,
  BookOpen,
  Calendar,
  Settings,
  LogOut,
  GraduationCap,
  Shield,
  AlertTriangle } from
'lucide-react';
import { Avatar } from '../ui/Avatar';
import { cn } from '../../lib/utils';
interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  userRole: 'student' | 'faculty' | 'admin';
  onLogout: () => void;
  isOpen: boolean;
}
export function Sidebar({
  activeTab,
  setActiveTab,
  userRole,
  onLogout,
  isOpen
}: SidebarProps) {
  const menuItems = [
  {
    id: 'dashboard',
    label: 'Dashboard',
    icon: LayoutDashboard,
    roles: ['student', 'faculty', 'admin']
  },
  {
    id: 'chat',
    label: 'Messages',
    icon: MessageSquare,
    roles: ['student', 'faculty', 'admin'],
    badge: 3
  },
  {
    id: 'classes',
    label: userRole === 'faculty' ? 'Manage Classes' : 'My Classes',
    icon: BookOpen,
    roles: ['student', 'faculty']
  },
  {
    id: 'schedule',
    label: 'Schedule',
    icon: Calendar,
    roles: ['student', 'faculty']
  },
  {
    id: 'users',
    label: 'User Management',
    icon: Users,
    roles: ['admin']
  },
  {
    id: 'moderation',
    label: 'Moderation',
    icon: Shield,
    roles: ['admin'],
    badge: 8
  },
  {
    id: 'settings',
    label: 'Settings',
    icon: Settings,
    roles: ['student', 'faculty', 'admin']
  }];

  const filteredItems = menuItems.filter((item) =>
  item.roles.includes(userRole)
  );
  return (
    <motion.aside
      initial={false}
      animate={{
        width: isOpen ? 280 : 80
      }}
      className="h-screen bg-white border-r border-slate-100 flex flex-col fixed left-0 top-0 z-30 shadow-xl shadow-slate-200/50 transition-all duration-300">

      {/* Header */}
      <div className="h-20 flex items-center px-6 border-b border-slate-50">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-primary-500 to-secondary-600 flex items-center justify-center text-white shadow-lg shadow-primary-500/30 shrink-0">
            <GraduationCap className="h-6 w-6" />
          </div>
          {isOpen &&
          <motion.div
            initial={{
              opacity: 0,
              x: -10
            }}
            animate={{
              opacity: 1,
              x: 0
            }}
            className="font-bold text-xl bg-clip-text text-transparent bg-gradient-to-r from-primary-600 to-secondary-600 whitespace-nowrap">

              CampusConnect
            </motion.div>
          }
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 py-6 px-3 space-y-1 overflow-y-auto custom-scrollbar">
        {filteredItems.map((item) =>
        <button
          key={item.id}
          onClick={() => setActiveTab(item.id)}
          className={cn(
            'w-full flex items-center gap-3 px-3 py-3 rounded-xl transition-all duration-200 group relative',
            activeTab === item.id ?
            'bg-primary-50 text-primary-700 font-medium' :
            'text-slate-500 hover:bg-slate-50 hover:text-slate-900'
          )}>

            <item.icon
            className={cn(
              'h-6 w-6 transition-colors shrink-0',
              activeTab === item.id ?
              'text-primary-600' :
              'text-slate-400 group-hover:text-slate-600'
            )} />


            {isOpen &&
          <motion.span
            initial={{
              opacity: 0
            }}
            animate={{
              opacity: 1
            }}
            className="flex-1 text-left truncate">

                {item.label}
              </motion.span>
          }

            {item.badge && isOpen &&
          <span className="bg-red-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full shadow-sm shadow-red-200">
                {item.badge}
              </span>
          }

            {!isOpen && item.badge &&
          <span className="absolute top-2 right-2 h-2.5 w-2.5 bg-red-500 rounded-full border-2 border-white" />
          }

            {activeTab === item.id &&
          <motion.div
            layoutId="activeTab"
            className="absolute left-0 w-1 h-8 bg-primary-600 rounded-r-full" />

          }
          </button>
        )}
      </nav>

      {/* User Profile */}
      <div className="p-4 border-t border-slate-50">
        <button className="w-full flex items-center gap-3 p-2 rounded-xl hover:bg-slate-50 transition-colors text-left">
          <Avatar
            fallback="JD"
            src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=100&q=80"
            status="online" />

          {isOpen &&
          <motion.div
            initial={{
              opacity: 0
            }}
            animate={{
              opacity: 1
            }}
            className="flex-1 overflow-hidden">

              <p className="text-sm font-semibold text-slate-900 truncate">
                John Doe
              </p>
              <p className="text-xs text-slate-500 truncate capitalize">
                {userRole}
              </p>
            </motion.div>
          }
          {isOpen &&
          <div
            onClick={(e) => {
              e.stopPropagation();
              onLogout();
            }}
            className="p-1.5 rounded-lg hover:bg-red-50 text-slate-400 hover:text-red-500 transition-colors">

              <LogOut className="h-4 w-4" />
            </div>
          }
        </button>
      </div>
    </motion.aside>);

}