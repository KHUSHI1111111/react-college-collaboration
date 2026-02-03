import React from 'react';
import { Avatar } from '../ui/Avatar';
import { cn } from '../../lib/utils';
import { motion } from 'framer-motion';
interface Chat {
  id: string;
  name: string;
  avatar: string;
  lastMessage: string;
  time: string;
  unread: number;
  status: 'online' | 'offline' | 'busy';
}
interface ChatListProps {
  chats: Chat[];
  activeChatId: string;
  onSelectChat: (id: string) => void;
}
export function ChatList({ chats, activeChatId, onSelectChat }: ChatListProps) {
  return (
    <div className="flex flex-col h-full overflow-y-auto custom-scrollbar p-2 space-y-1">
      {chats.map((chat, index) =>
      <motion.button
        key={chat.id}
        initial={{
          opacity: 0,
          x: -20
        }}
        animate={{
          opacity: 1,
          x: 0
        }}
        transition={{
          delay: index * 0.05
        }}
        onClick={() => onSelectChat(chat.id)}
        className={cn(
          'flex items-center gap-3 p-3 rounded-2xl transition-all duration-200 w-full text-left group',
          activeChatId === chat.id ?
          'bg-white shadow-md shadow-indigo-100 ring-1 ring-indigo-50' :
          'hover:bg-white/60 hover:shadow-sm'
        )}>

          <Avatar
          src={chat.avatar}
          fallback={chat.name}
          status={chat.status}
          size="md" />


          <div className="flex-1 min-w-0">
            <div className="flex justify-between items-center mb-0.5">
              <h4
              className={cn(
                'font-semibold text-sm truncate',
                activeChatId === chat.id ?
                'text-slate-900' :
                'text-slate-700'
              )}>

                {chat.name}
              </h4>
              <span className="text-[10px] text-slate-400">{chat.time}</span>
            </div>
            <p
            className={cn(
              'text-xs truncate',
              activeChatId === chat.id ?
              'text-primary-600 font-medium' :
              'text-slate-500'
            )}>

              {chat.lastMessage}
            </p>
          </div>

          {chat.unread > 0 &&
        <div className="h-5 min-w-[20px] px-1.5 rounded-full bg-primary-600 text-white text-[10px] font-bold flex items-center justify-center shadow-sm shadow-primary-200">
              {chat.unread}
            </div>
        }
        </motion.button>
      )}
    </div>);

}