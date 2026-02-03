import React from 'react';
import { cn } from '../../lib/utils';
interface AvatarProps {
  src?: string;
  alt?: string;
  fallback: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  status?: 'online' | 'offline' | 'busy' | 'none';
  className?: string;
}
export function Avatar({
  src,
  alt,
  fallback,
  size = 'md',
  status = 'none',
  className
}: AvatarProps) {
  const sizeClasses = {
    sm: 'h-8 w-8 text-xs',
    md: 'h-10 w-10 text-sm',
    lg: 'h-12 w-12 text-base',
    xl: 'h-16 w-16 text-lg'
  };
  const statusColors = {
    online: 'bg-green-500',
    offline: 'bg-slate-400',
    busy: 'bg-red-500',
    none: 'hidden'
  };
  const statusSizes = {
    sm: 'h-2 w-2',
    md: 'h-2.5 w-2.5',
    lg: 'h-3 w-3',
    xl: 'h-4 w-4'
  };
  return (
    <div className={cn('relative inline-block', className)}>
      <div
        className={cn(
          'relative flex shrink-0 overflow-hidden rounded-full bg-slate-100 items-center justify-center font-semibold text-slate-600 border-2 border-white shadow-sm',
          sizeClasses[size]
        )}>

        {src ?
        <img
          src={src}
          alt={alt || fallback}
          className="aspect-square h-full w-full object-cover" /> :


        <span>{fallback.substring(0, 2).toUpperCase()}</span>
        }
      </div>
      {status !== 'none' &&
      <span
        className={cn(
          'absolute bottom-0 right-0 rounded-full ring-2 ring-white',
          statusColors[status],
          statusSizes[size]
        )} />

      }
    </div>);

}