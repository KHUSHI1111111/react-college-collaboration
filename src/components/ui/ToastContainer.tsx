import React from 'react';
import { AnimatePresence } from 'framer-motion';
import { Toast } from './Toast';
import { Toast as ToastType } from '../../hooks/useToast';
interface ToastContainerProps {
  toasts: ToastType[];
  removeToast: (id: string) => void;
}
export function ToastContainer({ toasts, removeToast }: ToastContainerProps) {
  return (
    <div className="fixed top-4 right-4 z-50 flex flex-col items-end pointer-events-none">
      <div className="pointer-events-auto">
        <AnimatePresence mode="popLayout">
          {toasts.map((toast) =>
          <Toast key={toast.id} toast={toast} onDismiss={removeToast} />
          )}
        </AnimatePresence>
      </div>
    </div>);

}