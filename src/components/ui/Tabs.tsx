import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '../../lib/utils';
interface Tab {
  id: string;
  label: string;
  count?: number;
}
interface TabsProps {
  tabs: Tab[];
  activeTab: string;
  onChange: (id: string) => void;
  className?: string;
}
export function Tabs({ tabs, activeTab, onChange, className }: TabsProps) {
  return (
    <div
      className={cn('flex space-x-1 bg-slate-100/50 p-1 rounded-xl', className)}>

      {tabs.map((tab) =>
      <button
        key={tab.id}
        onClick={() => onChange(tab.id)}
        className={cn(
          'relative flex-1 flex items-center justify-center px-4 py-2 text-sm font-medium rounded-lg transition-colors focus:outline-none',
          activeTab === tab.id ?
          'text-primary-700' :
          'text-slate-600 hover:text-slate-900 hover:bg-slate-200/50'
        )}>

          {activeTab === tab.id &&
        <motion.div
          layoutId="activeTabIndicator"
          className="absolute inset-0 bg-white rounded-lg shadow-sm border border-slate-200/50"
          transition={{
            type: 'spring',
            bounce: 0.2,
            duration: 0.6
          }} />

        }
          <span className="relative z-10 flex items-center gap-2">
            {tab.label}
            {tab.count !== undefined &&
          <span
            className={cn(
              'px-1.5 py-0.5 text-[10px] rounded-full',
              activeTab === tab.id ?
              'bg-primary-100 text-primary-700' :
              'bg-slate-200 text-slate-600'
            )}>

                {tab.count}
              </span>
          }
          </span>
        </button>
      )}
    </div>);

}