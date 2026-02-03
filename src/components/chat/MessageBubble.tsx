import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '../../lib/utils';
interface MessageBubbleProps {
  message: string;
  timestamp: string;
  isOwn: boolean;
  senderName?: string;
  reactions?: string[];
}
export function MessageBubble({
  message,
  timestamp,
  isOwn,
  senderName,
  reactions
}: MessageBubbleProps) {
  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 10,
        scale: 0.95
      }}
      animate={{
        opacity: 1,
        y: 0,
        scale: 1
      }}
      className={cn(
        'flex flex-col max-w-[75%] mb-4 relative group',
        isOwn ? 'self-end items-end' : 'self-start items-start'
      )}>

      {!isOwn && senderName &&
      <span className="text-xs text-slate-500 ml-3 mb-1">{senderName}</span>
      }

      <div
        className={cn(
          'px-4 py-3 rounded-3xl shadow-sm text-sm leading-relaxed relative',
          isOwn ?
          'bg-gradient-to-br from-primary-600 to-secondary-600 text-white rounded-br-none' :
          'bg-white text-slate-800 rounded-bl-none border border-slate-100'
        )}>

        {message}
      </div>

      <div
        className={cn(
          'flex items-center gap-2 mt-1',
          isOwn ? 'flex-row-reverse mr-1' : 'ml-1'
        )}>

        <span className="text-[10px] text-slate-400 font-medium">
          {timestamp}
        </span>
        {reactions && reactions.length > 0 &&
        <div className="flex -space-x-1">
            {reactions.map((emoji, i) =>
          <span
            key={i}
            className="bg-white rounded-full p-0.5 shadow-sm text-xs border border-slate-100 relative z-10">

                {emoji}
              </span>
          )}
          </div>
        }
      </div>
    </motion.div>);

}