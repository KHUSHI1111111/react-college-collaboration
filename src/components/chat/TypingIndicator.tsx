import React from 'react';
import { motion } from 'framer-motion';
export function TypingIndicator() {
  return (
    <div className="flex items-center gap-1 px-4 py-3 bg-white rounded-3xl rounded-bl-none border border-slate-100 w-fit mb-4 shadow-sm">
      {[0, 1, 2].map((i) =>
      <motion.div
        key={i}
        className="h-2 w-2 bg-slate-400 rounded-full"
        animate={{
          y: [0, -5, 0]
        }}
        transition={{
          duration: 0.6,
          repeat: Infinity,
          delay: i * 0.2,
          ease: 'easeInOut'
        }} />

      )}
    </div>);

}