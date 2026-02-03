import React from 'react';
import { motion } from 'framer-motion';
import { Button } from './Button';
interface EmptyStateProps {
  icon: React.ElementType;
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
}
export function EmptyState({
  icon: Icon,
  title,
  description,
  actionLabel,
  onAction
}: EmptyStateProps) {
  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 20
      }}
      animate={{
        opacity: 1,
        y: 0
      }}
      className="flex flex-col items-center justify-center p-8 text-center h-full min-h-[300px]">

      <div className="bg-primary-50 p-4 rounded-full mb-4 ring-8 ring-primary-50/50">
        <Icon className="h-8 w-8 text-primary-600" />
      </div>
      <h3 className="text-lg font-semibold text-slate-900 mb-2">{title}</h3>
      <p className="text-slate-500 max-w-xs mb-6">{description}</p>
      {actionLabel && onAction &&
      <Button onClick={onAction} variant="primary">
          {actionLabel}
        </Button>
      }
    </motion.div>);

}