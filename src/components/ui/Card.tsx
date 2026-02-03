import React, { forwardRef } from 'react';
import { motion, HTMLMotionProps } from 'framer-motion';
import { cn } from '../../lib/utils';
interface CardProps extends HTMLMotionProps<'div'> {
  hoverEffect?: boolean;
}
export const Card = forwardRef<HTMLDivElement, CardProps>(
  ({ className, children, hoverEffect = true, ...props }, ref) => {
    return (
      <motion.div
        ref={ref}
        initial={
        hoverEffect ?
        {
          y: 0
        } :
        undefined
        }
        whileHover={
        hoverEffect ?
        {
          y: -4,
          boxShadow: '0 10px 30px -10px rgba(79, 70, 229, 0.15)'
        } :
        undefined
        }
        transition={{
          type: 'spring',
          stiffness: 300,
          damping: 20
        }}
        className={cn(
          'bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden',
          className
        )}
        {...props}>

        {children}
      </motion.div>);

  }
);
Card.displayName = 'Card';