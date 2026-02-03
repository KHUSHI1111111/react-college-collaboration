import React, { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, Check } from 'lucide-react';
import { cn } from '../../lib/utils';
interface Option {
  value: string;
  label: string;
  icon?: React.ReactNode;
}
interface SelectProps {
  options: Option[];
  value: string;
  onChange: (value: string) => void;
  label?: string;
  placeholder?: string;
  className?: string;
  error?: string;
}
export function Select({
  options,
  value,
  onChange,
  label,
  placeholder = 'Select an option',
  className,
  error
}: SelectProps) {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const selectedOption = options.find((opt) => opt.value === value);
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
      containerRef.current &&
      !containerRef.current.contains(event.target as Node))
      {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);
  return (
    <div className={cn('w-full space-y-1.5', className)} ref={containerRef}>
      {label &&
      <label className="text-sm font-medium text-slate-700 ml-1">
          {label}
        </label>
      }
      <div className="relative">
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className={cn(
            'flex h-11 w-full items-center justify-between rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm ring-offset-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 transition-all duration-200',
            isOpen &&
            'border-primary-500 ring-2 ring-primary-500 ring-offset-2',
            error && 'border-red-500 focus:ring-red-500',
            className
          )}>

          <span
            className={cn(
              'flex items-center gap-2 truncate',
              !selectedOption && 'text-slate-400'
            )}>

            {selectedOption?.icon}
            {selectedOption ? selectedOption.label : placeholder}
          </span>
          <ChevronDown
            className={cn(
              'h-4 w-4 opacity-50 transition-transform duration-200',
              isOpen && 'rotate-180'
            )} />

        </button>

        <AnimatePresence>
          {isOpen &&
          <motion.div
            initial={{
              opacity: 0,
              y: 5
            }}
            animate={{
              opacity: 1,
              y: 0
            }}
            exit={{
              opacity: 0,
              y: 5
            }}
            transition={{
              duration: 0.15
            }}
            className="absolute z-50 mt-1 max-h-60 w-full overflow-auto rounded-xl border border-slate-200 bg-white p-1 shadow-lg shadow-slate-200/50">

              {options.map((option) =>
            <button
              key={option.value}
              type="button"
              onClick={() => {
                onChange(option.value);
                setIsOpen(false);
              }}
              className={cn(
                'relative flex w-full select-none items-center gap-2 rounded-lg py-2.5 pl-2 pr-8 text-sm outline-none transition-colors hover:bg-slate-50 focus:bg-slate-50',
                option.value === value ?
                'bg-primary-50 text-primary-900 font-medium' :
                'text-slate-700'
              )}>

                  {option.icon &&
              <span className="text-slate-400">{option.icon}</span>
              }
                  <span className="truncate">{option.label}</span>
                  {option.value === value &&
              <span className="absolute right-2 flex h-3.5 w-3.5 items-center justify-center">
                      <Check className="h-4 w-4 text-primary-600" />
                    </span>
              }
                </button>
            )}
            </motion.div>
          }
        </AnimatePresence>
      </div>
      {error &&
      <p className="text-xs text-red-500 font-medium ml-1 animate-in slide-in-from-top-1">
          {error}
        </p>
      }
    </div>);

}