import React, { useEffect, useRef } from 'react';
import { MoreVertical, Phone, Video } from 'lucide-react';
import { Avatar } from '../ui/Avatar';
import { Button } from '../ui/Button';
import { MessageBubble } from './MessageBubble';
import { MessageInput } from './MessageInput';
import { TypingIndicator } from './TypingIndicator';
interface Message {
  id: string;
  text: string;
  timestamp: string;
  isOwn: boolean;
  senderName?: string;
}
interface ChatWindowProps {
  chatId: string;
  recipient: {
    name: string;
    avatar: string;
    status: 'online' | 'offline' | 'busy';
  };
  messages: Message[];
  isTyping?: boolean;
  onSendMessage: (text: string) => void;
}
export function ChatWindow({
  recipient,
  messages,
  isTyping,
  onSendMessage
}: ChatWindowProps) {
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({
      behavior: 'smooth'
    });
  };
  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);
  return (
    <div className="flex flex-col h-full bg-slate-50/50">
      {/* Chat Header */}
      <div className="h-16 px-6 border-b border-slate-100 flex items-center justify-between bg-white/80 backdrop-blur-sm sticky top-0 z-10">
        <div className="flex items-center gap-3">
          <Avatar
            src={recipient.avatar}
            fallback={recipient.name}
            status={recipient.status} />

          <div>
            <h3 className="font-semibold text-slate-900 text-sm">
              {recipient.name}
            </h3>
            <p className="text-xs text-slate-500">
              {recipient.status === 'online' ?
              'Active now' :
              'Last seen recently'}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-1">
          <Button
            variant="ghost"
            size="icon"
            className="text-slate-400 hover:text-primary-600 rounded-full">

            <Phone className="h-5 w-5" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="text-slate-400 hover:text-primary-600 rounded-full">

            <Video className="h-5 w-5" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="text-slate-400 hover:text-primary-600 rounded-full">

            <MoreVertical className="h-5 w-5" />
          </Button>
        </div>
      </div>

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto p-4 custom-scrollbar">
        <div className="flex flex-col justify-end min-h-full">
          <div className="text-center my-6">
            <span className="bg-slate-100 text-slate-500 text-xs px-3 py-1 rounded-full">
              Today
            </span>
          </div>

          {messages.map((msg) =>
          <MessageBubble
            key={msg.id}
            message={msg.text}
            timestamp={msg.timestamp}
            isOwn={msg.isOwn}
            senderName={msg.senderName} />

          )}

          {isTyping && <TypingIndicator />}
          <div ref={messagesEndRef} />
        </div>
      </div>

      {/* Input Area */}
      <MessageInput onSend={onSendMessage} />
    </div>);

}