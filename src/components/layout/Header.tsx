import React from 'react';
import { Bell, Search, Menu } from 'lucide-react';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
interface HeaderProps {
  toggleSidebar: () => void;
  title: string;
}
export function Header({ toggleSidebar, title }: HeaderProps) {
  return (
    <header className="h-20 px-6 flex items-center justify-between bg-white/80 backdrop-blur-md sticky top-0 z-20 border-b border-slate-100">
      <div className="flex items-center gap-4">
        <Button
          variant="ghost"
          size="icon"
          onClick={toggleSidebar}
          className="lg:hidden">

          <Menu className="h-5 w-5" />
        </Button>
        <h1 className="text-xl font-bold text-slate-800 hidden sm:block">
          {title}
        </h1>
      </div>

      <div className="flex items-center gap-4">
        <div className="hidden md:block w-64">
          <Input
            placeholder="Search..."
            icon={<Search className="h-4 w-4" />}
            className="bg-slate-50 border-transparent focus:bg-white" />

        </div>
        <Button variant="ghost" size="icon" className="relative text-slate-500">
          <Bell className="h-5 w-5" />
          <span className="absolute top-2.5 right-2.5 h-2 w-2 bg-red-500 rounded-full border border-white"></span>
        </Button>
      </div>
    </header>);

}