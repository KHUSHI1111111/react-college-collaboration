import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle, XCircle, Info, X } from 'lucide-react';
import { Toast as ToastType } from '../../hooks/useToast';
interface ToastProps {
  toast: ToastType;
  onDismiss: (id: string) => void;
}
export function Toast({ toast, onDismiss }: ToastProps) {
  const icons = {
    success: <CheckCircle className="h-5 w-5 text-green-500" />,
    error: <XCircle className="h-5 w-5 text-red-500" />,
    info: <Info className="h-5 w-5 text-blue-500" />
  };
  const bgColors = {
    success: 'bg-white border-l-4 border-green-500',
    error: 'bg-white border-l-4 border-red-500',
    info: 'bg-white border-l-4 border-blue-500'
  };
  return (
    <motion.div
      layout
      initial={{
        opacity: 0,
        x: 50,
        scale: 0.9
      }}
      animate={{
        opacity: 1,
        x: 0,
        scale: 1
      }}
      exit={{
        opacity: 0,
        x: 20,
        scale: 0.9
      }}
      className={`flex items-center p-4 rounded-lg shadow-lg mb-3 min-w-[300px] max-w-md ${bgColors[toast.type]}`}>

      <div className="mr-3">{icons[toast.type]}</div>
      <p className="text-sm font-medium text-slate-800 flex-1">
        {toast.message}
      </p>
      <button
        onClick={() => onDismiss(toast.id)}
        className="ml-3 text-slate-400 hover:text-slate-600 transition-colors">

        <X className="h-4 w-4" />
      </button>
    </motion.div>);

}