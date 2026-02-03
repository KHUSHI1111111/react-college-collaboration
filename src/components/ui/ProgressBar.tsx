import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '../../lib/utils';
interface ProgressBarProps {
  value: number;
  max?: number;
  label?: string;
  showValue?: boolean;
  className?: string;
  color?: 'primary' | 'success' | 'warning' | 'danger';
}
export function ProgressBar({
  value,
  max = 100,
  label,
  showValue = false,
  className,
  color = 'primary'
}: ProgressBarProps) {
  const percentage = Math.min(Math.max(value / max * 100, 0), 100);
  const colors = {
    primary: 'bg-primary-600',
    success: 'bg-green-500',
    warning: 'bg-orange-500',
    danger: 'bg-red-500'
  };
  return (
    <div className={cn('w-full', className)}>
      {(label || showValue) &&
      <div className="flex justify-between text-xs font-medium text-slate-600 mb-1.5">
          {label && <span>{label}</span>}
          {showValue && <span>{Math.round(percentage)}%</span>}
        </div>
      }
      <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
        <motion.div
          className={cn('h-full rounded-full', colors[color])}
          initial={{
            width: 0
          }}
          animate={{
            width: `${percentage}%`
          }}
          transition={{
            duration: 0.5,
            ease: 'easeOut'
          }} />

      </div>
    </div>);

}